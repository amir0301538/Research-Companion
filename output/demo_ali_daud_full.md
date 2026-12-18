# Full-profile classification: Ali Daud (scholar_id 32)

**Branch:** `feature/classification-improved-coverage`  
**Source CSVs:** `C:\Users\Muhammad Aamir\Desktop\FYP\Project\output\csv`  
**Method:** Existing `classify()` only — title-only, scholar-areas-only, one area per publication.  
**Config:** `venue_weight_factor=0.0`, bags=`bags_of_words.json`

## Scholar

| Field | Value |
|-------|--------|
| Name | Ali Daud |
| Scholar ID | 32 |
| Google Scholar | https://scholar.google.com/citations?hl=en&user=ZaWVvQEAAAAJ |
| h-index | 48 |
| Profile total_publications field | 240 |
| Publications classified here | **240** |

### Research areas (raw)

- Agentic AI
- Machine Learning
- Time Series Forecasting

### Normalized areas

1. `agentic ai` (from “Agentic AI”)
2. `machine learning` (from “Machine Learning”; “Time Series Forecasting” aliases to this)

### Areas actually scored (kept intersection)

- `agentic ai`
- `machine learning`

No other kept areas were available for this scholar, so NLP / deep-learning-only / IoT-only titles often land as Unclassified unless the machine-learning bag fires.

---

## Coverage

| Metric | Value |
|--------|------:|
| Publications | 240 |
| Classified | 86 |
| Unclassified | 154 |
| **Coverage** | **35.8%** |

### Reason counts

- MATCH: 86
- NO_MATCH: 154

---

## Expertise summary

| Assigned area | Papers |
|---------------|-------:|
| machine learning | 86 |
| Unclassified | 154 |
| agentic ai | 0 |

**Dominant area:** `machine learning` (86 papers; 100% of classified titles).  
Agentic AI never won a highest-score assignment on this profile.

Low coverage is expected: the scholar’s Google Scholar area list is narrow (ML / agentic AI / time-series→ML), while many titles are NLP, vision, IoT, or domain papers that do not match those two bags under title-only rules.

---

## Sample classified rows (first 25 by year)

| Year | Title | Area | Score | Matched | Reason |
|------|-------|------|------:|---------|--------|
| 2027 | Deep Learning‐Based Web Attack Detection in IoT Networks Using GAN‐Augmented Traffic Analy | machine learning | 3.0 | deep learn | MATCH |
| 2026 | A quantum-inspired spectral encoding framework for rolling-element bearing fault diagnosis | Unclassified | 0.0 | — | NO_MATCH |
| 2026 | AI-driven dynamic resource allocation for ISAC systems in 6G networks: intelligent beamfor | Unclassified | 0.0 | — | NO_MATCH |
| 2026 | Anomaly-based Threat Detection in Underwater IoTs (UIoTs) with Explainable AI (XAI) | machine learning | 1.5 | anomali detect | MATCH |
| 2026 | Automatic sentence simplification system for Arabic Script Punjabi | Unclassified | 0.0 | — | NO_MATCH |
| 2026 | Biomedical Named Entity Identification using Machine Learning | machine learning | 3.0 | machin learn | MATCH |
| 2026 | Breast Cancer Lesion Classification Using Weighted Bag-of-Visual-Words and Ensemble Learni | machine learning | 5.0 | ensembl learn, classif, ensembl | MATCH |
| 2026 | Correction: Multilayer pyramid pooling self-attention for landslide detection using vision | Unclassified | 0.0 | — | NO_MATCH |
| 2026 | Corrigendum to “LLM predicts human behavior: A BERT-based approach for conscientiousness p | machine learning | 2.0 | predict | MATCH |
| 2026 | Decision‐Stability and Regret Diagnostics for Reinforcement Learning Based Handover in Veh | Unclassified | 0.0 | — | NO_MATCH |
| 2026 | Deep learning for earthquake magnitude prediction using temporal fusion transformers | machine learning | 5.0 | deep learn, predict | MATCH |
| 2026 | Emerging computing technologies for smart roads: A systematic review of enabling systems | Unclassified | 0.0 | — | NO_MATCH |
| 2026 | From brain scans to classifiers: A systematic review of ML-based autism diagnostic framewo | machine learning | 1.0 | classifi | MATCH |
| 2026 | Generative AI: A Comprehensive Overview of Large Language Models for Prompt Engineering | Unclassified | 0.0 | — | NO_MATCH |
| 2026 | Hardware-and software-based fingerprint liveness detection schemes—A literature review | Unclassified | 0.0 | — | NO_MATCH |
| 2026 | Lip reading systems for Urdu alphabets in diverse environments | Unclassified | 0.0 | — | NO_MATCH |
| 2026 | LLM predicts human behavior: A BERT-based approach for conscientiousness personality trait | machine learning | 2.0 | predict | MATCH |
| 2026 | Log-Euclidean covariance descriptors and class-conditioned alignment for severity-robust c | Unclassified | 0.0 | — | NO_MATCH |
| 2026 | Biomedical Named Entity Identification using Machine Learning | machine learning | 3.0 | machin learn | MATCH |

Full per-publication detail (all 240 rows) is in the CSV.

---

## Files

- `output/demo_ali_daud_full.csv` — all 240 rows with scores / matched words / reason
- `output/demo_ali_daud_full.md` — this summary
