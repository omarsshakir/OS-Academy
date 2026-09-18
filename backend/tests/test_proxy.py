# -*- coding: utf-8 -*-
"""The client address behind the reverse proxy, as uvicorn really hands it over.

Found in the production rehearsal behind nginx: a sign-in made on the server
itself through nginx crashed with a 500, because uvicorn 0.30/0.31 sets the
client host to None when every X-Forwarded-For entry is a trusted proxy.
"""
from __future__ import annotations

import asyncio

import pytest
from starlette.requests import Request
from uvicorn.middleware.proxy_headers import ProxyHeadersMiddleware

from backend.app.deps import client_ip


def through_proxy(peer: str, forwarded: str | None, trusted: str = "127.0.0.1") -> str:
    """Run a request from `peer` through uvicorn's own proxy middleware."""
    seen = {}

    async def app(scope, receive, send):
        seen["ip"] = client_ip(Request(scope))

    headers = [(b"x-forwarded-for", forwarded.encode())] if forwarded is not None else []
    scope = {"type": "http", "method": "POST", "path": "/", "headers": headers,
             "client": (peer, 50000), "scheme": "http", "query_string": b""}
    asyncio.run(ProxyHeadersMiddleware(app, trusted_hosts=trusted)(scope, None, None))
    return seen["ip"]


def test_a_learner_behind_nginx_is_known_by_their_own_address():
    assert through_proxy("127.0.0.1", "198.51.100.5") == "198.51.100.5"


def test_a_forged_forwarded_entry_is_ignored():
    # nginx appends the address it saw; the learner's own entry comes first.
    assert through_proxy("127.0.0.1", "203.0.113.77, 198.51.100.5") == "198.51.100.5"


def test_a_request_made_on_the_server_through_nginx_does_not_crash():
    ip = through_proxy("127.0.0.1", "127.0.0.1")
    assert ip == "127.0.0.1"


def test_forwarded_headers_from_an_untrusted_peer_are_not_believed():
    assert through_proxy("198.51.100.9", "203.0.113.77") == "198.51.100.9"


@pytest.mark.parametrize("forwarded", [None, ""])
def test_no_forwarded_header(forwarded):
    assert through_proxy("198.51.100.9", forwarded) == "198.51.100.9"


def test_no_client_at_all():
    assert client_ip(Request({"type": "http", "headers": [], "client": None})) == ""
