# Research Companion post-training verification

**5 December 2026 · Decision: retain read-only shadow inference.** The existing product successfully served Oracle-backed pages. All four trained heads loaded and produced predictions without retraining. The experimental frozen-domain / fine-tuned-area combination made fewer incorrect validation proposals, but also fewer correct proposals. Independent human labels are still needed to decide whether the trade-off is worthwhile.

## Live system and data protection

Oracle on 127.0.0.1:1521 accepted a direct connection to freepdb1 under RESEARCH_COMPANION. The application ports initially refused connections. Starting the existing product with all three write switches off brought the gateway, Academic, Analytics, Recommendation, User and React services online. The earlier EACCES was an access failure from that execution context. The evidence does not identify which historical Windows or sandbox policy caused it. Administrative listener inspection still encountered Windows error 5. Application-level SQL and HTTP checks succeeded. After the work session resumed, Oracle was again reachable and the gateway had stopped listening. The same safe launcher settings restored the product.

The API passed 13 read-only endpoint checks. Chrome verified publication list and detail, area detail, researcher photo, search, dashboard, analytics and recommendation categories on both localhost and 127.0.0.1. Machine Learning had 18 researcher and 11 university recommendations. Publication recommendations correctly returned an empty set given the absence of saved publication-area assignments. [Live integration evidence and exact Windows commands](NLP_LIVE_INTEGRATION_VERIFICATION.md) · [Final gateway and frontend recheck](../../nlp/artifacts/post-training-v1/final-readiness.json)

**Oracle writes for this task: zero.** Fresh before-and-after read-only exports matched on publication IDs, every assignment, corpus digest and taxonomy digest. All 4,292 rows originally had null area IDs. Preservation of populated assignments was exercised in existing controlled tests. No fake publication was inserted into Oracle. The original production registry, BERTopic pipeline, supervised checkpoints and held-out evaluation were preserved. No weights were trained or activated, and no changes were committed or pushed.

## Saved models and previous results

The 1,000-record approved dataset contains 700 computing, 250 outside and 50 uncertain publications. The frozen partition contains 664 training, 143 validation and 143 test titles, with 50 uncertainty titles separate. Of 42 represented areas, 27 qualified for supervised training. Dataset and split hashes were verified against v1. The original held-out metrics JSON retained its recorded SHA-256.

A fresh Python process validated the original encoder, frozen domain and area heads, separately tuned domain and area encoders, metadata, file hashes, registry thresholds and class mappings. All 27 mapped ID/name pairs matched the current Oracle taxonomy. The tuned encoder hashes differed from the original and from each other. The actual worker reused BERTopic for incremental inference. [Model verification report](NLP_MODEL_ARTIFACT_VERIFICATION.md)

| Original v1 method | Domain accuracy, 143 titles | Area top-1, 93 supported titles | Area top-3 |
|---|---:|---:|---:|
| Legacy BERTopic and semantic rules | 65.7% | 38.7% | 64.5% |
| Frozen MiniLM and supervised heads | 99.3% | 80.6% | 95.7% |
| Fine-tuned MiniLM and supervised heads | 98.6% | 84.9% | 98.9% |

The previous shadow workflow proposed 54 areas, including 45 matches to the AI-assisted annotations and nine disagreements. It sent 52 to review, including all 12 rare-area test titles. These are retrospective experimental results. The original frozen/frozen selection preceded held-out scoring.

## Nine accepted errors

The nine include the radio-broadcasting paper. Its computing probability was 0.9961 and NLP probability was 0.9774. Its document similarity to NLP was only 0.2093. Legacy returned an uncertain domain with no accepted area, so it supplied no contradictory assignment to veto the proposal. High supervised confidence and an abstaining semantic classifier can therefore admit an outside title.

Other disagreements included robot control versus computer vision, reinforcement learning versus cybersecurity, and information retrieval versus NLP or data mining. Several titles name both an application and a method. Some annotations deserve independent adjudication. The individual audit provides each title, expected and predicted area, top five candidates, both probabilities, semantic evidence, rule path, class support and annotation question. The error audit was retrospective. The original test labels were excluded from candidate calibration. [Nine-case analysis](NLP_ACCEPTED_ERROR_ANALYSIS.md) · [Machine-readable errors](../../nlp/artifacts/post-training-v1/accepted-errors.csv)

