# Smart-normalization classification report

**Branch:** `feature/classification-improved-coverage`
**Input:** `output/prepared_full_data.csv` (re-prepared with smart normalize_area)
**Output:** `output/classified_smart_norm.csv`
**Change:** aliases in `area_aliases.json`; fuzzy match >= 85 vs kept areas (rapidfuzz/difflib).

## Coverage

| Metric | Smart norm | Previous improved |
|--------|----------:|------------------:|
| Rows | 7187 | 7187 |
| Classified | 5117 | 5116 |
| **Coverage** | **71.2%** | **71.2%** |
| Delta | +1 rows | — |

## Reason counts

- MATCH: 5117
- NO_MATCH: 2036
- BAD_TITLE: 34

## Top assigned areas

| Area | Count |
|------|------:|
| medicine | 649 |
| computer networks | 460 |
| machine learning | 437 |
| agriculture | 359 |
| wireless communications | 317 |
| internet of things | 308 |
| computer vision | 249 |
| computer science | 240 |
| artificial intelligence | 199 |
| deep learning | 195 |
| management sciences | 151 |
| cybersecurity | 148 |
| software engineering | 138 |
| biology | 137 |
| robotics | 125 |

## Notes

- Title-only matching (`venue_weight_factor=0`); scholar-areas-only; one area per publication.
- No forced labels: Unclassified when BAD_TITLE / NO_COMMON_AREA / NO_MATCH.
- Row-aligned area changes vs improved run: 6 changed, 7181 unchanged.
- Coverage stays at the ~71.2% improved baseline; smart normalization mainly hardens alias/typo handling.
