# Research Companion supervised NLP training and evaluation

**4 December 2026 · Experiment v1 · Experimental proposals only**

The selected frozen MiniLM classifier recognized 105 of 105 computing titles and 37 of 38 outside titles in the frozen test set. Its area head ranked the annotated answer first for 75 of 93 supported titles. The hybrid shadow workflow accepted 54 area proposals, of which 45 matched the AI-assisted annotations. All 12 rare-area titles went to review. One outside title still received an area proposal. These measurements support continued shadow evaluation. The existing BERTopic worker remains authoritative for Oracle assignments.

Two separate Sentence Transformer bodies were genuinely fine-tuned and serialized. The tuned area model scored 79/93 on top-1 ranking, the strongest held-out area result. The registry had already selected the frozen model using validation outcomes. The held-out results did not change that selection. No Oracle writes, schema migrations, commits, pushes, dataset uploads or model uploads were performed.

## Repository, environment and evidence

Work used the existing Windows project, branch `feature/google-scholar-scraper`. Git already showed a modified ignore file and multiple untracked project directories. The experiment used new source modules, a new ignored artifact directory and small changes to the existing classification worker and its job configuration. Original copies of the modified worker, service and service test are in `nlp/artifacts/supervised-backup-v1/`. The pre-existing `nlp/artifacts/` ignore rule covers both fine-tuned checkpoints.

| Inspected component | What the source established |
|---|---|
| `nlp/publication_classification/{data,pipeline,computing,semantic_quality,scoring,main}.py`, `computing-policy.json` | Existing scope gate, two semantic concept views, clustering, topic-centroid reuse, pinned CPU encoder, thresholds and review policy |
| `backend/apps/academic-service/src/classification{.repository,.service,-preflight,-registry}.ts` | Read-only snapshot extraction, current physical-field projection, null-only updates, digest checks, background startup/poll/import handling and versioned text hashes |
| `../RC_Python_Importer/nlp_import_trigger.py`, `nlp/tests/`, `backend/test/publication-classification.spec.ts` | Committed-import marker, controlled integration tests, duplicate prevention and restart handling |
| `start-product.cjs`, backend/frontend package manifests, `nlp/requirements.txt`, local runtime and artifact tree | Existing single launcher, Oracle preflight, regression commands and local pinned model |
| Approved CSVs and newest available saved classification input | Actual approved rows, stable ID mapping and archived snapshot digests |

Hardware was an AMD Ryzen 3 PRO 4450U with Radeon Graphics, eight logical processors, 15.33 GiB physical RAM and approximately 70 GiB free disk at the audit. Training used four CPU threads. PyTorch reported CUDA unavailable. The existing Python 3.12.10 environment had PyTorch 2.8.0+cpu, Sentence Transformers 3.4.1, Transformers 4.49.0, scikit-learn 1.6.1, NumPy 2.2.6 and BERTopic 0.17.4. SetFit was absent. Training used the installed Sentence Transformers cosine-similarity loss with a PyTorch optimization loop. The existing environment and original checkpoint were reused without installing packages.

## Dataset validation and frozen split

Both files decoded as UTF-8. All six required columns were present. Every record had a usable title, a source record number and annotation provenance. All 700 computing records had one consistent primary area and training target. All 250 outside records had the outside target. The 50 uncertainty records intentionally had empty area and training labels. All 1,000 provenance values were `AI_PROPOSED_REQUIRES_HUMAN_REVIEW`. The coverage CSV counts agreed with the annotations. Exact normalized duplicates, invalid statuses, unresolved mappings and conflicting-label groups each numbered zero.

The grouping pass normalized Unicode, case, punctuation and whitespace. It compared character 3–5 gram TF-IDF cosine (≥0.84), token Jaccard similarity (≥0.83), and token containment for titles with at least eight distinct tokens. It joined connected pairs before splitting. One near-duplicate pair, source records 1803 and 1848, stayed together in training. These heuristics cannot rule out differently worded paraphrases. Source record numbers served only as dataset identifiers. The title was the sole input feature. No scholar identifiers or consistent abstracts were provided, so scholar-disjoint and abstract-based experiments were unavailable.

