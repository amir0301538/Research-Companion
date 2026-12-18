# Demo classification: Shehzad Khalid

**Branch:** `feature/classification-improved-coverage`  
**Method:** Existing `classify()` only — no code/bags/config/alias changes.  
**Settings:** `venue_weight_factor=0` (title-only), scholar-areas-only, one area per publication.

## Scholar

| Field | Value |
|-------|--------|
| Name | Shehzad Khalid |
| Research areas (raw) | Computer vision \| Pattern Recognition \| Big Data \| Data Analytics \| Internet of Things |

### Normalized scholar areas

From `normalize_scholar_areas()`:

1. `computer vision` (from “Computer vision”; “Pattern Recognition” also aliases to this)
2. `data science` (from “Big Data”)
3. `data analytics` (from “Data Analytics” — no alias/fuzzy hit to a kept name)
4. `internet of things` (from “Internet of Things”)

### Areas actually scored (intersection with kept areas)

Only these entered the classifier loop:

- `computer vision`
- `data science`
- `internet of things`

`data analytics` was dropped by `filter_kept_areas` (not in `kept_areas.json`).

---

## Results

| # | Title | Assigned area | Score | Matched words | Reason |
|---|-------|---------------|------:|---------------|--------|
| 1 | Enhanced network anomaly detection based on deep neural networks | **computer vision** | 1.0 | detect | MATCH |
| 2 | Detection and classification of retinal lesions for grading of diabetic retinopathy | **computer vision** | 1.0 | detect | MATCH |
| 3 | Identification and classification of microaneurysms for early detection of diabetic retinopathy | **computer vision** | 1.0 | detect | MATCH |
| 4 | Cyber security threats detection in internet of things using deep learning approach | **internet of things** | 3.0 | internet of thing | MATCH |
| 5 | Epileptic seizures prediction using deep learning techniques | **Unclassified** | 0.0 | — | NO_MATCH |
| 6 | Malware detection in industrial internet of things based on hybrid image visualization and deep learning model | **computer vision** | 3.0 | imag \| visual \| detect | MATCH |

### Detail

#### 1. Enhanced network anomaly detection based on deep neural networks
- **Assigned:** computer vision  
- **Score:** 1.0  
- **Matched words:** detect  
- **Reason:** MATCH  

#### 2. Detection and classification of retinal lesions for grading of diabetic retinopathy
- **Assigned:** computer vision  
- **Score:** 1.0  
- **Matched words:** detect  
- **Reason:** MATCH  

#### 3. Identification and classification of microaneurysms for early detection of diabetic retinopathy
- **Assigned:** computer vision  
- **Score:** 1.0  
- **Matched words:** detect  
- **Reason:** MATCH  

#### 4. Cyber security threats detection in internet of things using deep learning approach
- **Assigned:** internet of things  
- **Score:** 3.0  
- **Matched words:** internet of thing  
- **Reason:** MATCH  

#### 5. Epileptic seizures prediction using deep learning techniques
- **Assigned:** Unclassified  
- **Score:** 0.0  
- **Matched words:** (none)  
- **Reason:** NO_MATCH  
- **Note:** Scholar profile has no deep learning / medicine / ML kept area among candidates, so title keywords could not assign an area.

#### 6. Malware detection in industrial internet of things based on hybrid image visualization and deep learning model
- **Assigned:** computer vision  
- **Score:** 3.0  
- **Matched words:** imag, visual, detect  
- **Reason:** MATCH  
- **Note:** IoT phrase was available as a candidate, but computer vision scored higher on image/visualization terms.

---

## Summary

- Classified: **5 / 6**
- Unclassified: **1** (epileptic seizures / deep learning — no overlapping candidate area)
- Assigned areas used: computer vision (4), internet of things (1)
