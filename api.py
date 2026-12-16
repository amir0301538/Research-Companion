"""FastAPI service for publication research-area classification.

Loads bags, config, and kept_areas.json once at startup (never recomputes kept areas).
Does not connect to any database.
"""

from __future__ import annotations

import os
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Any, Dict, List, Optional

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from classifier import classify, normalize_scholar_areas
from run import load_json

ROOT = Path(__file__).resolve().parent


def _path_from_env(name: str, default: Path) -> Path:
    raw = os.environ.get(name)
    return Path(raw) if raw else default


BAGS_PATH = _path_from_env("BAGS_JSON", ROOT / "bags_of_words.json")
CONFIG_PATH = _path_from_env("CONFIG_JSON", ROOT / "config.json")
KEPT_PATH = _path_from_env("KEPT_AREAS_JSON", ROOT / "kept_areas.json")

_bags: Dict[str, List[str]] = {}
_config: Dict[str, Any] = {}
_kept_areas: List[str] = []


@asynccontextmanager
async def lifespan(_app: FastAPI):
    _load_artifacts()
    yield


app = FastAPI(
    title="Publication research-area classifier",
    version="1.0.0",
    description="Rule-based bag-of-words classifier. No database writes.",
    lifespan=lifespan,
)


class ClassifyRequest(BaseModel):
    title: str
    venue: Optional[str] = None
    research_areas: str = Field(
        ...,
        description='Raw scholar areas string, e.g. "A.I | Deep Learning | IoT"',
    )
    publication_id: Optional[str] = None


class BatchItem(BaseModel):
    publication_id: str
    title: str
    venue: Optional[str] = None
    research_areas: str


class BatchRequest(BaseModel):
    items: List[BatchItem]


class ClassifyResponse(BaseModel):
    publication_id: Optional[str] = None
    area: str
    score: float
    matched_words: List[str]
    reason: str


def _load_artifacts() -> None:
    global _bags, _config, _kept_areas
    if not BAGS_PATH.exists():
        raise RuntimeError(f"bags file not found: {BAGS_PATH}")
    if not CONFIG_PATH.exists():
        raise RuntimeError(f"config file not found: {CONFIG_PATH}")
    if not KEPT_PATH.exists():
        raise RuntimeError(
            f"kept_areas file not found: {KEPT_PATH}. "
            "Run run.py first to generate it."
        )
    _bags = load_json(BAGS_PATH)
    _config = load_json(CONFIG_PATH)
    kept_payload = load_json(KEPT_PATH)
    if isinstance(kept_payload, dict):
        _kept_areas = list(kept_payload.get("kept_areas", []))
    else:
        _kept_areas = list(kept_payload)
    if not _kept_areas:
        raise RuntimeError("kept_areas.json contains no areas")


@app.get("/health")
def health() -> Dict[str, Any]:
    return {
        "status": "ok",
        "kept_areas": len(_kept_areas),
        "bags_loaded": len(_bags),
    }


def _classify_one(
    title: str,
    venue: Optional[str],
    research_areas: str,
    publication_id: Optional[str] = None,
) -> ClassifyResponse:
    areas = normalize_scholar_areas(research_areas)
    result = classify(
        title,
        venue,
        areas,
        bags=_bags,
        kept_areas=_kept_areas,
        config=_config,
    )
    return ClassifyResponse(
        publication_id=publication_id,
        area=result["area"],
        score=float(result["score"]),
        matched_words=list(result["matched_words"]),
        reason=result["reason"],
    )


@app.post("/classify", response_model=ClassifyResponse)
def classify_endpoint(body: ClassifyRequest) -> ClassifyResponse:
    if not _kept_areas:
        raise HTTPException(status_code=503, detail="Classifier artifacts not loaded")
    return _classify_one(
        body.title,
        body.venue,
        body.research_areas,
        publication_id=body.publication_id,
    )


@app.post("/classify/batch", response_model=List[ClassifyResponse])
def classify_batch(body: BatchRequest) -> List[ClassifyResponse]:
    if not _kept_areas:
        raise HTTPException(status_code=503, detail="Classifier artifacts not loaded")
    return [
        _classify_one(
            item.title,
            item.venue,
            item.research_areas,
            publication_id=item.publication_id,
        )
        for item in body.items
    ]


# Allow importing without uvicorn for tests: load artifacts if files exist.
def ensure_loaded_for_tests() -> None:
    """Load artifacts outside the ASGI lifespan (TestClient / unit tests)."""
    _load_artifacts()
