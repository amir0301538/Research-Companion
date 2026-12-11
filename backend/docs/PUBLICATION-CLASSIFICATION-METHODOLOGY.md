# Publication classification methodology

Research Companion proposes exactly one existing Oracle research area for each publication with usable text. Publication IDs and canonical area IDs are carried as decimal strings so JavaScript does not lose Oracle identifier precision. The preview covers the full corpus, including currently classified records. Applying it fills pending assignments only.

## Input and embedding

The Academic Service counts and reads `PUBLICATIONS` and `RESEARCH_AREAS` in one read-only Oracle transaction. It drains both cursors and checks counts, unique IDs, and hashes before invoking the worker. Additional text is read only from verified optional columns. The encoder applies its configured token limit. The worker accepts versioned `LIVE_ORACLE` snapshots.

Area representations concatenate the canonical name, optional stored category, and approved stored description. Publication and area documents receive light Unicode, HTML and whitespace cleanup. Citations, year, venue, authorship, and institutional prestige are excluded from semantic input.

The initial CPU baseline is `sentence-transformers/all-MiniLM-L6-v2`. `SentenceTransformer.encode` batches 32 records by default and returns normalized vectors. All inference uses the local cache. The explicit setup command can fetch the pretrained model from its official distribution. A preview never requests a download.

## Topic discovery and scoring

BERTopic calls `fit_transform` with those publication embeddings. UMAP uses cosine distance, up to 15 neighbors, up to five dimensions, minimum distance zero, and seed 42. Neighborhood and dimension caps shrink for small corpora. HDBSCAN clusters in the reduced space with Euclidean distance. Its minimum cluster size is `min(20, max(2, floor(sqrt(n)) // 2))`; minimum samples are `min(5, max(1, cluster_size // 2))`. A run needs at least five usable documents and at least one actual discovered topic. A corpus producing only outliers fails preview rather than presenting a successful topic-aware run.

BERTopic c-TF-IDF terms are used to describe topics to administrators. The semantic representation of each topic is the normalized centroid of its member publications in the original transformer embedding space. The preview records representative publications nearest the centroid and the three strongest canonical areas for each topic.

For a publication embedding `d`, an area embedding `a`, and a normalized topic centroid `t`, the default scoring rule is:

```text
document_similarity = d · a
topic_similarity    = t · a
final_similarity    = 0.80 × document_similarity + 0.20 × topic_similarity
```

An outlier uses `final_similarity = document_similarity`. The coefficients are provisional engineering settings. All canonical areas are scored. The winner is the highest final similarity, with ties settled by higher document similarity and then lower numeric area ID. A final score below 0.30 or a best-versus-runner-up margin below 0.05 flags review. The thresholds are configurable CLI parameters. Similarity is an uncalibrated score. Unusable text produces an exception row without an area.

```text
read corpus and taxonomy
embed the valid texts and canonical area descriptions
fit BERTopic on the corpus embeddings
for each valid publication:
    score all canonical areas with document cosine
    combine document and topic cosine if a topic centroid exists
    select the deterministic winner and record the runner-up
    flag weak or close results for review
export review artifacts without changing Oracle
```

## Preview and database application

The preview emits JSON and CSV with per-publication scores and weak-match indicators. Topic evidence, distribution, and runtime are recorded separately. The human-review CSV leaves human labels blank and samples by predicted area and method, favoring review cases.

The admin endpoints require a verified administrator. The Python subprocess receives a local input file and an allowlisted execution environment without Oracle or JWT credentials. The model loads only during a preview worker run. The Academic Service stores private run files and hashes the corpus snapshot and result. Applying requires the existing Oracle transaction gate, `CLASSIFICATION_WRITES_ENABLED=true`, an administrator confirmation and `CLASSIFICATION_APPROVED_PREVIEW_SHA256` matching the exact reviewed result. Never enable the academic write setting before approval of the live preview.

On apply, the repository acquires locks on both tables, rechecks the complete corpus and taxonomy digests, and writes a before-image export of all current publication mappings and the exact proposed changes. The parameterized update targets `PUBLICATIONS.RESEARCH_AREA_ID` on unclassified publications only. The service verifies every batch's affected row counts and rolls back on pre-commit failure. If apply is interrupted, reconcile the backup and live values before retrying. A separately approved rollback restores backed-up values with compare-and-set updates where the current area still matches the approved run, after checking for intervening edits.

## Evaluation and limits

Independent reviewers should annotate the human-review CSV using the canonical area IDs. `nlp.publication_classification.evaluation` compares the document baseline and topic-aware predictions on the same reviewed records and returns top-1 accuracy, precision, recall, F1, per-class results and confusion matrices. Operational coverage is valid assigned records divided by valid records. Evaluation accuracy requires human labels. No human-reviewed metrics exist for this implementation run.

Full refits can include newly imported publications, and existing assignments are still preserved when applying. This version does not persist or load a BERTopic model for incremental `transform`. Direct live schema verification, real model execution, and final end-to-end evaluation require runtime and network access.

## References

- [BERTopic API](https://maartengr.github.io/BERTopic/api/bertopic.html)
- [Sentence Transformer API](https://sbert.net/docs/package_reference/sentence_transformer/model.html)
- [all-MiniLM-L6-v2 model card](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2)