| Partition | Computing | Outside | Uncertain | Domain total | Supported-area rows |
|---|---:|---:|---:|---:|---:|
| Train | 490 | 174 | 0 | 664 | 434 |
| Validation | 105 | 38 | 0 | 143 | 93 |
| Held-out test | 105 | 38 | 0 | 143 | 93 |
| Separate ambiguity set | 0 | 0 | 50 | — | — |

The seed was 42. Splits were class- and group-aware. Class support required at least 10 total rows, two training rows and at least one independent validation and test row. This gave 620 supported titles across 27 areas. Another 80 computing titles in 15 rare areas remained eligible for domain training and evaluation. Seventy-one of the 113 snapshot area names had no labelled examples. Several supported classes still have only two test examples, which limits the precision of individual class estimates.

| Evidence | SHA-256 |
|---|---|
| Original annotations | `d18218922df112146e9aa08ed9043992044a3acbd7dbf05970c1d8e13fc68b67` |
| Original coverage file | `48d7adfc97037d67c447d598ec1d322a8b870fdc17ec6d5cced64eac144cd9f8` |
| Frozen master manifest | `269b23a4453be29f541c432a823f996506fab9e6a8026c1853b7678815294ffb` |
| Frozen test CSV | `55393504294733058861d63dfe5d712f80fc238bcba973ee385604b3188afa3e` |
| Archived Oracle taxonomy | `b8c5cf0beecab18cb0ac9edc30cc1ceb2c098d0e94c4890d4787d26519316be8` |

The validated dataset and partition checksums are available together. [Validation report](../../nlp/artifacts/supervised/v1/validation.json) · [Master manifest](../../nlp/artifacts/supervised/v1/manifest.csv) · [All 113 area counts](../../nlp/artifacts/supervised/v1/distribution.csv) · [Unsupported areas](../../nlp/artifacts/supervised/v1/unsupported.csv) · [Duplicate evidence](../../nlp/artifacts/supervised/v1/duplicates.csv)

### Supported primary areas

| Stable snapshot ID | Supported primary area | Train | Validation | Test | Total |
|---|---|---|---|---|---|
| 18 | Artificial Intelligence | 17 | 3 | 3 | 23 |
| 4000061 | Bioinformatics | 7 | 2 | 2 | 11 |
| 21 | Brain-Computer Interfacing | 33 | 7 | 7 | 47 |
| 4000012 | Cloud Computing | 17 | 3 | 3 | 23 |
| 24 | Computer Networks | 11 | 2 | 2 | 15 |
| 7 | Computer Vision | 30 | 6 | 6 | 42 |
| 1007 | Cryptography | 11 | 2 | 2 | 15 |
| 33 | Cyber Security | 25 | 5 | 5 | 35 |
| 4000069 | Data Mining | 18 | 4 | 4 | 26 |
| 3 | Deep Learning | 15 | 3 | 3 | 21 |
| 4000059 | Edge Computing | 19 | 4 | 4 | 27 |
| 4000046 | Game Theory | 7 | 2 | 2 | 11 |
| 1002 | Image Processing | 10 | 2 | 2 | 14 |
| 4000037 | Information Systems | 12 | 3 | 3 | 18 |
| 23 | Internet of Things | 10 | 2 | 2 | 14 |
| 4000049 | Intrusion Detection | 11 | 2 | 2 | 15 |
| 6 | Machine Learning | 17 | 4 | 4 | 25 |
| 4000075 | Medical Image processing | 19 | 4 | 4 | 27 |
| 4000035 | Natural Language Processing | 34 | 8 | 8 | 50 |
| 14 | Reinforcement Learning | 9 | 2 | 2 | 13 |
| 20 | Robotics | 12 | 3 | 3 | 18 |
| 9 | Semantic Information retrieval | 24 | 5 | 5 | 34 |
| 4000070 | Software Engineering | 18 | 4 | 4 | 26 |
| 19 | Time Series Forecasting | 8 | 2 | 2 | 12 |
| 4000019 | Vehicular Networks | 11 | 2 | 2 | 15 |
| 4000018 | Wireless Communications | 16 | 4 | 4 | 24 |
| 4000015 | WSN | 13 | 3 | 3 | 19 |

