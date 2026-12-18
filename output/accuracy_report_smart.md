# Accuracy spot-check report (smart normalization)

**Branch:** eature/classification-improved-coverage
**Source:** output/classified_smart_norm.csv (MATCH rows only)
**Sample:** 150 publications (fixed seed 42)

## Headline metrics

| Metric | Value |
|--------|------:|
| Full-corpus coverage | **71.2%** (5117/7187) |
| Sample size (MATCH only) | 150 |
| CORRECT | 115 |
| WRONG | 5 |
| BORDERLINE | 30 |
| **Strict accuracy** (CORRECT / all) | **76.7%** |
| **Precision-style accuracy** (CORRECT / (CORRECT+WRONG)) | **95.8%** |
| Acceptable rate (CORRECT+BORDERLINE) | 96.7% |

Compared with prior improved-run spot-check: strict 90.0%, precision-style 95.7%.

## Judgment rubric

- **CORRECT** — title clearly belongs to the assigned research area
- **WRONG** — title clearly belongs to a different domain
- **BORDERLINE** — plausible but another area would fit as well or better

## Wrong assignments (5)

- **medicine** — Selective Kernel Domain Adaptation with LMMD Alignment for Milling Machines Fault Diagnosis
  - Milling machine fault diagnosis — mechanical, not medicine
- **management sciences** — Long-term effects of appendectomy in humans: is it the optimal management of appendicitis?
  - Appendectomy / appendicitis management — medicine, not management sciences
- **internet of things** — Optic disc segmentation and classification in color fundus images: a resource-aware healthcare service in smar
  - Optic disc fundus image segmentation — medical imaging/CV, not IoT
- **robotics** — Improving teaching and learning through automated short-answer marking
  - Automated short-answer marking — education/NLP, not robotics
- **medicine** — Witches' broom; a new disease on potato in Punjab.
  - Potato witches broom disease — agriculture/plant pathology, not medicine

## Borderline cases (30; first 12)

- **machine learning** — An Investigation of Some Nonlinear Iterative Schemes for Predicting Geotechnical Failure Mechanism Involving N
  - Plausible; agriculture also fits
- **internet of things** — Optimal buffer management for relay nodes in integrated wireless sensor and vehicular networks
  - Plausible; computer networks also fits
- **machine learning** — Assessing Nonstationary Hydroclimatic Impacts on Streamflow in the Soan River Basin, Pakistan, Using Mann–Kend
  - Hydroclimatic streamflow; ML via neural net is weak domain fit
- **artificial intelligence** — Artificial neural network-based speech recognition using dwt analysis applied on isolated words from oriental 
  - ANN speech recognition; NLP/signal also fit
- **embedded systems** — MEMS based Braille system
  - MEMS Braille; assistive devices more than embedded systems alone
- **signal processing** — Advances in equalization and diversity for portable wireless systems
  - Plausible; wireless communications also fits
- **wireless communications** — FRESH-DFE: a new structure for interference cancellation
  - Plausible; biology also fits
- **education** — P01-347-Cognitive function in children. gander specific difference in general public primary school children i
  - Cognitive function school survey; weak education keyword
- **artificial intelligence** — Duplicated tasks elimination for cloud data center using modified grey wolf optimization algorithm for energy 
  - Plausible; cloud computing also fits
- **data science** — Variants of Teaching First Course in Database Systems.
  - Database course teaching — education fits as well as data science
- **computer networks** — Mesh partitioning and efficient equation solving techniques by distributed finite element methods: A survey
  - Plausible; computer science also fits
- **agriculture** — Human Exposure to Toxic Metals and Microbiological Pollution via AC-filter Dust from Industrial, Residential a
  - Industrial AC-filter dust exposure — environmental/occupational more than agriculture

## Files

- output/accuracy_spot_check_smart.csv — full sample with judgments
- output/accuracy_report_smart.md — this summary
- output/report_smart_norm.md — coverage / reason counts
