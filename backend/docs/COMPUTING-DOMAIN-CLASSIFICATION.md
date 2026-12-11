# Computing domain classification

The worker reads a read-only Oracle snapshot and uses the pinned MiniLM model locally on CPU. Oracle supplied only publication titles for this run. The computing policy audits Oracle IDs, names and categories. It records 77 provisional candidates, 13 aliases, 3 excluded areas and 20 unresolved areas. Alias targets are explicit. All areas remain in the ordinary catalogue.

The worker embeds the publication and computing and non-computing research descriptions. The method descriptions distinguish computational contributions from the application domain. Each canonical research area has two views. The first embeds the name, verified category and audited aliases together. The second embeds a focused technical scope. A weighted cosine gives one score for the Oracle ID.

Area evidence can support the computing score after a 0.035 discount. Computing requires a similarity of at least 0.31 and a 0.045 lead. Non-computing requires at least 0.29 and a 0.045 lead. Remaining cases are uncertain. Live corpus comparisons also evaluated two lower-floor contrast variants. Those variants recovered some computing cases and admitted a title describing a clinical optic-neuritis study. The production policy retains the original domain floors. All thresholds remain provisional.

BERTopic fits UMAP and HDBSCAN only on in-domain documents. The area score combines 80% document cosine and 20% topic centroid cosine. HDBSCAN outliers use document cosine. An assignment still requires a final score of at least 0.43 and document cosine of at least 0.40. The usual area margin is 0.055. A clustered document can qualify at a 0.035 margin when document and fused rankings agree, the winner's document cosine reaches 0.43 and its document-only lead reaches 0.042. A topic-driven winner lagging the document-only top candidate by more than 0.035 is held for review. Clinical, agricultural and other interdisciplinary work can qualify when the title supports a computing contribution.

The quality audit writes a separate blind review CSV stratified across outcome transitions. Reviewers receive titles and random review IDs with blank labels. A separate private key maps review IDs to Oracle publication IDs. Reviewers can score domain separately from area agreement on human-confirmed computing titles. Operational coverage and similarity do not measure classification accuracy.

The prior V1 results remain in their historical run. The apply route requires a current computing policy, supported in-domain rows, and the independently approved preview digest.

## Live Oracle comparison for computing-v3.1

Both the V2.1 baseline and the V3.1 preview processed the same 4,292 publications with the same 113-area Oracle taxonomy. The V3.1 preview proposed 606 assignments across 56 Oracle area IDs. Of the 406 earlier proposals, 315 kept the same area, four changed areas and 87 moved to review. Another 287 publications gained a supported proposal. All 364 earlier exclusions remained without a proposed assignment.

The final run directory is `.classification-runs/5fb1b54a-b5ec-4bf3-be99-208fb2576816` under `backend`. Its `quality-outcome-comparison.csv` records both decisions and their scores for each publication. `domain-configuration-comparison.json` records the threshold alternatives, and `blind-human-review.csv` contains 114 unlabeled titles. Prior runs retain their own artifacts.

Approval for the full preview and approval for future automatic writes use separate digests. Automatic persistence is limited to supported in-domain results from incremental runs under the approved policy and taxonomy. It verifies the live snapshot, backs up previous mappings and updates only blank `PUBLICATIONS.RESEARCH_AREA_ID` values in a transaction. Review and exclusion outcomes are stored in the processing registry.
