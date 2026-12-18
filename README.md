# Research Companion — publication research-area classification

Rule-based bag-of-words classifier that assigns each publication to one of its scholar's common research areas (or `Unclassified`).

## Setup

```bash
pip install -r requirements.txt
# Optional (local flan-t5-large area suggestion / bag generation):
pip install -r requirements-hf.txt
```

## Full pipeline (single entry point)

```bash
python pipeline.py --final-dir "D:\nlp\Final Data"
```

This orchestrates the existing tools end-to-end:

1. Load Final Data CSVs (scholars, areas, publications)
2. For scholars with too few areas (default: fewer than 4) or missing bags → suggest 0–4 extra areas (flan-t5-large) and generate bags for new areas
3. Write `output/pipeline_suggestions.json`, `output/pipeline_bags.json`, `output/pipeline_scholar_areas.csv`
4. Classify every publication **title-only** against that scholar’s (updated) areas → `output/pipeline_classified.csv`
5. Write `output/pipeline_report.md`

Useful flags:

```bash
# Faster suggestions (title evidence only; still can load HF for bags)
python pipeline.py --final-dir "D:\nlp\Final Data" --evidence-only

# Smoke test on first N scholars
python pipeline.py --final-dir "D:\nlp\Final Data" --max-scholars 5 --evidence-only --no-hf-bags

# Suggest/bags only (skip classification)
python pipeline.py --final-dir "D:\nlp\Final Data" --skip-classify
```

Does **not** overwrite `bags_of_words.json`. Review pipeline outputs before promoting bags/areas.

Input CSVs stay outside the repo (never commit them). Pass paths via CLI flags or environment variables:

| Variable | Purpose |
|----------|---------|
| `FULL_DATA_CSV` | Full publication table (use `Full_data_updated.csv` after phase 3) |
| `LABELS_CSV` | Optional legacy labels (predate updated areas; not current metrics) |
| `BAGS_JSON` | Override bags path (default `bags_of_words.json`) |
| `CONFIG_JSON` | Override config path (default `config.json`) |
| `KEPT_AREAS_JSON` | Kept-areas artifact for the API (default `kept_areas.json`) |

## CLI

```bash
# Classify all rows → output/classified.csv + kept_areas.json
python run.py --input "D:\nlp\Full_data_updated.csv" --output output/classified.csv

# Write report + spot_check (100 random classified rows)
python evaluate.py --full "D:\nlp\Full_data_updated.csv" --labels "D:\nlp\labels_dev_100.csv"

# Unit + API tests
python -m unittest discover -s tests -v
```

## Auto-generate keyword bags

### Rule-based (no LLM)

When new research areas appear in Final Data, generate bags without hand-editing JSON:

```bash
# On project start, or after new areas are added (CSV mode — no DB required yet):
python generate_bags.py --final-dir "D:\nlp\Final Data"

# Force-generate bags for areas not yet in the DB extract (smoke test):
python generate_bags.py --final-dir "D:\nlp\Final Data" --extra-areas "quantum computing|human computer interaction"
```

- Keeps every existing entry in `bags_of_words.json` unchanged.
- Writes merged bags to `generated_bags.json` plus `output/generate_bags_report.md`.
- Production classifier still loads `bags_of_words.json` unless you pass `--bags generated_bags.json` to `run.py`.
- To promote after review: `python generate_bags.py --final-dir "D:\nlp\Final Data" --write-existing`

New bags (~25–30 keywords) are built from the area name, simple synonym/expansion rules, and frequent title tokens from scholars who list that area.

### Hugging Face flan-t5-large (local, zero-shot)

For higher-quality keywords, use the locally downloaded model at `models/flan-t5-large` (not committed — multi-GB):

```bash
pip install -r requirements-hf.txt

# Single area
python generate_bags_hf.py --area "quantum computing"

# Several areas
python generate_bags_hf.py --area "human computer interaction" --area "digital twin"

# From a text file (one area per line)
python generate_bags_hf.py --areas-file new_areas.txt

# Only areas present in Final Data that are missing from bags_of_words.json
python generate_bags_hf.py --from-csv --final-dir "D:\nlp\Final Data"
```

- Writes `generated_bags_hf.json` + `output/generate_bags_hf_report.md`.
- Zero-shot flan-t5-large keywords are cleaned and merged with deterministic name/synonym seeds (so bags stay usable if the model under-lists).
- Does **not** overwrite `bags_of_words.json` unless you pass `--write-existing` after review.
- Classifier stays on `bags_of_words.json` by default. Review HF bags before promoting.

### Suggest missing areas for a scholar (review-only)

Use local flan-t5-large + title evidence to propose **0–4** extra areas not already on the scholar’s list, then optionally generate bags for those suggestions:

```bash
# Demo: Ali Daud scraped profile (scholar_id 32)
python suggest_scholar_areas.py --demo-ali-daud

# Manual inputs
python suggest_scholar_areas.py --areas "Agentic AI|Machine Learning" --titles-file titles.txt

# Fast shortlist without HF suggestion step (still can generate bags)
python suggest_scholar_areas.py --demo-ali-daud --evidence-only
```

- Output: `output/scholar_area_suggestions.json` + `output/scholar_area_suggestions.md`
- Does **not** change the classifier or `bags_of_words.json` — review before accepting.

## Updated research areas (phase 3)

- 12 hand-added areas are listed in `config.json` → `always_keep_areas` and are **never dropped**, even with fewer than 2 scholars.
- Extra synonyms (e.g. `bci`/`fnirs` → brain-computer interfacing, `security` → information security).
- Keyword bags cover **35** areas (25 keywords each).
- `labels_dev_100.csv` was labelled against the old area set — do **not** treat its accuracy as a current quality score.

## New final data (81 scholars / ~7148 pubs)

```bash
# Join Final Data CSVs + optionally extend sparse scholar area lists
python prepare_new_data.py --final-dir "D:\nlp\Final Data" --output output/prepared_full_data.csv

# Title-only classification (venue_weight_factor=0 in config.json)
python run.py --input output/prepared_full_data.csv --output output/classified_new.csv
```

See `output/report_new_data.md` for coverage and per-area counts. Prepared/classified CSVs are gitignored.

### Improved coverage pass

```bash
python prepare_new_data.py --final-dir "D:\nlp\Final Data" --output output/prepared_full_data.csv
python run.py --input output/prepared_full_data.csv --output output/classified_improved.csv
```

Target ≥70% title-only coverage — see `output/report_improved.md` (achieved ~71%).

### Smart normalization pass

```bash
python prepare_new_data.py --final-dir "D:\nlp\Final Data" --output output/prepared_full_data.csv
python run.py --input output/prepared_full_data.csv --output output/classified_smart_norm.csv
```

Coverage ~71.2% — see `output/report_smart_norm.md` and `output/accuracy_report_smart.md`.

## API (FastAPI)

`run.py` writes `kept_areas.json`. The API loads that file with the bags and config **once at startup** (kept areas are never recomputed per request). No database connection.

Classification matches the **title only** against the scholar's **`research_areas`** from the request. Venue is optional and ignored (`venue_weight_factor=0`). `publication_id` is optional tracking only.

```bash
python -m uvicorn api:app --reload --host 0.0.0.0 --port 8000
```

### `GET /health`

```json
{"status": "ok", "kept_areas": 35, "bags_loaded": 35}
```

### `POST /classify`

Required fields: `title`, `research_areas`. Optional: `venue` (ignored), `publication_id`.

```json
{
  "title": "Deep learning for intrusion detection in IoT networks",
  "research_areas": "artificial intelligence | deep learning | internet of things | cybersecurity"
}
```

`research_areas` is the raw `"A | B"` string from the scholar profile.

Response:

```json
{
  "publication_id": null,
  "area": "deep learning",
  "score": 3.0,
  "matched_words": ["deep learn"],
  "reason": "MATCH"
}
```

### `POST /classify/batch`

Same per item: required `title` + `research_areas`; optional `venue` / `publication_id`.

```json
{
  "items": [
    {
      "title": "Deep learning for intrusion detection in IoT networks",
      "research_areas": "artificial intelligence | deep learning | internet of things"
    },
    {
      "title": "BERT applications in natural language processing: a review",
      "research_areas": "machine learning | natural language processing | deep learning",
      "publication_id": "optional-id"
    }
  ]
}
```

Response: array of classify responses (`publication_id` is null when omitted).

## Method

1. Normalize scholar areas via `area_aliases.json` (e.g. `AI`→`artificial intelligence`, `IoT`→`internet of things`, split `machine/deep learning`), then fuzzy-match typos against kept areas when similarity ≥ `fuzzy_area_threshold` (default 85; rapidfuzz or difflib).
2. Keep areas listed by ≥2 scholars **or** present in `always_keep_areas`; persist to `kept_areas.json`.
3. Score the **title** against that scholar's kept areas using `bags_of_words.json` (venue weight is 0). Phrase match weight 3, single-word weight 1.
4. Highest score ≥ `min_score` wins; ties prefer the more specific area.

`classify(title, venue, scholar_areas)` in `classifier.py` is a pure function (no file I/O).

## Outputs

| File | Notes |
|------|--------|
| `output/classified.csv` | All original columns + filled area fields (gitignored) |
| `output/report.md` | Full-corpus coverage, venue-only count, per-area / reason / scholar stats |
| `output/spot_check.csv` | 100 random classified rows (fixed seed) with empty `CORRECT` column |
| `kept_areas.json` | Artifact consumed by the API |

## Reasons

- `MATCH` — keyword score met the threshold
- `NO_MATCH` — no bag scored high enough
- `NO_COMMON_AREA` — scholar has no kept area
- `BAD_TITLE` — empty, too short, or junk title