The rare represented areas were Digital Signal Processing (9), Information Hiding (9), Data Science (7), Federated Learning (7), Optimization (7), Artificial Swarms (6), Educational Data Mining (6), High Performance Computing (6), Network Security (6), Digital Twins (4), Embedded Systems (4), Generative AI (4), Blockchain in Wireless Networks (2), Computer Architecture (2), Computing (1). Canonical IDs were taken from the reconciled Oracle snapshot. Normalized names must resolve uniquely. Ambiguous or unresolved training labels stop preparation. At runtime, a candidate's current ID and name must still match. Existing policy aliases remain available through legacy semantic matching.

## Training and verification

The base checkpoint was `sentence-transformers/all-MiniLM-L6-v2`, revision `1110a243fdf4706b3f48f1d95db1a4f5529b4d41`. The legacy experiment ran the existing computing gate and BERTopic fit on 664 training titles. It admitted 403 titles for clustering, discovered 14 topics and completed the training preview in 60.1 seconds. Validation and test titles used the saved model's incremental transform. The production topic model and its pre-existing full-corpus fit were excluded from the test experiment. The legacy policy itself had earlier been developed in this project using its corpus, so this retrospective comparison cannot establish performance on a prospective independent cohort.

Frozen and fine-tuned experiments trained separate logistic heads for domain and primary area. For each tuned encoder, one epoch comprised 40 batches of eight pairs, using AdamW at 0.00002 and gradient clipping at 1.0. Each run sampled 160 positive and 160 negative title pairs from training only. Positive pairs sampled same-class titles and negatives sampled two distinct classes, with uniform class sampling to give less common classes representation. The heads used all applicable training titles at their observed frequencies. The two candidate regularization strengths were 4 and 16. Temperature scaling used validation log loss over 0.4, 0.6, 0.8, 1.0, 1.25 and 1.5. These probabilities describe the fitted classification heads. Legacy semantic scores are similarities.

| Encoder | Head | Train / validation | LR head C | Temperature | Elapsed seconds | Encoder hash after training¹ |
|---|---|---|---|---|---|---|
| Frozen MiniLM | domain | 664 / 143 | 4 | 0.4 | 16.8 | c13c0900ac73c2de |
| Frozen MiniLM | area | 434 / 93 | 16 | 0.6 | 8.8 | c13c0900ac73c2de |
| Fine-tuned MiniLM | domain | 664 / 143 | 16 | 0.6 | 97.9 | e00d04937e329b29 |
| Fine-tuned MiniLM | area | 434 / 93 | 16 | 0.6 | 52.5 | 6da4286e85969b27 |

¹ The original parameter hash begins `c13c0900ac73c2de`. Both tuned model hashes differed, both frozen hashes matched, and fresh Python processes reloaded the saved checkpoints for evaluation. Per-step actual losses, full parameter hashes, package versions, class mappings, configurations, timestamps, head checksums and serialization hashes are under each stage directory. The four measured training jobs totalled **176.0 seconds** of stage time, including head calibration and serialization. Wall time can vary when other tests are running.

## Model selection on validation

| Candidate | Domain accuracy | Area top 1 | Area macro F1 | Correct proposals / proposed | Incorrect outside gate passes | Selection utility |
|---|---|---|---|---|---|---|
| Legacy BERTopic | 69.2% | 34.4% | 30.7% | 18/28 | 0 | 0.056 |
| Frozen MiniLM | 97.9% | 82.8% | 81.4% | 70/86 | 1 | 0.490 |
| Fine-tuned MiniLM | 98.6% | 78.5% | 78.8% | 59/71 | 1 | 0.476 |

