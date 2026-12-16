# Research Companion — publication research-area classification

Rule-based bag-of-words classifier that assigns each publication to one of its scholar's common research areas (or `Unclassified`).

## Setup

```bash
pip install -r requirements.txt
```

Input CSVs stay outside the repo (never commit them). Pass paths via CLI flags or environment variables:

| Variable | Purpose |
|----------|---------|
| `FULL_DATA_CSV` | Full publication table (~4993 rows) |
| `LABELS_CSV` | Hand-checked dev labels for tuning |
| `BAGS_JSON` | Override bags path (default `bags_of_words.json`) |
| `CONFIG_JSON` | Override config path (default `config.json`) |
| `KEPT_AREAS_JSON` | Kept-areas artifact for the API (default `kept_areas.json`) |

## CLI

```bash
# Classify all rows → output/classified.csv + kept_areas.json
python run.py --input "$FULL_DATA_CSV" --output output/classified.csv

# Evaluate on labels + write output/report.md and output/spot_check.csv
python evaluate.py --full "$FULL_DATA_CSV" --labels "$LABELS_CSV"

# Unit + API tests
python -m unittest discover -s tests -v
```

## API (FastAPI)

`run.py` writes `kept_areas.json`. The API loads that file with the bags and config **once at startup** (kept areas are never recomputed per request). No database connection.

```bash
# After run.py has produced kept_areas.json:
uvicorn api:app --reload --host 0.0.0.0 --port 8000
```

### `GET /health`

```json
{"status": "ok", "kept_areas": 23, "bags_loaded": 23}
```

### `POST /classify`

Request:

```json
{
  "title": "Deep learning for intrusion detection in IoT networks",
  "venue": "IEEE Access",
  "research_areas": "A.I | Deep Learning | IoT",
  "publication_id": "optional-id"
}
```

`research_areas` is the raw `"A | B"` string from the scholar profile.

Response:

```json
{
  "publication_id": "optional-id",
  "area": "deep learning",
  "score": 6.0,
  "matched_words": ["deep learn", "iot"],
  "reason": "MATCH"
}
```

### `POST /classify/batch`

Request:

```json
{
  "items": [
    {
      "publication_id": "1",
      "title": "...",
      "venue": "...",
      "research_areas": "ML | AI"
    }
  ]
}
```

Response: array of classify responses (each includes `publication_id`).

## Method

1. Normalize scholar areas (aliases such as `AI`→`artificial intelligence`, `IoT`→`internet of things`, split `machine/deep learning`).
2. Keep only areas listed by ≥2 scholars (configurable in `config.json`); persist to `kept_areas.json`.
3. Score `title` + `venue` against that scholar's kept areas using `bags_of_words.json` (25 keywords each). Phrase match weight 3, single-word weight 1, venue matches ×0.5.
4. Highest score ≥ `min_score` wins; ties prefer the more specific area (e.g. deep learning over machine learning over artificial intelligence).

`classify(title, venue, scholar_areas)` in `classifier.py` is a pure function (no file I/O).

## Outputs

| File | Notes |
|------|--------|
| `output/classified.csv` | All original columns + filled area fields (gitignored) |
| `output/report.md` | Before/after metrics, venue-only count, per-area / reason / scholar stats |
| `output/spot_check.csv` | 50 random classified rows (fixed seed) with empty `CORRECT` column |
| `kept_areas.json` | Artifact consumed by the API |

## Reasons

- `MATCH` — keyword score met the threshold
- `NO_MATCH` — no bag scored high enough
- `NO_COMMON_AREA` — scholar has no kept (≥2-scholar) area
- `BAD_TITLE` — empty, too short, or junk title
