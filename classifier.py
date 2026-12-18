"""Rule-based bag-of-words publication research-area classifier.

Pure functions only — no file I/O inside classify().
Area aliases load once from area_aliases.json at import (override via args).
"""

from __future__ import annotations

import json
import re
from difflib import SequenceMatcher
from pathlib import Path
from typing import Any, Dict, Iterable, List, Mapping, Optional, Sequence, Set, Tuple, Union

import snowballstemmer

try:
    from rapidfuzz import fuzz as _rf_fuzz

    def _similarity(a: str, b: str) -> float:
        return float(_rf_fuzz.ratio(a, b))
except ImportError:  # pragma: no cover - fallback when rapidfuzz missing
    def _similarity(a: str, b: str) -> float:
        return 100.0 * SequenceMatcher(None, a, b).ratio()

_STEMMER = snowballstemmer.stemmer("english")
_TOKEN_RE = re.compile(r"[a-z0-9]+(?:[.\-][a-z0-9]+)*")
_AUTHOR_LIST_RE = re.compile(
    r"^(?:[A-Z][a-z]+(?:\s+[A-Z]\.?)?(?:\s+[A-Z][a-z]+)?(?:,\s*| and )){3,}",
)
_ROOT = Path(__file__).resolve().parent
_DEFAULT_FUZZY_THRESHOLD = 85.0
AliasValue = Union[str, List[str]]

# Words that alone must not justify broad areas (AI / CS).
_WEAK_BROAD_TOKENS = {
    "model",
    "system",
    "approach",
    "analysis",
    "based",
    "performance",
    "data",
    "method",
}

# Imaging evidence required for medical imaging assignments.
_IMAGING_TERMS = {
    "ct",
    "mri",
    "xray",
    "x-ray",
    "ultrasound",
    "radiograph",
    "radiology",
    "radiomic",
    "radiomics",
    "dicom",
    "tomography",
    "mammograph",
    "mammography",
    "histopatholog",
    "segmentation",
    "fundus",
    "retinal",
    "pet",
    "imaging",
    "image",
    "scan",
    "lesion",
    "tumor",
}

_COMPUTATIONAL_TERMS = {
    "deep",
    "learning",
    "neural",
    "cnn",
    "unet",
    "segmentation",
    "classif",
    "detect",
    "algorithm",
    "comput",
    "ai",
    "machine",
    "vision",
    "network",
    "model",
}


def _coerce_alias_map(raw: Mapping[str, AliasValue]) -> Dict[str, List[str]]:
    out: Dict[str, List[str]] = {}
    for key, value in raw.items():
        k = (key or "").strip().lower()
        if not k:
            continue
        if isinstance(value, list):
            targets = [str(v).strip().lower() for v in value if str(v).strip()]
        else:
            targets = [str(value).strip().lower()] if str(value).strip() else []
        if targets:
            out[k] = targets
    return out


def load_area_aliases(path: Optional[Path] = None) -> Dict[str, List[str]]:
    """Load alias → canonical area list map from JSON."""
    alias_path = path or (_ROOT / "area_aliases.json")
    payload = json.loads(alias_path.read_text(encoding="utf-8"))
    if not isinstance(payload, dict):
        raise ValueError(f"area aliases must be an object: {alias_path}")
    return _coerce_alias_map(payload)


def load_canonical_areas(
    bags_path: Optional[Path] = None,
    kept_path: Optional[Path] = None,
) -> List[str]:
    """Canonical kept areas for fuzzy matching (bags keys, else kept_areas.json)."""
    bags_file = bags_path or (_ROOT / "bags_of_words.json")
    if bags_file.exists():
        bags = json.loads(bags_file.read_text(encoding="utf-8"))
        if isinstance(bags, dict) and bags:
            return sorted(str(k).strip().lower() for k in bags.keys())
    kept_file = kept_path or (_ROOT / "kept_areas.json")
    if kept_file.exists():
        payload = json.loads(kept_file.read_text(encoding="utf-8"))
        areas = payload.get("kept_areas", payload) if isinstance(payload, dict) else payload
        return sorted(str(a).strip().lower() for a in areas)
    return []


