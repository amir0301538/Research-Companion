# Classification report — new final data

**Branch:** `feature/classification-new-data`  
**Input:** `D:\nlp\Final Data` → `output/prepared_full_data.csv`  
**Output:** `output/classified_new.csv`

## Settings

- `venue_weight_factor`: **0.0** (title-only matching; venue ignored)
- Exactly one area per row (highest score among that scholar’s areas)
- Scholars with **&lt; 4** listed research areas may receive extra bag areas when ≥3 titles clearly match
- Scholars with 4–5+ listed areas left unchanged

## Coverage

| Metric | Value |
|--------|------:|
| Rows (scholar×publication) | 7187 |
| Unique publications | 7148 |
| Scholars | 81 |
| **Classified** | **3049 (42.4%)** |
| NO_MATCH | 4048 |
| BAD_TITLE | 79 |
| NO_COMMON_AREA | 11 |
| Venue-only matches | 0 |

## Counts per predicted area

| Area | Count |
|------|------:|
| medicine | 403 |
| machine learning | 280 |
| internet of things | 246 |
| agriculture | 228 |
| computer networks | 207 |
| wireless communications | 184 |
| artificial intelligence | 142 |
| deep learning | 135 |
| brain-computer interfacing | 119 |
| chemistry | 98 |
| cybersecurity | 87 |
| signal processing | 83 |
| data science | 80 |
| computer science | 73 |
| robotics | 69 |
| cloud computing | 65 |
| software engineering | 64 |
| natural language processing | 63 |
| information security | 62 |
| data mining | 56 |
| computer vision | 44 |
| biology | 42 |
| cryptography | 41 |
| medical imaging | 37 |
| education | 37 |
| embedded systems | 30 |
| image processing | 24 |
| network security | 18 |
| generative ai | 13 |
| digital forensics | 8 |
| agentic ai | 7 |
| computer architecture | 4 |

## Notes

- Prepared with `prepare_new_data.py` (joins publications, authors_publications, scholars, research areas).
- 24 scholars with fewer than 4 listed areas had additional bag areas added from title evidence.
- Old `labels_dev_100.csv` does not apply to this corpus.
