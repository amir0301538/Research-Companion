# Improved classification report

**Branch:** eature/classification-improved-coverage
**Output:** output/classified_improved.csv

## Comparison

| Metric | Previous | Improved |
|--------|---------:|---------:|
| Coverage | 42.4% (3049/7187) | **71.2% (5116/7187)** |
| Venue weight | 0.0 | 0.0 |
| min_score | 1.0 | 0.5 |

## Reason counts

- MATCH: 5116
- NO_MATCH: 2037
- BAD_TITLE: 34

## Top predicted areas

- medicine: 649
- computer networks: 459
- machine learning: 437
- agriculture: 359
- wireless communications: 317
- internet of things: 308
- computer vision: 247
- computer science: 240
- artificial intelligence: 199
- deep learning: 195
- management sciences: 151
- cybersecurity: 149
- software engineering: 138
- biology: 137
- robotics: 125
- chemistry: 115
- education: 105
- information security: 93
- brain-computer interfacing: 93
- cloud computing: 90

## What changed

- Expanded bags to ~30–35 keywords/area (richer domain terms for medicine, agriculture, biology, chemistry, power systems, and computing areas).
- min_score 1.0 → 0.5; milder BAD_TITLE thresholds (8 chars / 1 alpha word).
- Slightly relaxed broad-area weak-token list; non-adjacent multi-word phrase fallback (half phrase weight).
- Title-evidenced area extension up to 8 bag areas per scholar (stronger hit threshold when raw profile already had ≥4 labels).

## Accuracy trade-offs

- Broader bags and area extension raise coverage but can assign a plausible neighbouring area (e.g. medicine vs medical imaging, IoT vs networks).
- Unclassified remains when no keyword evidence exists; no forced defaults.
- Target accuracy ~75% is the intended compromise; spot-check classified_improved.csv before production use.
