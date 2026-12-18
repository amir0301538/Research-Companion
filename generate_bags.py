"""Auto-generate bag-of-words keywords for research areas from Final Data CSVs.

Keeps every existing entry in bags_of_words.json unchanged.
For areas that do not yet have a bag, builds ~25–30 keywords from:
  1) area name + simple synonym / variation rules
  2) frequent meaningful tokens / bigrams in titles of scholars who list that area
  3) light expansion templates (no external LLM)

Default output is generated_bags.json so the production bags_of_words.json
is not overwritten unless you pass --write-existing.

Usage
-----
# On project start / when new areas appear (CSV mode — no DB required yet):
python generate_bags.py --final-dir "D:\\nlp\\Final Data"

# Also exercise 1–2 dummy new areas:
python generate_bags.py --final-dir "D:\\nlp\\Final Data" \\
  --extra-areas "quantum computing|human computer interaction"

# Optionally replace bags_of_words.json (review generated_bags.json first):
python generate_bags.py --final-dir "D:\\nlp\\Final Data" --write-existing
"""

from __future__ import annotations

import argparse
import csv
import json
import re
from collections import Counter, defaultdict
from pathlib import Path
from typing import Dict, Iterable, List, Optional, Sequence, Set, Tuple

from classifier import normalize_area, normalize_scholar_areas
from prepare_new_data import load_final_tables, normalize_name_list

ROOT = Path(__file__).resolve().parent
DEFAULT_BAGS = ROOT / "bags_of_words.json"
DEFAULT_OUT = ROOT / "generated_bags.json"
DEFAULT_REPORT = ROOT / "output" / "generate_bags_report.md"
DEFAULT_FINAL = Path(r"D:\nlp\Final Data")

_TOKEN_RE = re.compile(r"[a-z0-9]+(?:[.\-][a-z0-9]+)*")

STOPWORDS = {
    "a",
    "an",
    "the",
    "and",
    "or",
    "of",
    "in",
    "on",
    "for",
    "to",
    "with",
    "from",
    "by",
    "at",
    "as",
    "is",
    "are",
    "was",
    "were",
    "be",
    "been",
    "being",
    "this",
    "that",
    "these",
    "those",
    "into",
    "via",
    "using",
    "based",
    "using",
    "study",
    "studies",
    "analysis",
    "approach",
    "approaches",
    "method",
    "methods",
    "model",
    "models",
    "system",
    "systems",
    "new",
    "novel",
    "effective",
    "efficient",
    "improved",
    "review",
    "survey",
    "case",
    "paper",
    "application",
    "applications",
    "performance",
    "result",
    "results",
    "data",
    "based",
    "towards",
    "toward",
    "over",
    "under",
    "between",
    "among",
    "through",
    "within",
    "without",
    "its",
    "their",
    "our",
    "we",
    "an",
}

# Light synonym / variation seeds keyed by substring match on the area name.
_AREA_SEED_RULES: List[Tuple[str, List[str]]] = [
    ("quantum", ["quantum", "qubit", "quantum comput", "quantum algorithm", "entangle"]),
    ("human computer", ["hci", "human computer", "user interface", "usability", "interaction design"]),
    ("hci", ["hci", "human computer", "user interface", "usability"]),
    ("blockchain", ["blockchain", "distributed ledger", "smart contract", "consensus"]),
    ("recommender", ["recommender", "recommendation", "collaborative filter", "rating predict"]),
    ("bioinformat", ["bioinformatics", "genome", "sequence align", "proteomics"]),
    ("nlp", ["natural language", "text mining", "language model", "tokenization"]),
    ("vision", ["image", "visual", "object detect", "segmentation", "recognition"]),
    ("security", ["security", "attack", "threat", "encrypt", "authent"]),
    ("network", ["network", "routing", "protocol", "packet", "topology"]),
    ("learning", ["learning", "train", "classif", "predict", "feature"]),
    ("robot", ["robot", "manipulator", "actuator", "autonomous", "navigation"]),
    ("cloud", ["cloud", "virtualization", "container", "orchestration", "saas"]),
    ("iot", ["iot", "sensor", "actuator", "smart device", "mqtt"]),
    ("medical", ["clinic", "patient", "diagnos", "therap", "hospital"]),
    ("agricultur", ["crop", "soil", "farm", "irrigation", "yield"]),
]

_EXPANSION_SUFFIXES = (
    "based",
    "system",
    "model",
    "algorithm",
    "framework",
    "technique",
    "detection",
    "classification",
    "prediction",
    "analysis",
    "optimization",
)


