"""
Application configuration module.

Centralizes all configurable values (paths, CORS origins, metadata)
so they can be changed in one place without touching business logic.
"""

from pathlib import Path

# ── Paths ────────────────────────────────────────────────────────
BASE_DIR: Path = Path(__file__).resolve().parent
DATA_FILE: Path = BASE_DIR / "supermarket_sales.csv"

# ── CORS ─────────────────────────────────────────────────────────
ALLOWED_ORIGINS: list[str] = [
    "http://localhost:5173",
    "http://localhost:5174",
]

# ── API Metadata ─────────────────────────────────────────────────
API_TITLE: str = "Supermarket Sales API"
API_DESCRIPTION: str = (
    "A RESTful analytics API that exposes aggregated insights "
    "from the Supermarket Sales dataset (Jan–Mar 2019)."
)
API_VERSION: str = "1.0.0"
