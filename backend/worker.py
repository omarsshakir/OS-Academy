# -*- coding: utf-8 -*-
"""The OS Academy background worker: email, payment checks, reconciliation.

    python backend/worker.py            run until stopped (the production service)
    python backend/worker.py --once     run every job once and exit
    python backend/worker.py --only email.send,payments.poll

Production runs this as its own service beside the web server (see
README.md, "systemd services and the worker"). It needs the same environment as the server.
Payment verification never depends on a learner's browser being open: this
process does it.
"""
from __future__ import annotations

import argparse
import logging
import signal
import sys
import threading
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from backend.app.background import run_forever, run_once   # noqa: E402
from backend.app.config import settings                     # noqa: E402
from backend.app.database import create_all                 # noqa: E402


def main() -> None:
    parser = argparse.ArgumentParser(description="Run the OS Academy background worker.")
    parser.add_argument("--once", action="store_true", help="run every job once, then exit")
    parser.add_argument("--only", default="", help="comma-separated job names")
    args = parser.parse_args()

    logging.basicConfig(level=settings.LOG_LEVEL,
                        format="%(asctime)s %(levelname)-7s %(name)s: %(message)s")
    create_all()          # production: verifies the schema is current, never migrates
    only = {name.strip() for name in args.only.split(",") if name.strip()} or None
    if args.once:
        run_once(only)
        return

    stop = threading.Event()
    for sig in (signal.SIGINT, signal.SIGTERM):
        signal.signal(sig, lambda *_: stop.set())
    run_forever(stop, only)


if __name__ == "__main__":
    main()
