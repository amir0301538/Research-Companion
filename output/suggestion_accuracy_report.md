# Accuracy review: `suggest_scholar_areas.py`

**Branch:** `feature/classification-improved-coverage`  
**Method:** Full script (title-evidence shortlist + local flan-t5-large + bag generation)  
**Production classifier / `bags_of_words.json`:** unchanged  

## Scholars tested

| Scholar | Source | Titles | Declared areas (normalized) |
|---------|--------|-------:|-----------------------------|
| Ali Daud | Scraped CSV (`scholar_id=32`) | 240 | agentic ai, machine learning |
| Saif Ullah Awan | Final Data (`6`) | 812 | artificial intelligence |
| Asrar U. H. Sheikh | Final Data (`2000022`) | 340 | wireless communications |

---

## 1. Ali Daud

**Suggested:** deep learning, artificial intelligence, natural language processing, information security

| Suggested area | Judgment | Notes |
|----------------|----------|-------|
| deep learning | **Yes** | Many titles explicitly about deep learning / neural nets / transformers |
| artificial intelligence | **Borderline** | Present in titles, but largely already covered by ML + agentic AI (broad overlap) |
| natural language processing | **Yes** | Strong BERT / sentiment / topic-model / NER / LLM-style titles |
| information security | **Yes** | Material privacy / authentication / blockchain / integrity-style titles |

**Missed obvious areas?**  
**Borderline miss:** computer vision (some image/detection work exists) and maybe generative AI. Not clearly stronger than the top four.

**Bag quality**

| Area | Relevant? | Noise |
|------|-----------|-------|
| deep learning | Mostly | Generic pads (`train`, `classif`, `feature`, `deep learning system`) |
| artificial intelligence | Mixed | Echoes other domains (`nlp`, `computer science`) from weak HF listing |
| natural language processing | Mixed–good | “lexical analysis/semantics” OK; name-fragment pads (`natural`, `language`) weak |
| information security | OK | Core terms (`attack`, `threat`, `encrypt`) good; generic `information`/`security` alone weak |

---

## 2. Saif Ullah Awan

Declared area is only **artificial intelligence**, but sampled titles are overwhelmingly agriculture / medicine / chemistry / biology (not AI).

**Suggested:** agriculture, medicine, chemistry, biology

| Suggested area | Judgment | Notes |
|----------------|----------|-------|
| agriculture | **Yes** | Crops, soil, rice, fertilizers, pests dominate |
| medicine | **Yes** | Clinical / bacteremia / diabetes-adjacent / hospital titles appear |
| chemistry | **Yes** | Materials/hexaferrites / detoxification / chemical formulations |
| biology | **Yes** | Molecular mechanisms, cell/omics, organism studies |

**Missed obvious areas?**  
**Borderline miss:** materials science (in shortlist, not top 4). Correctly did **not** double-down on AI.

**Bag quality**

| Area | Relevant? | Noise |
|------|-----------|-------|
| agriculture | Good | crop/soil/irrigation/yield solid; some HF fragments (`farml`) |
| medicine | Weak–OK | Too many template pads (`medicine algorithm/framework`) |
| chemistry | Mixed | ionic/ionization relevant-ish; many generic `chemistry *` pads |
| biology | Mixed | cell/molecular biology OK; heavy template padding |

---

## 3. Asrar U. H. Sheikh

Declared: **wireless communications** (digital communication aliases into this). Titles are mostly wireless / equalization / CDMA / Aloha / channel estimation, with a minority of clinical diabetes papers.

**Suggested:** signal processing, computer science, computer networks, medicine

| Suggested area | Judgment | Notes |
|----------------|----------|-------|
| signal processing | **Yes** | Equalization, BER, fading, diversity — core to the corpus |
| computer science | **No** | Too broad; not a distinct missing specialty supported as such |
| computer networks | **Yes** | Aloha / cellular / routing-adjacent / network protocol titles |
| medicine | **Borderline** | Real diabetes/COVID clinical titles exist, but not the scholar’s main expertise |

**Missed obvious areas?**  
No major miss beyond what wireless already covers. Power systems / embedded not clearly needed.

**Bag quality**

| Area | Relevant? | Noise |
|------|-----------|-------|
| signal processing | Weak–OK | Area name variants dominate; little DSP-specific vocabulary |
| computer science | Poor | Generic pads + “computer hardware” not justified by titles |
| computer networks | Good | routing/protocol/packet/topology useful |
| medicine | Weak | Same template-pad problem as Saif’s medicine bag |

---

## Overall suggestion precision

Judgment counts over **12** suggested areas:

| Judgment | Count |
|----------|------:|
| Yes | 9 |
| Borderline | 2 |
| No | 1 |

| Metric | Value |
|--------|------:|
| **Strict precision** (Yes / all) | **75.0%** (9/12) |
| **Precision-style** (Yes / (Yes+No)) | **90.0%** (9/10) |
| Borderline rate | 16.7% (2/12) |

### What works
- Title-evidence shortlist often recovers the right missing domains (especially Saif’s non-AI profile and Ali’s NLP/DL).
- Cap of 0–4 keeps suggestions focused.
- Review-only design avoids polluting production bags.

### Failure modes
1. **Broad areas** (`artificial intelligence`, `computer science`) get suggested when more specific areas already explain the titles.
2. **Minority topics** (`medicine` for a wireless scholar) can enter the top-4 via absolute hit counts.
3. **HF bags** still lean on deterministic pads when flan-t5-large under-lists — keywords are usable seeds, not production-ready without editing.

---

## Bag quality summary

- **Relevant enough for draft seeds:** agriculture, computer networks, information security, deep learning (partially).
- **Noisy / template-heavy:** medicine, computer science, and most `"{area} system/model/algorithm"` pads.
- **Recommendation:** keep suggestion output review-only; prefer promoting title-evidenced area names first, then hand-edit or re-run HF bags before merging into `bags_of_words.json`.

---

## Files

- `output/suggestion_accuracy_report.md` — this report  
- `output/scholar_area_suggestions.json` — latest single-scholar demo (Ali)  
- Eval raw multi-scholar dump kept local (`output/_suggestion_eval_raw.json`, gitignored)