def load_json(path: Path) -> dict:
    return json.loads(path.read_text(encoding="utf-8"))


def write_json(path: Path, payload: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def tokenize_title(text: str) -> List[str]:
    return _TOKEN_RE.findall((text or "").lower().replace("-", " "))


def is_useful_token(tok: str) -> bool:
    if not tok or tok in STOPWORDS:
        return False
    if tok.isdigit():
        return False
    if len(tok) <= 2 and tok not in {"ai", "ml", "iot", "cv", "nlp", "hci"}:
        return False
    return True


def area_name_keywords(area: str) -> List[str]:
    """Keywords derived from the area name itself."""
    a = (area or "").strip().lower()
    if not a:
        return []
    out: List[str] = [a]
    # Drop punctuation variants
    compact = re.sub(r"[^a-z0-9\s]", " ", a)
    compact = re.sub(r"\s+", " ", compact).strip()
    if compact and compact not in out:
        out.append(compact)
    parts = [p for p in compact.split() if is_useful_token(p)]
    out.extend(parts)
    # Bigrams from name
    for i in range(len(parts) - 1):
        out.append(f"{parts[i]} {parts[i + 1]}")
    # Hyphen / slash variants
    if " " in compact:
        out.append(compact.replace(" ", "-"))
        out.append(compact.replace(" ", ""))
    return _dedupe(out)


def seed_rule_keywords(area: str) -> List[str]:
    a = area.lower()
    out: List[str] = []
    for needle, seeds in _AREA_SEED_RULES:
        if needle in a:
            out.extend(seeds)
    return _dedupe(out)


def expansion_keywords(area: str, seeds: Sequence[str]) -> List[str]:
    """Simple template expansions — no LLM."""
    out: List[str] = []
    head = area.lower().strip()
    heads = [head] + [s for s in seeds if " " not in s][:4]
    for h in heads:
        token = h.split()[0] if h else ""
        if not token or not is_useful_token(token):
            continue
        for suf in _EXPANSION_SUFFIXES:
            out.append(f"{token} {suf}")
        out.append(f"{token} based")
    return _dedupe(out)


def mine_title_keywords(
    titles: Sequence[str],
    *,
    max_unigrams: int = 18,
    max_bigrams: int = 12,
) -> List[str]:
    uni: Counter[str] = Counter()
    bi: Counter[str] = Counter()
    for title in titles:
        toks = [t for t in tokenize_title(title) if is_useful_token(t)]
        uni.update(toks)
        for i in range(len(toks) - 1):
            bi[f"{toks[i]} {toks[i + 1]}"] += 1
    # Prefer tokens that appear at least twice when enough titles exist
    min_uni = 2 if len(titles) >= 8 else 1
    min_bi = 2 if len(titles) >= 8 else 1
    uni_kw = [w for w, c in uni.most_common(80) if c >= min_uni][:max_unigrams]
    bi_kw = [w for w, c in bi.most_common(60) if c >= min_bi][:max_bigrams]
    # Interleave bigrams first (more specific), then unigrams
    return _dedupe(bi_kw + uni_kw)


def _dedupe(items: Iterable[str]) -> List[str]:
    out: List[str] = []
    seen: Set[str] = set()
    for raw in items:
        k = re.sub(r"\s+", " ", (raw or "").strip().lower())
        if not k or k in seen:
            continue
        seen.add(k)
        out.append(k)
    return out


def generate_bag_for_area(
    area: str,
    titles: Sequence[str],
    *,
    target_size: int = 28,
    min_size: int = 25,
    max_size: int = 30,
) -> List[str]:
    """Build a keyword bag for one new research area."""
    target = max(min_size, min(max_size, target_size))
    bag: List[str] = []
    bag.extend(area_name_keywords(area))
    bag.extend(seed_rule_keywords(area))
    bag.extend(mine_title_keywords(titles))
    bag.extend(expansion_keywords(area, bag))
    bag = _dedupe(bag)

    # If still short, add more generic expansions from area tokens
    if len(bag) < min_size:
        parts = [p for p in area.lower().split() if is_useful_token(p)]
        extras = []
        for p in parts:
            extras.extend(
                [
                    f"{p} research",
                    f"{p} application",
                    f"{p} method",
                    f"{p} technique",
                    f"{p} network",
                    f"{p} data",
                    f"{p} learning",
                    f"{p} computing",
                ]
            )
        bag = _dedupe(bag + extras)

    # Pad with area name repeats of useful fragments if still short
    if len(bag) < min_size:
        pad = [area.lower()]
        for p in area.lower().split():
            if is_useful_token(p):
                pad.append(p)
        while len(bag) < min_size and pad:
            bag = _dedupe(bag + pad)

    return bag[:max_size] if len(bag) > max_size else bag


def collect_area_titles_from_final(
    final_dir: Path,
) -> Tuple[List[str], Dict[str, List[str]]]:
    """Return (normalized area list, area -> titles) from Final Data CSVs."""
    tables = load_final_tables(final_dir)
    areas_raw = list(tables["areas"].values())
    normalized_areas = normalize_name_list(areas_raw)

    # scholar -> normalized areas
    scholar_areas: Dict[str, List[str]] = {}
    for sid, raw_list in tables["sra_raw"].items():
        scholar_areas[sid] = normalize_name_list(raw_list)

    # Invert: area -> scholar ids
    area_scholars: Dict[str, Set[str]] = defaultdict(set)
    for sid, areas in scholar_areas.items():
        for a in areas:
            area_scholars[a].add(sid)

    # Titles per scholar
    scholar_titles: Dict[str, List[str]] = defaultdict(list)
    pubs = tables["pubs"]
    for link in tables["links"]:
        pub = pubs.get(link["publication_id"])
        if pub and pub.get("title"):
            scholar_titles[link["scholar_id"]].append(pub["title"])

    area_titles: Dict[str, List[str]] = {}
    for area, sids in area_scholars.items():
        titles: List[str] = []
        for sid in sids:
            titles.extend(scholar_titles.get(sid, []))
        area_titles[area] = titles

    # Ensure every normalized area key exists
    for a in normalized_areas:
        area_titles.setdefault(a, [])

    return normalized_areas, area_titles


def collect_area_titles_from_flat_csv(
    csv_path: Path,
) -> Tuple[List[str], Dict[str, List[str]]]:
    """Fallback: derive areas/titles from prepared flat CSV."""
    area_titles: Dict[str, List[str]] = defaultdict(list)
    areas_seen: Set[str] = set()
    with csv_path.open(encoding="utf-8-sig", newline="") as f:
        for row in csv.DictReader(f):
            norms = normalize_scholar_areas(row.get("SCHOLAR_RESEARCH_AREAS", ""))
            title = (row.get("PUBLICATION_TITLE") or "").strip()
            for a in norms:
                areas_seen.add(a)
                if title:
                    area_titles[a].append(title)
    return sorted(areas_seen), dict(area_titles)


def build_bags(
    existing: Dict[str, List[str]],
    areas: Sequence[str],
    area_titles: Dict[str, List[str]],
    *,
    target_size: int = 28,
    extra_areas: Optional[Sequence[str]] = None,
) -> Tuple[Dict[str, List[str]], List[str], List[str]]:
    """Merge existing bags with newly generated ones.

    Returns (bags, kept_areas, generated_areas).
    """
    bags: Dict[str, List[str]] = {
        k: list(v) for k, v in existing.items()
    }  # deep-ish copy of lists
    kept = sorted(bags.keys())
    generated: List[str] = []

    wanted = list(areas)
    if extra_areas:
        for raw in extra_areas:
            for a in normalize_area(raw):
                if a and a not in wanted:
                    wanted.append(a)
                area_titles.setdefault(a, [])

    for area in wanted:
        if area in bags:
            continue
        bag = generate_bag_for_area(
            area,
            area_titles.get(area, []),
            target_size=target_size,
        )
        bags[area] = bag
        generated.append(area)

    return bags, kept, sorted(generated)


def write_report(
    path: Path,
    *,
    existing_count: int,
    kept: Sequence[str],
    generated: Sequence[str],
    bags: Dict[str, List[str]],
    output: Path,
) -> None:
    lines = [
        "# Bag generation report",
        "",
        f"**Output:** `{output.as_posix()}`",
        "",
        "## Summary",
        "",
        f"- Existing bags kept unchanged: **{existing_count}**",
        f"- New bags generated: **{len(generated)}**",
        f"- Total areas in output: **{len(bags)}**",
        "",
        "## Kept (unchanged)",
        "",
    ]
    for a in kept:
        lines.append(f"- `{a}` ({len(bags[a])} keywords)")
    lines += ["", "## Newly generated", ""]
    if not generated:
        lines.append("_None — all requested areas already had bags._")
    else:
        for a in generated:
            sample = ", ".join(bags[a][:8])
            lines.append(f"- `{a}` ({len(bags[a])} keywords): {sample} …")
    lines += [
        "",
        "## How to run",
        "",
        "```bash",
        '# After pulling Final Data / when new research areas appear:',
        'python generate_bags.py --final-dir "D:\\nlp\\Final Data"',
        "",
        "# Review generated_bags.json, then optionally promote:",
        "python generate_bags.py --final-dir \"D:\\nlp\\Final Data\" --write-existing",
        "```",
        "",
        "Production classifier continues to load `bags_of_words.json` unless",
        "you pass `--bags generated_bags.json` to `run.py`.",
        "",
    ]
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text("\n".join(lines), encoding="utf-8")


def parse_extra_areas(raw: Optional[str]) -> List[str]:
    if not raw:
        return []
    parts = re.split(r"[|,\n]+", raw)
    return [p.strip() for p in parts if p.strip()]


def main(argv: Optional[Sequence[str]] = None) -> int:
    parser = argparse.ArgumentParser(
        description="Auto-generate keyword bags for research areas (CSV mode)."
    )
    parser.add_argument(
        "--final-dir",
        type=Path,
        default=DEFAULT_FINAL,
        help="Final Data directory with research_areas.csv, publications.csv, …",
    )
    parser.add_argument(
        "--flat-csv",
        type=Path,
        default=None,
        help="Optional prepared flat CSV instead of/in addition to Final Data",
    )
    parser.add_argument(
        "--existing-bags",
        type=Path,
        default=DEFAULT_BAGS,
        help="Existing bags to keep unchanged (default bags_of_words.json)",
    )
    parser.add_argument(
        "--output",
        type=Path,
        default=DEFAULT_OUT,
        help="Where to write merged bags (default generated_bags.json)",
    )
    parser.add_argument(
        "--write-existing",
        action="store_true",
        help="Also overwrite bags_of_words.json with the merged result",
    )
    parser.add_argument(
        "--target-size",
        type=int,
        default=28,
        help="Target keyword count for newly generated bags (25–30)",
    )
    parser.add_argument(
        "--extra-areas",
        type=str,
        default="",
        help='Dummy/new areas to force-generate, pipe-separated '
        '(e.g. "quantum computing|human computer interaction")',
    )
    parser.add_argument(
        "--report",
        type=Path,
        default=DEFAULT_REPORT,
        help="Markdown report path",
    )
    args = parser.parse_args(list(argv) if argv is not None else None)

    if not args.existing_bags.exists():
        print(f"Existing bags not found: {args.existing_bags}")
        return 1
    existing = load_json(args.existing_bags)
    if not isinstance(existing, dict):
        print("Existing bags file must be a JSON object")
        return 1

    areas: List[str] = []
    area_titles: Dict[str, List[str]] = {}

    if args.final_dir.exists():
        areas, area_titles = collect_area_titles_from_final(args.final_dir)
        print(f"Loaded Final Data from {args.final_dir}: {len(areas)} normalized areas")
    elif args.flat_csv is None:
        print(
            f"Final Data not found at {args.final_dir}. "
            "Pass --final-dir or --flat-csv."
        )
        return 1

    if args.flat_csv is not None:
        if not args.flat_csv.exists():
            print(f"Flat CSV not found: {args.flat_csv}")
            return 1
        flat_areas, flat_titles = collect_area_titles_from_flat_csv(args.flat_csv)
        for a in flat_areas:
            if a not in areas:
                areas.append(a)
            area_titles.setdefault(a, [])
            area_titles[a].extend(flat_titles.get(a, []))
        print(f"Merged flat CSV {args.flat_csv}: +{len(flat_areas)} area keys")

    extras = parse_extra_areas(args.extra_areas)
    bags, kept, generated = build_bags(
        existing,
        areas,
        area_titles,
        target_size=args.target_size,
        extra_areas=extras,
    )

    # Verify existing bags bit-identical in content order for shared keys
    for k, v in existing.items():
        if bags.get(k) != list(v):
            print(f"ERROR: existing bag mutated for {k}")
            return 1

    write_json(args.output, bags)
    if args.write_existing:
        write_json(args.existing_bags, bags)
        print(f"Also wrote {args.existing_bags}")

    write_report(
        args.report,
        existing_count=len(existing),
        kept=kept,
        generated=generated,
        bags=bags,
        output=args.output,
    )

    print(
        f"Wrote {args.output}: kept {len(kept)} existing, "
        f"generated {len(generated)} new, total {len(bags)}"
    )
    if generated:
        print("New areas: " + ", ".join(generated[:20]) + (" …" if len(generated) > 20 else ""))
    print(f"Report → {args.report}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
