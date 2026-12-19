# Frozen-domain and tuned-area candidate

All comparisons use the original 143 validation titles, with 105 computing, 38 outside and 12 rare computing titles. The supported-area macro F1 uses 93 known computing titles. Each combination uses the same training-only BERTopic fit, transformed validation topics, current taxonomy ID checks, disagreement veto and novel-area review handling. Domain FAR counts outside titles passed through the gate. Outside assigned counts those still receiving an area after the second stage.

| Domain / area head | Area cutoff | Domain FAR | Computing recall | Area macro F1 | Right / wrong proposals | Proposed / all | Reviews / all | Rare to review | Outside assigned | Selection score |
|---|---|---|---|---|---|---|---|---|---|---|
| frozen / frozen | 0.6 | 2.6% | 98.1% | 0.814 | 50 / 8 | 40.6% | 46 / 143 | 10 / 12 | 1 | 31 |
| tuned / tuned | 0.7 | 2.6% | 99.0% | 0.788 | 43 / 6 | 34.3% | 56 / 143 | 10 / 12 | 0 | 31 |
| frozen / tuned | 0.6 | 2.6% | 98.1% | 0.788 | 46 / 6 | 36.4% | 52 / 143 | 10 / 12 | 0 | 34 |
| frozen / tuned | 0.7 | 2.6% | 98.1% | 0.788 | 42 / 6 | 33.6% | 56 / 143 | 10 / 12 | 0 | 30 |
| frozen / tuned | 0.8 | 2.6% | 98.1% | 0.788 | 39 / 5 | 30.8% | 60 / 143 | 11 / 12 | 0 | 29 |

The domain cutoffs are 0.50 for computing and 0.49 for outside. Both existing comparison systems retained their v1 area thresholds. Only the mixed candidate explored 0.60, 0.70 and 0.80. The validation utility was correct proposals minus twice the wrong proposals minus three times outside assignments. The chosen threshold was 0.6. Threshold choice used no original test labels. Area-head probabilities use each saved head’s existing temperature.

The mixed candidate at 0.60 accepted 52 titles, with 46 correct and six incorrect. The existing shadow accepted 58, with 50 correct and eight incorrect. Accepted precision rose from 86.2% to 88.5% while coverage and area macro F1 fell. Both proposed wrong areas for two rare validation titles. The mixed candidate blocked the one outside validation title that crossed the gate. This small retrospective comparison cannot settle which classifier is safer on new human-reviewed data.

The two versions’ predictions on the blind 300 were generated before adjudication. Both used a topic model fitted exclusively on the original training split. Prediction files are kept in the private experiment folder. The original full-corpus production topic model was excluded from benchmark inference. The registry still selects frozen/frozen for shadow.

[Validation comparison](../../nlp/artifacts/post-training-v1/validation-comparison.csv) · [Frozen candidate configuration and file hashes](../../nlp/artifacts/post-training-v1/frozen-candidate.json)
