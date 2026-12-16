# Research Companion — publication research-area classification

Rule-based bag-of-words classifier that assigns each publication to one of its scholar's common research areas (or `Unclassified`).

## Setup

```bash
pip install -r requirements.txt
```

Input CSVs stay outside the repo (never commit them):

- `D:\nlp\Full data.csv` — full publication table (~4993 rows)
- `D:\nlp\labels_dev_100.csv` — hand-checked dev labels for tuning

## Usage

```bash
# Classify all rows → output/classified.csv
python run.py --input "D:\nlp\Full data.csv" --output output/classified.csv

# Evaluate on labels + write output/report.md (also re-runs the pipeline)
python evaluate.py --labels "D:\nlp\labels_dev_100.csv"

# Unit tests (exceptional cases)
python -m unittest discover -s tests -v
```

## Method

1. Normalize scholar areas (aliases such as `AI`→`artificial intelligence`, `IoT`→`internet of things`, split `machine/deep learning`).
2. Keep only areas listed by ≥2 scholars (configurable in `config.json`).
3. Score `title` + `venue` against that scholar's kept areas using `bags_of_words.json` (25 keywords each). Phrase match weight 3, single-word weight 1, venue matches ×0.5.
4. Highest score ≥ `min_score` wins; ties prefer the more specific area (e.g. deep learning over machine learning over artificial intelligence).

`classify(title, venue, scholar_areas)` in `classifier.py` is a pure function (no file I/O) so it can later sit behind an API that updates a database.

## Outputs

| File | Notes |
|------|--------|
| `output/classified.csv` | All original columns + filled `PUBLICATION_RESEARCH_AREA`, `MATCH_SCORE`, `MATCHED_WORDS`, `REASON` (gitignored) |
| `output/report.md` | Coverage / accuracy / per-area / per-reason / per-scholar stats |

## Reasons

- `MATCH` — keyword score met the threshold
- `NO_MATCH` — no bag scored high enough
- `NO_COMMON_AREA` — scholar has no kept (≥2-scholar) area
- `BAD_TITLE` — empty, too short, or junk title
