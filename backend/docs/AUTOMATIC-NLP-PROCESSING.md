# Automatic NLP processing

Run `node .\start-product.cjs` from the Windows Project directory. It checks Node dependencies and Oracle, builds stale services, and starts the gateway, four downstream services, and Vite on their existing ports. First-time Python and model setup remains in the NLP README.

The Academic Service checks pending publications in the background after startup. The active Windows importer and V4 entry point emit an atomic marker after publication inserts commit. A ten-second marker poll starts a scan. A one-minute Oracle scan recovers missed notifications and imports from other paths. The Oracle snapshot determines the actual publication IDs.

The private registry tracks ID, content digest, policy/model/taxonomy version, outcome, review reason and time. Saved Oracle rows and unchanged non-computing or reviewed-uncertain rows are skipped. Supported proposals in preview mode remain unprocessed for persistence and are tracked as ready proposals. Manual and automatic jobs share one active slot. Interrupted work stays eligible, and failed incremental batches retry with backoff and an automatic limit of three. Administrators can pause polling or explicitly retry failures.

Incremental runs process up to 256 pending records and use a compatible BERTopic safetensors artifact. Transform compares documents to existing topics. The worker imposes a further 0.45 topic similarity threshold and falls back to document-only area scores when topic evidence is weak. Taxonomy or policy drift requires a new full preview. Administrator full previews also support intentional refits after corpus growth or topic drift.

## Scoped writes

Background classification starts in preview mode. An automatic write needs the Oracle write gate, an explicit automatic-apply flag, and the approved fingerprint of the exact policy and taxonomy. The initial full preview needs a separate exact preview approval, even after incremental writes are authorized.

Apply rechecks the corpus and taxonomy under Oracle locks, saves a before-image, updates only empty publication area fields with bind parameters, and verifies row counts. A failure before commit rolls back. If interrupted around commit, compare the before-image and current mappings before retrying. A separately authorized rollback should restore only values that still match the approved applied area. Import completion is independent of worker success.