## Candidate comparison

| Validation result | Current frozen/frozen shadow | Experimental frozen/tuned shadow |
|---|---:|---:|
| Correct / incorrect area proposals | 50 / 8 | 46 / 6 |
| Accuracy among proposals | 86.2% | 88.5% |
| Proposal coverage of 143 titles | 40.6% | 36.4% |
| Sent to review | 46 | 52 |
| Computing recall / outside false passage at domain gate | 98.1% / 2.6% | 98.1% / 2.6% |
| Outside titles receiving a final area | 1 | 0 |
| Supported-area macro F1 | 0.814 | 0.788 |
| Rare titles sent to review | 10 of 12 | 10 of 12 |

Both workflows used the fixed domain threshold and legacy semantic checks. The mixed candidate chose an area cutoff of 0.60 from 0.60, 0.70 and 0.80 on validation. The selection score rewarded correct proposals and penalized wrong proposals and outside assignments. Its main cost was lost correct coverage. Both versions still assigned two rare validation titles incorrectly. The mixed candidate remains separate from the product registry. [Candidate evaluation and cutoff comparison](NLP_HYBRID_CANDIDATE_VALIDATION.md)

## Independent benchmark and coverage

**Reviewer handoff:** Give each reviewer a separate copy of the [blank 300-publication CSV](../../datasets/classification/Research_Companion_Independent_Review_300.csv) and [annotation guide](../../datasets/classification/Independent_Annotation_Guide.md). Keep predictions, the expansion queue and the technical reports away from reviewers during initial annotation.

The sample uses stable publication IDs from the live Oracle export. Deduplication grouped all source titles together with the original 1,000 annotated titles, including the uncertain set. The process excluded 1,071 live rows in groups touching an original title. After grouping and title-length screening, 3,046 eligible representative titles remained. Seeded sampling covered 48 scholars and 15 universities across clear-domain, boundary, interdisciplinary and rare-area retrieval strata. Those strata are sampling cues, not labels. Oracle supplied no abstracts for these 300 rows. Exact- and near-duplicate checks passed; distant paraphrases can still escape title matching. This is a deliberately diverse, within-corpus benchmark, with possible scholar overlap across cohorts.

All human annotation fields are blank. The current and experimental models each produced 300 privately sealed predictions using a BERTopic fit restricted to the original training partition. The benchmark, model configuration and prediction files have recorded hashes. No human-independent accuracy or F1 is available until adjudication. [Benchmark audit](../../nlp/artifacts/post-training-v1/benchmark-audit.json)

The live taxonomy contains 113 records. The current policy identifies 77 canonical computing areas, 13 aliases, 20 scope-review entries and three outside areas. Of the 27 supervised labels, 26 belong to the canonical computing set. Game Theory is supervised but has a scope-review policy. Two live shadow proposals used that label. **Resolve this mismatch before authorizing any automated assignments.**

The expansion queue contains 658 distinct publications for all 51 insufficiently supported canonical computing areas. It is disjoint from both the original dataset and the independent benchmark under the recorded title grouping. The provisional target is 20 verified examples per area, requiring 947 additional labels in total. Even perfect confirmation of the queue would leave 289 examples to source. [Coverage report](NLP_RESEARCH_AREA_COVERAGE.md) · [All area IDs and counts](../../nlp/artifacts/post-training-v1/research-area-coverage.csv) · [Training expansion queue](../../nlp/artifacts/post-training-v1/training-expansion-queue.csv)

## Live dry run

The real worker processed all 4,292 unique IDs in **186.0 seconds**. It used the newly read Oracle data and an existing compatible BERTopic model. The domain gate returned 2,685 computing, 1,605 outside and two low-confidence decisions. Five outside decisions conflicted with semantic evidence and ended in review.

| Final shadow outcome | Publications |
|---|---:|
| Supported area proposed | 1,353 |
| Review required | 1,339 |
| Outside computing | 1,600 |

Of the reviews, 713 had an untrained semantic candidate, 566 had low area confidence, 53 had semantic disagreement, five had domain disagreement and two had low domain confidence. Among area proposals, the median top probability was 0.956, with 10th and 90th percentiles of 0.705 and 0.996. Full distributions for domain, all ranked areas and accepted areas are in the summary. These values measure model behavior; they do not establish accuracy.

