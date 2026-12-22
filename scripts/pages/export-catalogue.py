# -*- coding: utf-8 -*-
"""Writes the course catalogue that the GitHub Pages showcase reads.

    python scripts/pages/export-catalogue.py [output]   (default: dist/catalogue.json)

The showcase has no server, so the catalogue the real site fetches from
GET /api/commerce/products is written to a file at build time instead. The
server's own code writes it: the migrations build a throwaway SQLite database
exactly as a fresh installation would, and the endpoint's own function reads
it. The showcase therefore lists what a new installation offers, and nothing
is copied by hand, so nothing can drift.

Needs the backend's Python dependencies (backend/requirements.txt). It never
touches a real database: every database setting from the environment, or from
a backend/.env, is ignored.
"""
from __future__ import annotations

import json
import os
import secrets
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "dist" / "catalogue.json"

with tempfile.TemporaryDirectory(prefix="os-academy-catalogue-") as tmp:
    for name in list(os.environ):
        if name.startswith("ALGOPATH_") or name in ("DATABASE_URL", "SECRET_KEY"):
            del os.environ[name]
    os.environ.update({
        "ALGOPATH_DOTENV": "0",
        "ALGOPATH_ENV": "development",
        "ALGOPATH_DATABASE_URL": "sqlite:///" + (Path(tmp) / "catalogue.db").as_posix(),
        "ALGOPATH_SECRET_KEY": secrets.token_urlsafe(48),
    })
    sys.path.insert(0, str(ROOT))

    from fastapi.encoders import jsonable_encoder

    from backend.app.database import SessionLocal, create_all, engine
    from backend.app.routers.commerce import list_products

    create_all()
    with SessionLocal() as db:
        catalogue = jsonable_encoder(list_products(db))
    engine.dispose()   # Windows will not delete an open database file

products = catalogue.get("products", [])
if not products or not all(p.get("courses") for p in products):
    sys.exit(f"The catalogue came out empty or with a product that opens no course: {catalogue!r}")

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(catalogue, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
courses = {c["slug"] for p in products for c in p["courses"]}
print(f"  wrote {OUT.relative_to(ROOT) if OUT.is_relative_to(ROOT) else OUT}: "
      f"{len(products)} products, {len(courses)} courses")
