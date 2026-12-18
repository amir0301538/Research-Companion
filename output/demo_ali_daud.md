# Demo classification: Ali Daud

**Branch:** `feature/classification-improved-coverage`  
**Method:** Existing `classify()` only — no code/bags/config/alias changes.  
**Settings:** `venue_weight_factor=0` (title-only), scholar-areas-only, one area per publication.

## Scholar

| Field | Value |
|-------|--------|
| Name | Ali Daud |
| Research areas (raw) | Agentic AI \| Machine Learning \| Time Series Forecasting |

### Normalized scholar areas

From `normalize_scholar_areas()` / `area_aliases.json` (+ fuzzy):

1. `agentic ai` (from “Agentic AI”)
2. `machine learning` (from “Machine Learning”; “Time Series Forecasting” aliases to this)

### Areas actually scored (intersection with kept areas)

Only these entered the classifier loop:

- `agentic ai`
- `machine learning`

No NLP / deep learning / education kept area was available on this profile, so titles that only fit those domains cannot match unless ML/agentic bags fire.

---

## Results

| # | Title | Assigned area | Score | Matched words | Reason |
|---|-------|---------------|------:|---------------|--------|
| 1 | BERT applications in natural language processing: a review | **Unclassified** | 0.0 | — | NO_MATCH |
| 2 | Predicting student performance using advanced learning analytics | **machine learning** | 2.0 | predict | MATCH |
| 3 | Exploring the frontiers of deep learning and natural language processing: A comprehensive overview of key challenges and emerging trends | **machine learning** | 3.0 | deep learn | MATCH |
| 4 | Knowledge discovery through directed probabilistic topic models: a survey | **machine learning** | 3.0 | topic model | MATCH |
| 5 | Deep learning for lungs cancer detection: a review: Javed et al. | **machine learning** | 3.0 | deep learn | MATCH |

### Detail

#### 1. BERT applications in natural language processing: a review
- **Assigned:** Unclassified  
- **Score:** 0.0  
- **Matched words:** (none)  
- **Reason:** NO_MATCH  
- **Note:** Strong NLP/BERT title, but this scholar’s scored areas are only agentic AI and machine learning — neither bag produced a score ≥ `min_score` for this title.

#### 2. Predicting student performance using advanced learning analytics
- **Assigned:** machine learning  
- **Score:** 2.0  
- **Matched words:** predict  
- **Reason:** MATCH  

#### 3. Exploring the frontiers of deep learning and natural language processing: A comprehensive overview of key challenges and emerging trends
- **Assigned:** machine learning  
- **Score:** 3.0  
- **Matched words:** deep learn  
- **Reason:** MATCH  

#### 4. Knowledge discovery through directed probabilistic topic models: a survey
- **Assigned:** machine learning  
- **Score:** 3.0  
- **Matched words:** topic model  
- **Reason:** MATCH  

#### 5. Deep learning for lungs cancer detection: a review: Javed et al.
- **Assigned:** machine learning  
- **Score:** 3.0  
- **Matched words:** deep learn  
- **Reason:** MATCH  

---

## Expertise summary

| Assigned area | Papers |
|---------------|-------:|
| machine learning | 4 |
| Unclassified | 1 |
| agentic ai | 0 |

**Dominant area:** machine learning (4/5 classified titles).  
Agentic AI never won (no title scored higher on that bag than on ML).  
The BERT/NLP review stayed Unclassified because NLP is not among this scholar’s kept candidate areas.