Computing and outside gate thresholds were chosen from a fixed grid with a 5% empirical cap on false passage and false rejection separately. The chosen rule for both heads was computing probability ≥0.50 for computing, ≤0.49 for outside, with the interval between sent to review. Area proposals required an empirical validation precision of at least 80% on at least five accepted rows, including gate mistakes and rare titles. The least restrictive qualifying threshold was 0.60 for frozen and 0.70 for tuned. Narrow domain abstention and small validation samples make future validation important.

The selection score credited correct area assignments and correct outside decisions. It deducted two points per wrong assignment, three per outside title passed through the gate and one per incorrectly rejected computing title, then divided by 143. All three approaches were compared, and the best supervised candidate entered shadow evaluation. The selection score measured the two-stage model before the additional hybrid disagreement rule. Production promotion requires independent label review and live operational verification. [Frozen selection and thresholds](../../nlp/artifacts/supervised/v1/registry.json)

## Held-out results

### Domain classification on all 143 labelled titles

| Method | Accuracy | Balanced accuracy | Computing precision | Computing recall | Computing F1 | Macro F1 | Outside passed gate | Abstained |
|---|---|---|---|---|---|---|---|---|
| Legacy BERTopic | 65.7% | 55.7% | 100.0% | 77.1% | 87.1% | 69.0% | 0.0% | 34.3% |
| Frozen MiniLM | 99.3% | 98.7% | 99.1% | 100.0% | 99.5% | 99.1% | 2.6% | 0.0% |
| Fine-tuned MiniLM | 98.6% | 98.2% | 99.0% | 99.0% | 99.0% | 98.2% | 2.6% | 0.0% |
| Hybrid shadow | 99.3% | 98.7% | 99.1% | 100.0% | 99.5% | 99.1% | 2.6% | 0.0% |

Abstentions count against ordinary accuracy and recall. Balanced accuracy averages recall for computing and outside. Zero false acceptances for legacy accompanied 49 domain abstentions. The frozen model's Brier score was 0.0080 and its 10-bin expected calibration error was 0.0129. The tuned model scored 0.0123 and 0.0137 respectively. Calibration estimates come from only 143 titles.

| Method | Computing → computing / outside / review | Outside → computing / outside / review |
|---|---|---|
| Legacy BERTopic | 81 / 0 / 24 | 0 / 13 / 25 |
| Frozen MiniLM | 105 / 0 / 0 | 1 / 37 / 0 |
| Fine-tuned MiniLM | 104 / 1 / 0 | 1 / 37 / 0 |

### Area ranking on 93 supported computing titles

| Method | Top 1 | Top 3 | Top 5 | Macro precision | Macro recall | Macro F1 | Weighted F1 |
|---|---|---|---|---|---|---|---|
| Legacy BERTopic | 38.7% | 64.5% | 76.3% | 49.8% | 38.1% | 39.0% | 41.4% |
| Frozen MiniLM | 80.6% | 95.7% | 100.0% | 85.2% | 80.1% | 80.2% | 79.7% |
| Fine-tuned MiniLM | 84.9% | 98.9% | 100.0% | 88.7% | 86.1% | 85.4% | 84.2% |

Each method is scored on the same 93 titles, independently of whether its domain gate passed the title. The top-k metrics describe ranking before abstention. Legacy ranks all approved semantic candidates using its document/topic rule, using document evidence where no topic is available. Frozen and tuned heads rank 27 supported candidates. Hybrid shadow uses the frozen ranking and applies additional checks to the final proposal.

### End-to-end outcomes on all 143 titles