_AREA_ALIASES: Dict[str, List[str]] = load_area_aliases()
_CANONICAL_AREAS: List[str] = load_canonical_areas()
_CANONICAL_SET: Set[str] = set(_CANONICAL_AREAS)


def _prep_area_key(raw: str) -> str:
    a = (raw or "").strip().lower()
    if not a:
        return ""
    # Strip parenthetical suffixes: "artificial intelligence (ai)" -> "artificial intelligence"
    a = re.sub(r"\s*\([^)]*\)\s*", " ", a).strip()
    a = re.sub(r"\s+", " ", a)
    a = a.strip(" .|;")
    # Normalize dotted acronyms: "a.i." -> "a.i"
    if re.fullmatch(r"[a-z](?:\.[a-z])+\.?", a):
        a = a.rstrip(".")
    return a


def _fuzzy_best_area(
    key: str,
    canonical_areas: Sequence[str],
    threshold: float,
) -> Optional[str]:
    if not key or not canonical_areas:
        return None
    best_area: Optional[str] = None
    best_score = -1.0
    for area in canonical_areas:
        score = _similarity(key, area)
        if score > best_score:
            best_score = score
            best_area = area
    if best_area is not None and best_score >= threshold:
        return best_area
    return None


def normalize_area(
    raw: str,
    *,
    aliases: Optional[Mapping[str, List[str]]] = None,
    canonical_areas: Optional[Sequence[str]] = None,
    fuzzy_threshold: Optional[float] = None,
) -> List[str]:
    """Normalize one raw research-area string into canonical area name(s).

    Resolution order:
    1. Exact key in area_aliases.json (data-driven)
    2. Exact match against canonical / kept area names
    3. Fuzzy match against canonical areas if similarity ≥ threshold (default 85)
    4. Otherwise return the cleaned raw string unchanged
    """
    a = _prep_area_key(raw)
    if not a:
        return []

    alias_map = aliases if aliases is not None else _AREA_ALIASES
    canon_list = (
        list(canonical_areas) if canonical_areas is not None else _CANONICAL_AREAS
    )
    canon_set = set(canon_list)
    threshold = (
        float(fuzzy_threshold)
        if fuzzy_threshold is not None
        else _DEFAULT_FUZZY_THRESHOLD
    )

    if a in alias_map:
        return list(alias_map[a])
    if a in canon_set:
        return [a]

    fuzzy = _fuzzy_best_area(a, canon_list, threshold)
    if fuzzy is not None:
        return [fuzzy]
    return [a]


def normalize_scholar_areas(raw_areas: str) -> List[str]:
    """Split and normalize a scholar's SCHOLAR_RESEARCH_AREAS field."""
    out: List[str] = []
    seen: Set[str] = set()
    for part in (raw_areas or "").split("|"):
        for area in normalize_area(part):
            if area not in seen:
                seen.add(area)
                out.append(area)
    return out


def filter_kept_areas(
    scholar_areas: Sequence[str],
    kept_areas: Iterable[str],
) -> List[str]:
    kept = set(kept_areas)
    return [a for a in scholar_areas if a in kept]


def tokenize(text: str) -> List[str]:
    # Split hyphenated compounds (iot-based → iot, based) but keep dotted
    # tokens such as 802.11 via the regex.
    cleaned = (text or "").lower().replace("–", " ").replace("—", " ").replace("-", " ")
    return _TOKEN_RE.findall(cleaned)


def stem_token(token: str) -> str:
    # Keep short tech tokens / acronyms as-is.
    if len(token) <= 3 or any(ch.isdigit() for ch in token) or "." in token:
        return token
    return _STEMMER.stemWord(token)


def stem_tokens(tokens: Sequence[str]) -> List[str]:
    return [stem_token(t) for t in tokens]


def prepare_keyword(keyword: str) -> Tuple[str, ...]:
    return tuple(stem_tokens(tokenize(keyword)))