The archived replay had 1,354 proposals, 1,338 reviews and 1,600 outside decisions. Only publication ID 158 changed its final status. The previous full-fit evidence treated it as a topic outlier and withheld a legacy area. The current incremental transform assigned a topic and accepted a different legacy area, triggering the hybrid disagreement check. [Per-publication live CSV](../../nlp/artifacts/post-training-v1/live-oracle-dry-run.csv) · [Counts, confidence distributions and snapshot evidence](../../nlp/artifacts/post-training-v1/live-dry-run-summary.json)

## Tests and implementation inventory

| Verification | Final result |
|---|---|
| Existing Python NLP tests | 15 passed |
| Supervised acceptance tests | 7 passed |
| New blinding, candidate-lock, seal and live-data checks | 4 passed |
| Existing backend tests | 72 passed, 2 skipped |
| Additional Nest-to-Python integration test | 1 passed |
| Frontend unit tests | 42 passed |
| Backend and frontend lint | Passed |
| Live website | Both browser origins passed; 13 gateway checks passed |
| Restricted OS administration diagnostics | Service-manager inspection denied; native listener status returned Windows error 5 |
| Independent human-scored evaluation | Pending completed reviewer adjudication |

The dedicated integration test used a private registry and three real publication IDs treated as unseen. Nest queued an import job, the actual Python worker returned proposals and the next poll skipped the settled records. An intentionally missing model version retained the legacy preview and the live gateway stayed ready. Import-marker creation and suppression for empty batches were tested with a fixture. A genuine new production import was intentionally not performed. [Worker test evidence](../../nlp/artifacts/post-training-v1/worker-integration.json)

Inspected components included the live database exporter, physical schema, launcher, importer marker logic, Academic classification service and registry, Python computing policy, prediction and evaluation code, approved CSVs, frozen manifest, models, frontend screens and earlier evidence. New implementation files are under the existing project:

- **Offline verification and review** — nlp/supervised_lab/posttraining.py, independent_review.py, error_audit.py, score_independent.py, posttraining_reports.py and test_posttraining.py.
- **Integration checks** — backend/scripts/verify-post-training.cjs, backend/test/post-training-worker.spec.ts and frontend/tools/post-training-live.cjs.
- **Deliverables** — the blank CSV and guide in datasets/classification, the five supporting reports in backend/docs, and read-only experimental outputs and logs in nlp/artifacts/post-training-v1.

## Operating commands and remaining decisions

From the project directory in PowerShell, start the product with write-disabled overrides. Use its usual controlled restart to apply those settings to an already running service.

~~~powershell
Set-Location 'C:\Users\Computer House\Documents\Research companion FYP\Project'
$env:ORACLE_WRITES_ENABLED='false'
$env:CLASSIFICATION_WRITES_ENABLED='false'
$env:CLASSIFICATION_AUTO_APPLY_ENABLED='false'
$env:CLASSIFICATION_INFERENCE_MODE='shadow'
$env:CLASSIFICATION_EXPERIMENT_VERSION='v1'
node start-product.cjs
~~~

In a second terminal at the same project path, these commands verify live readiness and rerun the saved-evidence tests.

~~~powershell
node backend/scripts/db-check.cjs --direct
Invoke-RestMethod 'http://127.0.0.1:3000/api/v1/health/ready'
$py='.\nlp\.venv312\Scripts\python.exe'
& $py -m unittest nlp.supervised_lab.test_posttraining -v
node frontend/tools/post-training-live.cjs
~~~

After review, save the team's adjudicated copy under the filename below. Keep the original blank file unchanged. The scorer checks source text, IDs, review status, reviewer identifiers, label validity and prediction seals. It refuses to score the blank benchmark and creates a new results file without training.

~~~powershell
& $py -m nlp.supervised_lab.score_independent datasets/classification/Independent_300_Adjudicated.csv nlp/artifacts/post-training-v1/independent-human-results.json
~~~

**Before production activation:** compare both sealed models on the same adjudicated rows, report precision together with coverage and false outside acceptance, resolve the Game Theory scope discrepancy, and assess cases where high supervised confidence coincides with legacy uncertainty. Use separately verified expansion records for future training. Preserve this benchmark for evaluation and use a fresh cohort if its results are used to design another candidate.