| Method | Correct domain | Correct area / proposals | Proposal accuracy | Proposal coverage | Correct outside | Reviews | Decided correctly / all | Rare proposed / correct |
|---|---|---|---|---|---|---|---|---|
| Legacy BERTopic | 94/143 | 23/36 | 63.9% | 25.2% | 13 | 94 | 25.2% | 9 / 8 |
| Frozen MiniLM | 142/143 | 69/89 | 77.5% | 62.2% | 37 | 17 | 74.1% | 7 / 0 |
| Fine-tuned MiniLM | 141/143 | 63/77 | 81.8% | 53.8% | 37 | 28 | 69.9% | 7 / 0 |
| Hybrid shadow | 142/143 | 45/54 | 83.3% | 37.8% | 37 | 52 | 57.3% | 0 / 0 |

“Decided correctly / all” credits correct area assignments and correct outside decisions and keeps reviews in the denominator. Proposal coverage uses all 143 titles. Hybrid shadow produced 45 correct and 9 incorrect area proposals, 37 correct outside decisions, and 52 reviews. Its total decision coverage was 91/143 (63.6%). The tuned model incorrectly rejected one computing title. The frozen and hybrid workflows incorrectly rejected zero. Each supervised workflow passed one outside title through the gate and proposed an area for it. Of 12 rare titles, the unguarded frozen and tuned methods each proposed seven incorrect areas. Hybrid sent all 12 to review. Legacy correctly assigned eight rare titles under its broader semantic policy.

One false acceptance illustrates the risk of relying on confidence alone. A radio-broadcasting study on China Radio International’s Urdu service and its programming strategies was annotated outside computing. The frozen model gave it 0.996 computing probability and 0.977 for Natural Language Processing, and the hybrid checks still accepted it. Another disagreement concerned a survey of author rankings in academic social networks. Its annotated area was Semantic Information retrieval, while the proposed area was Data Mining.

### Ambiguity behavior on the separate 50 titles

| Method | Area proposed | Outside | Review |
|---|---|---|---|
| Legacy BERTopic | 5 | 3 | 42 |
| Frozen MiniLM | 17 | 8 | 25 |
| Fine-tuned MiniLM | 15 | 10 | 25 |
| Hybrid shadow | 12 | 7 | 31 |

These 50 titles have no verified binary or area answers. The 12 hybrid area proposals and seven outside outcomes need human adjudication. Assigning an accuracy to this set would be misleading.

[Numerical metrics](../../nlp/artifacts/supervised/v1/evaluation/metrics.json) · [Model comparison](../../nlp/artifacts/supervised/v1/evaluation/model-comparison.csv) · [Held-out predictions](../../nlp/artifacts/supervised/v1/evaluation/test-predictions.csv) · [Ambiguity predictions](../../nlp/artifacts/supervised/v1/evaluation/ambiguity-predictions.csv)

Legacy BERTopic — [per-class precision, recall, F1 and support](../../nlp/artifacts/supervised/v1/evaluation/legacy-per-class.csv) · [domain matrix](../../nlp/artifacts/supervised/v1/evaluation/legacy-domain.svg) · [area matrix](../../nlp/artifacts/supervised/v1/evaluation/legacy-area.svg)

Frozen MiniLM — [per-class precision, recall, F1 and support](../../nlp/artifacts/supervised/v1/evaluation/frozen-per-class.csv) · [domain matrix](../../nlp/artifacts/supervised/v1/evaluation/frozen-domain.svg) · [area matrix](../../nlp/artifacts/supervised/v1/evaluation/frozen-area.svg)

Fine-tuned MiniLM — [per-class precision, recall, F1 and support](../../nlp/artifacts/supervised/v1/evaluation/tuned-per-class.csv) · [domain matrix](../../nlp/artifacts/supervised/v1/evaluation/tuned-domain.svg) · [area matrix](../../nlp/artifacts/supervised/v1/evaluation/tuned-area.svg)

Hybrid shadow — [per-class precision, recall, F1 and support](../../nlp/artifacts/supervised/v1/evaluation/shadow-per-class.csv) · [domain matrix](../../nlp/artifacts/supervised/v1/evaluation/shadow-domain.svg) · [area matrix](../../nlp/artifacts/supervised/v1/evaluation/shadow-area.svg)

