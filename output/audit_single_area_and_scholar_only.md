# Audit: Single Area Assignment + Scholar-Only Matching

**Branch:** `feature/classification-improved-coverage`  
**Dataset:** `output/classified_improved.csv` (7,187 rows)  
**Date:** 2026-04-16  
**Verdict:** Both rules hold. No violations found. Classification logic was not changed.

---

## 1. Only one research area per publication

### Answer: **YES**

Every row gets exactly one value in `PUBLICATION_RESEARCH_AREA`: either a single kept area or `Unclassified`.

| Check | Result |
|-------|--------|
| Total rows | 7,187 |
| Empty `PUBLICATION_RESEARCH_AREA` | **0** |
| Values containing `\|` (multi-label) | **0** |
| Distinct area labels | 36 (35 kept areas + `Unclassified`) |
| Classified (single area) | 5,116 |
| Unclassified | 2,071 |

### Code path (highest score → single return)

`run.py` passes only that row’s scholar areas into `classify`, then writes **one** `result["area"]`:

```34:49:run.py
def classify_row(
    row: Dict[str, str],
    *,
    bags: Dict[str, List[str]],
    kept_areas: List[str],
    config: Dict[str, Any],
) -> Dict[str, Any]:
    areas = normalize_scholar_areas(row.get("SCHOLAR_RESEARCH_AREAS", ""))
    return classify(
        row.get("PUBLICATION_TITLE", ""),
        row.get("PUBLICATION_VENUE", ""),
        areas,
        bags=bags,
        kept_areas=kept_areas,
        config=config,
    )
```

```104:106:run.py
            result = classify_row(row, bags=bags, kept_areas=kept_areas, config=config)
            out = dict(row)
            out["PUBLICATION_RESEARCH_AREA"] = result["area"]
```

In `classifier.py`, candidates are scored, sorted by `(score, specificity)`, and **only `scored[0]`** is returned:

```463:471:classifier.py
    # Highest score wins; on tie prefer more specific area.
    scored.sort(key=lambda x: (x[0], x[1]), reverse=True)
    best_score, _, best_area, best_matched = scored[0]
    return {
        "area": best_area,
        "score": round(float(best_score), 3),
        "matched_words": best_matched,
        "reason": "MATCH",
    }
```

If nothing meets `min_score` (or title/candidates fail earlier), the function returns a single `"Unclassified"` with reason `BAD_TITLE`, `NO_COMMON_AREA`, or `NO_MATCH` — never multiple labels.

### Violations

**None.**

---

## 2. Matching only against that scholar’s research areas

### Answer: **YES**

The title is scored only against areas that appear in the publishing scholar’s `SCHOLAR_RESEARCH_AREAS` (intersected with kept bags). Other scholars’ areas and the full kept catalog are never used as candidates for that row.

### Code path (`filter_kept_areas` → `candidate_areas`)

```213:218:classifier.py
def filter_kept_areas(
    scholar_areas: Sequence[str],
    kept_areas: Iterable[str],
) -> List[str]:
    kept = set(kept_areas)
    return [a for a in scholar_areas if a in kept]
```

```411:418:classifier.py
    candidate_areas = filter_kept_areas(list(scholar_areas), kept_areas)
    if not candidate_areas:
        return {
            "area": "Unclassified",
            "score": 0.0,
            "matched_words": [],
            "reason": "NO_COMMON_AREA",
        }
```

The scoring loop iterates **only** `candidate_areas`:

```425:426:classifier.py
    scored: List[Tuple[float, int, str, List[str]]] = []
    for area in candidate_areas:
```

`classify_row` never loads a global scholar-area index; it only normalizes the current row’s `SCHOLAR_RESEARCH_AREAS`.

### Dataset proof

| Check | Result |
|-------|--------|
| Kept areas in `bags_of_words.json` | **35** |
| Candidate-set size per row (min / avg / max) | **1 / 7.86 / 8** |
| Rows where `#candidates < 35` (i.e. not using full catalog) | **7,187 / 7,187** |
| Assigned area ∈ that scholar’s list (or Unclassified) | **7,187 / 7,187** |
| Assigned area outside scholar’s list | **0** |

So every publication is compared to at most 8 of that scholar’s areas, never the full 35-area bag set or another scholar’s profile.

### Concrete examples (10 MATCH rows)

For each example: assigned area ∈ scholar’s list; `#candidates` ≪ 35; sample areas that exist in bags but were **excluded** because they are not on this scholar’s list.

#### 1. Bilal Jan

| Field | Value |
|-------|--------|
| Scholar areas | computer science \| artificial intelligence \| deep learning \| internet of things \| network security \| computer networks \| machine learning \| information security |
| Title | Deep learning in big data analytics: a comparative study |
| Assigned | **deep learning** |
| Candidates scored (8) | computer science, artificial intelligence, deep learning, internet of things, network security, computer networks, machine learning, information security |
| Excluded (examples) | computer vision, natural language processing, cybersecurity, cryptography, digital forensics |
| Proof | Assigned ∈ scholar list; 27/35 kept areas never scored |

#### 2. Muhammad Muneeb Ullah

| Field | Value |
|-------|--------|
| Scholar areas | machine learning \| computer vision \| data science \| computer networks \| robotics |
| Title | Evaluation of local spatio-temporal features for action recognition |
| Assigned | **computer vision** |
| Candidates scored (5) | machine learning, computer vision, data science, computer networks, robotics |
| Excluded (examples) | artificial intelligence, deep learning, natural language processing, internet of things, cybersecurity |
| Proof | Assigned ∈ scholar list; 30/35 kept areas never scored |

#### 3. Zia Ul-Qayyum