def is_bad_title(title: str, min_chars: int = 15, min_alpha_words: int = 3) -> bool:
    """Detect empty, very short, or junk titles (author lists, broken text)."""
    t = (title or "").strip()
    if not t:
        return True
    if len(t) < min_chars:
        return True
    tokens = tokenize(t)
    alpha_words = [w for w in tokens if any(c.isalpha() for c in w)]
    if len(alpha_words) < min_alpha_words:
        return True
    # Mostly non-letters
    letters = sum(1 for c in t if c.isalpha())
    if letters < max(8, int(0.4 * len(t))):
        return True
    # Author-list style headings
    if _AUTHOR_LIST_RE.match(t) and len(alpha_words) <= 12:
        return True
    # Broken / truncated journal garbage with almost no content words
    if re.fullmatch(r"[\W\d\s]+", t):
        return True
    return False


def _find_phrase_matches(
    stemmed_tokens: Sequence[str],
    phrase: Tuple[str, ...],
) -> int:
    """Count non-overlapping whole-phrase matches in a stemmed token sequence."""
    if not phrase:
        return 0
    n = len(phrase)
    count = 0
    i = 0
    while i <= len(stemmed_tokens) - n:
        if tuple(stemmed_tokens[i : i + n]) == phrase:
            count += 1
            i += n
        else:
            i += 1
    return count


def _score_text_against_bag(
    stemmed_tokens: Sequence[str],
    bag_phrases: Sequence[Tuple[str, ...]],
    phrase_weight: float,
    word_weight: float,
) -> Tuple[float, List[str]]:
    score = 0.0
    matched: List[str] = []
    stem_set = set(stemmed_tokens)
    # Longer phrases first so multi-word hits consume tokens preferentially
    # for reporting; scoring still counts each keyword independently.
    for phrase in sorted(bag_phrases, key=len, reverse=True):
        hits = _find_phrase_matches(stemmed_tokens, phrase)
        if hits > 0:
            weight = phrase_weight if len(phrase) >= 2 else word_weight
            score += hits * weight
            matched.append(" ".join(phrase))
            continue
        # Non-adjacent fallback: all phrase tokens appear somewhere in the title.
        # Counts at half phrase weight (still ≥ min_score 0.5 when phrase_weight=3).
        if len(phrase) >= 2 and all(tok in stem_set for tok in phrase):
            score += 0.5 * phrase_weight
            matched.append(" ".join(phrase))
    return score, matched


def _has_strong_broad_evidence(
    matched_words: Sequence[str],
    title_stems: Sequence[str],
) -> bool:
    """Broad areas need AI/computing-specific evidence beyond weak tokens."""
    for m in matched_words:
        parts = m.split()
        if len(parts) >= 2:
            return True
        if parts and parts[0] not in _WEAK_BROAD_TOKENS:
            # Single-word match that is itself domain-specific (e.g. ontology)
            return True
    # Phrases in title that signal computing even if bag matched weakly
    joined = " ".join(title_stems)
    strong_markers = (
        "artificial intellig",
        "machine learn",
        "deep learn",
        "neural network",
        "comput",
        "algorithm",
        "ontolog",
        "intelligent",
        "reinforcement learn",
    )
    return any(s in joined for s in strong_markers)


def _medical_imaging_ok(title_stems: Sequence[str], matched_words: Sequence[str]) -> bool:
    """Require an imaging term; clinical-only text also needs a computational term."""
    stem_set = set(title_stems)
    imaging_hit = False
    for term in _IMAGING_TERMS:
        st = stem_token(term) if term.isalpha() else term
        if st in stem_set or any(st in t for t in stem_set if len(st) >= 4):
            imaging_hit = True
            break
        if any(term in m for m in matched_words):
            imaging_hit = True
            break
    if not imaging_hit:
        return False

    # If title looks clinical/medical without clear imaging+computing, still require
    # a computational cue when the imaging cue is weak (e.g. only "image").
    strong_imaging = any(
        stem_token(t) in stem_set
        for t in (
            "ct",
            "mri",
            "ultrasound",
            "radiology",
            "radiograph",
            "dicom",
            "tomography",
            "segmentation",
            "mammography",
            "histopathology",
        )
    )
    if strong_imaging:
        return True

    return any(
        any(stem_token(t) in stem_set or stem_token(t) in m for m in matched_words)
        for t in _COMPUTATIONAL_TERMS
    ) or any("segment" in m or "mri" in m or "ct" in m for m in matched_words)