## Integration, Oracle safety and expansion

The Academic Service passes the inference mode and experiment version in its existing Python job. The original worker completes the authoritative preview first. The experimental worker writes `experimental-proposals.json` in the same run directory, containing current publication IDs, prior assignments, candidates, probabilities, review reasons, model version and taxonomy digest. It has no database client or write method. The service's apply path continues to consume only the original digest-checked preview. Existing assignments retain the original null-only database guard. Missing, incompatible or corrupt artifacts retain the completed legacy preview and record the fallback reason.

| Mode | Effect on new classification jobs |
|---|---|
| `legacy` | Original classification only |
| `supervised` | Original classification plus independent, read-only two-stage proposals |
| `hybrid` | Read-only supervised proposals with legacy domain/area disagreement checks and semantic review of unseen or unsupported areas |
| `shadow` (initial default) | Runs the hybrid checks beside the authoritative legacy workflow and saves results for comparison |

The existing importer marker, startup scan, 60-second rescan, content digests, retry limits and batch limit of 256 continue to select unassigned new or changed records. Inference runs in a background worker. Models are loaded locally and cached within the worker process. Every new job loads the selected model version. Changing the version alone does not rescore settled rows in the legacy registry. Use a separate read-only snapshot run for a deliberate backfill or to replay proposals after repairing an artifact. An interrupted sidecar cannot authorize Oracle writes. A supervised failure after a successful legacy job leaves a fallback record and requires an explicit replay for that settled batch.

In experimental modes a strictly additive taxonomy can queue a new read-only full topic preview once, with bounded retries. The previous snapshot must retain every original ID, name, category and description under the same policy. Renames, removals or policy changes use the existing full-preview review requirement. A new class has no supervised output weight. Hybrid compares eligible novel or rare area names and available descriptions with existing candidates on the same cosine scale. A strong novel winner goes to review with its current Oracle ID. Strong disagreement with an accepted legacy area or a contradictory legacy domain decision also goes to review. A retrain remains an explicit operation.

**Oracle check.** Direct and pooled diagnostics returned `NJS-503 / EACCES`. The new read-only physical schema and constraint exporter also failed at connection. This prevented verification of today's live taxonomy, assignments, new imports and end-to-end HTTP requests. No Oracle DML or DDL ran. The locally available snapshot was extracted at **11:29:08 PKT on 4 December 2026**. Its counts, IDs and digests reconciled before use. All 4,292 publications in the snapshot had null area assignments and it contained 113 research area records. The complete shadow replay proposed **1,354 areas**, routed **1,338 to review** and marked **1,600 outside**. The legacy evidence joined all 4,292 publication IDs. These counts describe archived data. They do not measure accuracy or confirm the current database state. [Snapshot evidence](../../nlp/artifacts/supervised/v1/oracle-snapshot-preview/dry-run-summary.json) · [Per-publication dry run](../../nlp/artifacts/supervised/v1/oracle-snapshot-preview/dry-run.csv)

## Delivered files and operating instructions

The reproducible training and evaluation source lives in `nlp/supervised_lab/`. Runtime inference lives in `nlp/publication_classification/supervised.py`. The read-only physical schema exporter lives in `backend/scripts/export-nlp-evaluation-snapshot.cjs`. All v1 datasets, weights and result exports are under `nlp/artifacts/supervised/v1/`. Frozen stages have `head.npz` and share the pinned local encoder. Tuned stages have their own `body/model.safetensors` in `tuned/domain/` and `tuned/area/`. Each stage's `metadata.json` links the model and training evidence by version, dataset hash, manifest hash and taxonomy digest. The v1 registry holds thresholds and metadata hashes. The evaluation folder is keyed to the same run version.

Run these commands in PowerShell from the existing project.