| Field | Value |
|-------|--------|
| Scholar areas | machine learning \| artificial intelligence \| computer vision \| internet of things \| cloud computing \| education \| computer networks \| information security |
| Title | Multi-access edge computing: open issues, challenges and future perspectives |
| Assigned | **internet of things** |
| Candidates scored (8) | (same as scholar kept intersection above) |
| Excluded (examples) | deep learning, natural language processing, cybersecurity, network security, cryptography |
| Proof | Assigned ∈ scholar list; network security exists in bags but is **not** this scholar’s area, so it was not a candidate |

#### 4. Ahmad Din

| Field | Value |
|-------|--------|
| Scholar areas | artificial intelligence \| agentic ai \| generative ai \| machine learning \| robotics \| computer science \| computer vision \| deep learning |
| Title | A deep reinforcement learning-based multi-agent area coverage control for smart agriculture |
| Assigned | **artificial intelligence** |
| Candidates scored (8) | (scholar intersection) |
| Excluded (examples) | natural language processing, internet of things, cybersecurity, network security, information security |
| Proof | Assigned ∈ scholar list; other scholars’ NLP/security areas not considered |

#### 5. MUHAMMAD SUFYAN KHAN

| Field | Value |
|-------|--------|
| Scholar areas | deep learning \| medical imaging \| computer vision \| medicine \| biology \| agriculture \| management sciences \| robotics |
| Title | Global, regional, and national incidence, prevalence, and years lived with disability for 328 diseases and injuries for 195 countries, 1990–2016: a systematic analysis for the … |
| Assigned | **medicine** |
| Candidates scored (8) | (scholar intersection) |
| Excluded (examples) | artificial intelligence, machine learning, natural language processing, internet of things, cybersecurity |
| Proof | Assigned ∈ scholar list; AI/ML bags of other scholars never scored for this row |

#### 6. Saif Ullah Awan

| Field | Value |
|-------|--------|
| Scholar areas | artificial intelligence \| agriculture \| medicine \| chemistry \| biology \| management sciences \| education \| machine learning |
| Title | Efficacy of pentamidine-loaded chitosan nanoparticles as a novel drug delivery system for Leishmania tropica. |
| Assigned | **chemistry** |
| Candidates scored (8) | (scholar intersection) |
| Excluded (examples) | deep learning, computer vision, natural language processing, internet of things, cybersecurity |
| Proof | Assigned ∈ scholar list; CS-heavy areas of other scholars excluded |

#### 7. Ali Daud

| Field | Value |
|-------|--------|
| Scholar areas | machine learning \| agentic ai \| artificial intelligence \| natural language processing \| deep learning \| computer vision \| information security \| computer networks |
| Title | BERT applications in natural language processing: a review |
| Assigned | **natural language processing** |
| Candidates scored (8) | (scholar intersection) |
| Excluded (examples) | internet of things, cybersecurity, network security, cryptography, digital forensics |
| Proof | Assigned ∈ scholar list; NLP is on *this* scholar’s list and was a candidate |

#### 8. Noman Naseer

| Field | Value |
|-------|--------|
| Scholar areas | machine learning \| artificial intelligence \| robotics \| brain-computer interfacing \| computer science \| computer vision \| chemistry \| deep learning |
| Title | fNIRS-based brain-computer interfaces: a review |
| Assigned | **brain-computer interfacing** |
| Candidates scored (8) | (scholar intersection) |
| Excluded (examples) | natural language processing, internet of things, cybersecurity, network security, information security |
| Proof | Assigned ∈ scholar list; BCI is rare in the catalog and only scored because it is on this scholar’s profile |

#### 9. Anum Naseem

| Field | Value |
|-------|--------|
| Scholar areas | deep learning \| machine learning \| artificial intelligence \| internet of things \| computer networks |
| Title | Novel Internet of Things based approach toward diabetes prediction using deep learning models |
| Assigned | **machine learning** |
| Candidates scored (5) | deep learning, machine learning, artificial intelligence, internet of things, computer networks |
| Excluded (examples) | computer vision, natural language processing, cybersecurity, network security, information security |
| Proof | Highest score among *her* five candidates only; CV/NLP/security of others never entered the loop |

#### 10. Dr. Muhammad Shahid Khan

| Field | Value |
|-------|--------|
| Scholar areas | artificial intelligence \| computer vision \| machine learning \| computer networks \| deep learning \| image processing |
| Title | Detection of violence incitation expressions in Urdu tweets using convolutional neural network |
| Assigned | **deep learning** |
| Candidates scored (6) | (scholar intersection) |
| Excluded (examples) | natural language processing, internet of things, cybersecurity, network security, information security |
| Proof | Assigned ∈ scholar list; even though the title is NLP-flavored, **NLP was not a candidate** because it is not on this scholar’s area list |

### Unclassified still respects scholar-only candidates

Example (Bilal Jan, reason `NO_MATCH`): title *Internet of energy: Opportunities, applications, architectures and challenges in smart industries* → `Unclassified`. Scoring still used only his 8 candidate areas; failure to meet `min_score` does not fall back to another scholar’s areas.

### Violations

**None.**

---

## 3. Summary

| Rule | Holds? | Evidence |
|------|--------|----------|
| Exactly one area (or Unclassified) per publication | **YES** | `best_area = scored[0]`; CSV: 0 multi-labels, 0 empty |
| Match only against that scholar’s areas | **YES** | `candidate_areas = filter_kept_areas(scholar_areas, …)`; CSV: 0 out-of-list assignments; every row has candidates ≪ full kept set |

**Fixes applied:** none (no bugs found).  
**Logic changes:** none.
