# Pipeline results on new Final Data

**Data:** `D:\nlp\Final Data` (updated 2026-12-18)  
**Run:** `python pipeline.py --final-dir "D:\nlp\Final Data"` (full HF suggestions + classify)  
**Scholars:** 10 | **Publications:** 300 | **Enriched:** 7 | **Skipped:** 3

## Coverage

| Metric | Value |
|--------|------:|
| Rows | 300 |
| Classified (MATCH) | 291 |
| Unclassified | 9 |
| **Coverage** | **97.0%** |

## Accuracy (spot-check)

| Metric | Value |
|--------|------:|
| Sample size | 100 MATCH rows (fixed seed 42) |
| CORRECT | 87 |
| BORDERLINE | 11 |
| WRONG | 2 |
| **Strict accuracy** | **87.0%** |
| **Precision-style accuracy** | **97.8%** |

### Notes
- Titles in this Final Data drop look synthetic/mixed (e.g. “Smart farming for security”, “Nlp approaches to recognition”), so some BORDERLINE/WRONG cases reflect ambiguous titles.
- Clear wrongs in the sample: NLP-style title → computer vision; medical diagnosis → cybersecurity.

## Top assigned areas

| Area | Count |
|------|------:|
| machine learning | 48 |
| artificial intelligence | 39 |
| internet of things | 30 |
| cybersecurity | 29 |
| deep learning | 27 |
| computer vision | 25 |

## Files
- `output/pipeline_classified.csv`
- `output/pipeline_report.md`
- `output/pipeline_suggestions.json`
- `output/pipeline_accuracy_spot_check.csv`
- `output/pipeline_accuracy_report.md` (this file)
