# -*- coding: utf-8 -*-
"""Start the OS Academy server.

    python backend/run.py              http://127.0.0.1:8000
    python backend/run.py --reload     restart on Python changes
    python backend/run.py --port 9000

Serves the account API and the built web application (dist/, created by
`npm run build`), so in production this is the only process you need.
"""
from __future__ import annotations

import argparse
import os
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(BACKEND_DIR.parent))

import uvicorn                                    # noqa: E402

from backend.app.config import settings           # noqa: E402


def main() -> None:
    parser = argparse.ArgumentParser(description="Run the OS Academy API and site.")
    parser.add_argument("--host", default=settings.HOST)
    parser.add_argument("--port", type=int, default=settings.PORT)
    parser.add_argument("--reload", action="store_true", help="reload on Python changes")
    parser.add_argument("--workers", type=int,
                        default=int(os.environ.get("ALGOPATH_WORKERS", "1")),
                        help="worker processes (production: about one per CPU core, with "
                             "workers x (pool + overflow) below PostgreSQL's max_connections)")
    args = parser.parse_args()

    questions = settings.QUESTIONS_PATH
    if not questions.exists():
        sys.exit(
            f"Exam question bank missing: {questions}\n"
            "Restore backend/questions.json, or point ALGOPATH_QUESTIONS at it."
        )

    print(f"  OS Academy   http://{args.host}:{args.port}")
    if settings.API_DOCS:
        print(f"  API docs     http://{args.host}:{args.port}/api/docs   (administrators)")
    print(f"  Admin        http://{args.host}:{args.port}/admin")
    if settings.SERVE_STATIC and not (settings.STATIC_ROOT / "index.html").exists():
        print("\n  The web application is not built yet: run `npm run build` first.")
    print()

    workers = 1 if args.reload else max(1, args.workers)
    uvicorn.run(
        "backend.app.main:app",
        host=args.host, port=args.port, reload=args.reload,
        # Watch only the API's own code, not node_modules and the web sources.
        reload_dirs=[str(BACKEND_DIR / "app")] if args.reload else None,
        workers=workers,
        log_level="info",
        # Believe X-Forwarded-For only from the reverse proxy in front of us,
        # and then only the address that proxy added. Every rate limit and
        # audit entry depends on this being the client's real address.
        proxy_headers=True,
        forwarded_allow_ips=settings.TRUSTED_PROXIES,
        timeout_keep_alive=settings.KEEPALIVE_S,
        server_header=False,
    )


if __name__ == "__main__":
    main()