def classify(
    title: str,
    venue: Optional[str],
    scholar_areas: Sequence[str],
    *,
    bags: Dict[str, Sequence[str]],
    kept_areas: Iterable[str],
    config: Dict[str, Any],
) -> Dict[str, Any]:
    """Classify a publication into one kept research area of its scholar.

    Returns dict with keys: area, score, matched_words, reason.
    """
    min_chars = int(config.get("min_title_chars", 15))
    min_alpha = int(config.get("min_title_alpha_words", 3))
    phrase_w = float(config.get("phrase_weight", 3.0))
    word_w = float(config.get("word_weight", 1.0))
    venue_factor = float(config.get("venue_weight_factor", 0.5))
    min_score = float(config.get("min_score", 3.0))
    broad_areas = set(config.get("broad_areas", []))
    specificity = dict(config.get("specificity_rank", {}))

    if is_bad_title(title, min_chars=min_chars, min_alpha_words=min_alpha):
        return {
            "area": "Unclassified",
            "score": 0.0,
            "matched_words": [],
            "reason": "BAD_TITLE",
        }

    candidate_areas = filter_kept_areas(list(scholar_areas), kept_areas)
    if not candidate_areas:
        return {
            "area": "Unclassified",
            "score": 0.0,
            "matched_words": [],
            "reason": "NO_COMMON_AREA",
        }

    title_stems = stem_tokens(tokenize(title))
    venue_stems = (
        stem_tokens(tokenize(venue or "")) if venue_factor > 0 else []
    )

    scored: List[Tuple[float, int, str, List[str]]] = []
    for area in candidate_areas:
        raw_bag = bags.get(area, [])
        phrases = [prepare_keyword(k) for k in raw_bag if k and k.strip()]
        t_score, t_matched = _score_text_against_bag(
            title_stems, phrases, phrase_w, word_w
        )
        if venue_factor > 0 and venue_stems:
            v_score, v_matched = _score_text_against_bag(
                venue_stems, phrases, phrase_w, word_w
            )
        else:
            v_score, v_matched = 0.0, []
        total = t_score + venue_factor * v_score
        matched = list(dict.fromkeys(t_matched + [f"venue:{m}" for m in v_matched]))

        if area in broad_areas and total > 0:
            if not _has_strong_broad_evidence(
                [m for m in matched if not m.startswith("venue:")],
                title_stems,
            ):
                continue

        if area == "medical imaging" and total > 0:
            if not _medical_imaging_ok(title_stems, matched):
                continue

        if total >= min_score:
            scored.append((total, int(specificity.get(area, 0)), area, matched))

    if not scored:
        return {
            "area": "Unclassified",
            "score": 0.0,
            "matched_words": [],
            "reason": "NO_MATCH",
        }

    # Highest score wins; on tie prefer more specific area.
    scored.sort(key=lambda x: (x[0], x[1]), reverse=True)
    best_score, _, best_area, best_matched = scored[0]
    return {
        "area": best_area,
        "score": round(float(best_score), 3),
        "matched_words": best_matched,
        "reason": "MATCH",
    }


def compute_kept_areas_from_rows(
    rows: Sequence[Dict[str, str]],
    min_scholars: int = 2,
    always_keep: Sequence[str] = (),
) -> Tuple[List[str], Dict[str, Set[str]], Dict[str, Set[str]]]:
    """Return (kept_area_list, area->scholar_ids, scholar_id->normalized areas)."""
    scholar_areas: Dict[str, Set[str]] = {}
    for row in rows:
        sid = str(row.get("SCHOLAR_ID", ""))
        if sid not in scholar_areas:
            scholar_areas[sid] = set(normalize_scholar_areas(row.get("SCHOLAR_RESEARCH_AREAS", "")))

    area_scholars: Dict[str, Set[str]] = {}
    for sid, areas in scholar_areas.items():
        for a in areas:
            area_scholars.setdefault(a, set()).add(sid)

    kept = sorted(
        [a for a, ss in area_scholars.items() if len(ss) >= min_scholars or a in set(always_keep)],
        key=lambda a: (-len(area_scholars[a]), a),
    )
    return kept, area_scholars, scholar_areas
