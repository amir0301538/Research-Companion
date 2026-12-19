# Saved model verification

A fresh Python process loaded the pinned local MiniLM and all four trained head/body combinations with offline model loading. Class mappings were checked against the live Oracle export. Each head returned finite probabilities summing to one. The original annotations, coverage CSV, split manifest and all validation-listed partition files passed SHA-256 verification.

| Head | Classes | Parameter SHA-256 | Temperature |
|---|---|---|---|
| frozen/domain | 2 | c13c0900ac73c2de46340ec049fd09d33205a6a07265308320e79e283ece248d | 0.4 |
| frozen/area | 27 | c13c0900ac73c2de46340ec049fd09d33205a6a07265308320e79e283ece248d | 0.6 |
| tuned/domain | 2 | e00d04937e329b299e7c03dc6cdcc1ebdd77009309fca8b6d6e46f3581048eb4 | 0.6 |
| tuned/area | 27 | 6da4286e85969b2740bbab634ec288be4dd2b2068af51ff2f79bdb7728006a1d | 0.6 |

The frozen heads shared the base encoder hash. The tuned encoders each differed from the base and each other. The pre-existing v1 metrics SHA-256 still equals the previous fresh-process replay digest. The actual incremental worker also loaded and transformed titles with the saved BERTopic model. No fine-tuning or model fitting was executed for this follow-up.

[Base checksum, individual files, all labels, mappings verified and thresholds](../../nlp/artifacts/post-training-v1/artifact-verification.json)
