# -*- coding: utf-8 -*-
"""Backpressure: never admit more database work than there are connections.

The deadlock this prevents was found by the deployment audit's load test, and
reproduced on PostgreSQL as well as SQLite, so it is not an engine problem.

FastAPI runs each synchronous dependency and the endpoint itself as separate
trips to a thread pool. A request's database session takes a connection during
authentication and keeps it until the request is torn down — across those
trips. Under a burst larger than the connection pool:

    every connection is held by a request waiting for a free thread, and
    every thread is running a new request that is waiting for a connection.

Nothing moves until the pool's 30-second timeout fails the requests. The test
showed exactly that: 100 simultaneous answer saves against a 5-connection pool
took 30.2 seconds and 35 of them failed, on PostgreSQL. A class pressing
"Next" together is that burst.

The cure is to admit at most as many API requests per worker as there are
connections for them. A request that is not admitted waits here, on the event
loop, holding neither a thread nor a connection, so the cycle above cannot
form; it simply queues. The thread pool is sized at least as large, so an
admitted request can always get a thread.

The page guard (pageguard.py) also reads the database, synchronously on the
event loop, so at most one connection per worker at a time; two connections are
kept back for it. A request that cannot be admitted within
ALGOPATH_QUEUE_TIMEOUT seconds gets 503 with Retry-After — an honest "busy, try
again" instead of a hang. /api/health is never queued, so a load balancer's
health check still answers while the server is working through a burst.
"""
from __future__ import annotations

import asyncio
import json
import logging

from .config import settings

log = logging.getLogger("os_academy.concurrency")

# Connections reserved for the page guard, which reads the database outside
# this limiter.
_RESERVED_FOR_PAGE_GUARD = 2


def max_inflight() -> int:
    if settings.MAX_INFLIGHT > 0:
        return settings.MAX_INFLIGHT
    return max(1, settings.DB_POOL_SIZE + settings.DB_MAX_OVERFLOW - _RESERVED_FOR_PAGE_GUARD)


class InflightLimiter:
    """Pure ASGI middleware: at most max_inflight() API requests at once."""

    def __init__(self, app) -> None:
        self.app = app
        self.limit = max_inflight()
        self._semaphore: asyncio.Semaphore | None = None

    def _gate(self) -> asyncio.Semaphore:
        # Created lazily, inside the worker's own event loop.
        if self._semaphore is None:
            self._semaphore = asyncio.Semaphore(self.limit)
        return self._semaphore

    async def __call__(self, scope, receive, send) -> None:
        path = scope.get("path", "") if scope["type"] == "http" else ""
        if not path.startswith("/api/") or path == "/api/health":
            await self.app(scope, receive, send)
            return

        gate = self._gate()
        try:
            await asyncio.wait_for(gate.acquire(), timeout=settings.QUEUE_TIMEOUT_S)
        except asyncio.TimeoutError:
            log.warning("request not admitted within %ss (limit %s in flight): %s %s",
                        settings.QUEUE_TIMEOUT_S, self.limit, scope.get("method"), path)
            body = json.dumps({"detail": "The server is busy. Please try again in a moment."}).encode()
            await send({"type": "http.response.start", "status": 503, "headers": [
                (b"content-type", b"application/json"),
                (b"retry-after", b"5"),
                (b"cache-control", b"no-store"),
            ]})
            await send({"type": "http.response.body", "body": body})
            return
        try:
            await self.app(scope, receive, send)
        except BaseException as exc:
            # A browser that closed mid-request (a tab shut while progress
            # saves) comes back from Starlette's middleware as "No response
            # returned". Nobody is left to answer; say so briefly instead of
            # letting it surface as a crash trace in the server log.
            if client_went_away(exc):
                log.warning("client closed the connection before %s %s finished",
                            scope.get("method"), path)
                return
            raise
        finally:
            gate.release()


def client_went_away(exc: BaseException) -> bool:
    """True for Starlette's "No response returned", however deeply anyio has
    wrapped it in exception groups."""
    leaves = [exc]
    while any(isinstance(leaf, BaseExceptionGroup) for leaf in leaves):
        leaves = [x for leaf in leaves
                  for x in (leaf.exceptions if isinstance(leaf, BaseExceptionGroup) else [leaf])]
    return bool(leaves) and all(isinstance(leaf, RuntimeError) and "No response returned" in str(leaf)
                                for leaf in leaves)


def size_thread_pool() -> None:
    """Make sure every admitted request can get a thread.

    Called at startup. anyio's default is 40 threads; if more requests are
    admitted than that, raise it to match.
    """
    import anyio.to_thread

    limiter = anyio.to_thread.current_default_thread_limiter()
    wanted = max_inflight() + 4
    if limiter.total_tokens < wanted:
        limiter.total_tokens = wanted