```powershell
Set-Location 'C:\Users\Computer House\Documents\Research companion FYP\Project'
$py = '.\nlp\.venv312\Scripts\python.exe'
$env:HF_HUB_OFFLINE = '1'
$env:PYTHONUTF8 = '1'
$archive = 'backend/.classification-runs/5fb1b54a-b5ec-4bf3-be99-208fb2576816'
$artifacts = 'nlp/artifacts/supervised/v1'
```

**Collaborator setup.** Use the Python 3.12 environment and pinned installs documented in `nlp/README.md`. Exact reproduction requires the two original CSVs and the archived Oracle snapshot with the hashes above. The full snapshot and local weights are intentionally outside Git. On a new machine that does not already have the staged base encoder, the following optional command downloads only the public pinned checkpoint to its expected path. Keep the approved data and trained weights local.

```powershell
Remove-Item Env:HF_HUB_OFFLINE -ErrorAction SilentlyContinue
& $py -c "from huggingface_hub import snapshot_download; from nlp.publication_classification.pipeline import LOCAL_MODEL, MODEL, MODEL_REVISION; snapshot_download(repo_id=MODEL,revision=MODEL_REVISION,local_dir=str(LOCAL_MODEL),allow_patterns=['*.json','*.txt','model.safetensors','1_Pooling/*'])"
$env:HF_HUB_OFFLINE = '1'
```

**Load a trained model and reproduce the held-out evaluation.** This reuses the frozen v1 registry, heads, encoders, manifest and isolated topic model.

```powershell
& $py -m nlp.supervised_lab.infer --version v1 --title "Deep learning for magnetic resonance image segmentation"
& $py -m nlp.supervised_lab.evaluate --version v1 evaluate
& $py -m nlp.supervised_lab.infer --version v1 --snapshot "$archive/input.json" --semantic "$archive/classification-cs-preview.json" --output "$artifacts/oracle-snapshot-preview"
```

**Repeat training in a fresh version directory.** Use a new version name for each run. To reproduce v1, use the same two source CSVs, pinned local model, snapshot and package versions. Prepare refuses to overwrite an existing version. Re-running the train command resumes past completed stages. Evaluation reads the held-out split only after validation selection has written the registry.

```powershell
$v = 'replica1'
& $py -m nlp.supervised_lab.dataset --version $v --snapshot "$archive/input.json"
& $py -m nlp.supervised_lab.train --version $v --epochs 1 --steps 40 --batch 8 --lr 0.00002
& $py -m nlp.supervised_lab.legacy --version $v --split train
& $py -m nlp.supervised_lab.legacy --version $v --split validation
& $py -m nlp.supervised_lab.evaluate --version $v select
& $py -m nlp.supervised_lab.evaluate --version $v evaluate
```

**Expand the annotated dataset.** Put the full expanded CSV and updated coverage CSV in a separate directory. Keep every original record's ID, text, target and provenance. Add only verified examples using `HUMAN_VERIFIED` or `EXPERT_ADJUDICATED`. The previous manifest is checksum-checked, existing membership is carried forward, and conflicting groups or cross-partition bridges require adjudication. A frozen v1 test example cannot enter a later training partition. For a materially revised benchmark, keep v1 intact and disclose the revised test protocol separately.

```powershell
$v = 'v2'
node backend/scripts/export-nlp-evaluation-snapshot.cjs nlp/artifacts/supervised/current-snapshot-v2.json
& $py -m nlp.supervised_lab.dataset --version $v --annotations datasets/classification/v2/annotations.csv --coverage datasets/classification/v2/coverage.csv --previous $artifacts --snapshot nlp/artifacts/supervised/current-snapshot-v2.json
```

After preparation, run the training, legacy fit/validation, selection and evaluation commands above with `$v = 'v2'`. Inspect validation and independent human-review results before selecting that version for shadow. No model output automatically enters training. To generate a fresh database dry run, export to a **new** filename using the read-only exporter, then pass that file to `infer --snapshot`. Supply matching `--semantic` evidence when available. Without a matching legacy preview the standalone dry run applies the new-class semantic check and does not have legacy disagreement evidence.

**Start the existing website with shadow inference and writes disabled.**

```powershell
$env:CLASSIFICATION_INFERENCE_MODE = 'shadow'
$env:CLASSIFICATION_EXPERIMENT_VERSION = 'v1'
$env:ORACLE_WRITES_ENABLED = 'false'
$env:CLASSIFICATION_WRITES_ENABLED = 'false'
$env:CLASSIFICATION_AUTO_APPLY_ENABLED = 'false'
node start-product.cjs
```

The existing launcher targets `http://127.0.0.1:5173/` and `http://127.0.0.1:3000/api/v1/health/ready`. Flags are read by the Academic Service process. If the product is already running, use its usual controlled restart so the new environment is loaded. To compare the other experimental proposal modes set the same mode variable to `supervised` or `hybrid`.

**Rollback.** Set `$env:CLASSIFICATION_INFERENCE_MODE = 'legacy'` and restart the existing product. Previously saved previews remain inspectable and training weights remain versioned. To roll back only the experiment, point `CLASSIFICATION_EXPERIMENT_VERSION` at a previously verified version and restart in shadow mode. This experiment creates no database migration or assignments to reverse.

## Acceptance evidence and limitations

On 5 December, the direct Oracle connection again returned `NJS-503 / EACCES`. Separate HTTP probes to the gateway readiness endpoint and the frontend also returned `EACCES`. Current live data and website availability remain unverified from this environment.

- **Executed and verified** — two approved input checksums, all defined split hashes, publication-group isolation, real body fine-tuning, saved weights, repeated inference, domain and area ranking, and held-out evaluation.
- **Executed and verified** — Python's existing 15 NLP tests passed with the archived run supplied, including the importer marker and actual incremental BERTopic transform. Seven new acceptance tests passed, covering reload, interdisciplinary and outside titles, low confidence, novel and removed taxonomy candidates, corrupt/missing artifacts, repeatable shadow proposals and frozen partition preservation during expansion. A fresh real worker processed six archived publication IDs and wrote both legacy and experimental files.
- **Regression evidence** — frontend tests passed 42/42, with build and lint passing. The Academic Service build and backend lint passed. Across 13 backend suites, 72 tests passed and two were skipped. The backend regression suite covers snapshot validation, null-only protection, concurrency, import markers, startup deduplication and scoped write authorization. A timing-dependent fixture initially observed a completed preview while its registry update was still active. The test now waits for the public active-job status to clear before simulating another import.
- **Fresh-process replay** — a second evaluation loaded the saved weights and reproduced the complete metrics JSON byte for byte. Its SHA-256 was `e4bcac8be4300583bb4bd7c3ca485ec7c10a2cc60b7d0aa536f3d0e046cffc47`. All 28 report links, eight SVG matrices, partition checksums, per-method prediction counts and 4,292 unique dry-run IDs passed the final file checks.
- **Blocked** — the normal launcher stopped at Oracle preflight with `NJS-503 / EACCES`. The browser also returned `ERR_CONNECTION_REFUSED` for the local frontend. A live Oracle dry run, live HTTP readiness and live importer-to-website verification remain outstanding. Build, fixture and archived-snapshot checks cannot establish that the running website is currently healthy.
- **Proposed next dataset work** — have two reviewers independently label a blinded set, adjudicate disagreements, add computing/non-computing examples with similar vocabulary, and collect more examples for the 15 rare classes. Prioritize reviewing the outside false acceptance, all ambiguous proposals, and confusions among closely related computing areas. Freeze a future cohort drawn after model selection for a prospective evaluation. Avoid repeatedly selecting models against this published test set.

[Existing NLP test log](../../nlp/artifacts/supervised/v1/nlp-regression.log) · [New acceptance log](../../nlp/artifacts/supervised/v1/acceptance.log) · [Backend test log](../../nlp/artifacts/supervised/v1/backend-tests-final.log) · [Actual worker proposals](../../nlp/artifacts/supervised/v1/worker-check/experimental-proposals.json)
