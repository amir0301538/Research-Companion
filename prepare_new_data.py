"""Prepare Final Data CSVs into the flat input format expected by run.py.

Also extends scholar area lists for scholars with fewer than MIN_AREAS areas
when their publication titles strongly support additional bag areas.
"""

from __future__ import annotations

import argparse
import csv
import json
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any, Dict, List, Sequence, Set, Tuple

from classifier import (
    _score_text_against_bag,
    normalize_area,
    prepare_keyword,
    stem_tokens,
    tokenize,
)
from run import load_json

ROOT = Path(__file__).resolve().parent
DEFAULT_FINAL = Path(r"D:\nlp\Final Data")
DEFAULT_OUT = ROOT / "output" / "prepared_full_data.csv"
MIN_AREAS = 8
# Require this many titles to clearly match an area before adding it.
MIN_TITLE_HITS = 1


def load_final_tables(base: Path) -> Dict[str, Any]:
    areas = {
        r["research_area_id"]: r["area_name"]
        for r in csv.DictReader(open(base / "research_areas.csv", encoding="utf-8-sig"))
    }
    scholars = {
        r["scholar_id"]: r
        for r in csv.DictReader(open(base / "scholars.csv", encoding="utf-8-sig"))
    }
    pubs = {
        r["publication_id"]: r
        for r in csv.DictReader(open(base / "publications.csv", encoding="utf-8-sig"))
    }
    sra_raw: Dict[str, List[str]] = defaultdict(list)
    for r in csv.DictReader(open(base / "scholar_research_areas.csv", encoding="utf-8-sig")):
        name = areas.get(r["research_area_id"], "")
        if name:
            sra_raw[r["scholar_id"]].append(name)
    links = list(
        csv.DictReader(open(base / "authors_publications.csv", encoding="utf-8-sig"))
    )
    return {
        "areas": areas,
        "scholars": scholars,
        "pubs": pubs,
        "sra_raw": dict(sra_raw),
        "links": links,
    }


def normalize_name_list(raw_names: Sequence[str]) -> List[str]:
    out: List[str] = []
    seen: Set[str] = set()
    for name in raw_names:
        for n in normalize_area(name):
            if n and n not in seen:
                seen.add(n)
                out.append(n)
    return out


def scholar_titles(scholar_id: str, links: List[Dict[str, str]], pubs: Dict[str, Dict[str, str]]) -> List[str]:
    titles = []
    for link in links:
        if link["scholar_id"] != scholar_id:
            continue
        pub = pubs.get(link["publication_id"])
        if pub and pub.get("title"):
            titles.append(pub["title"])
    return titles


def suggest_extra_areas(
    titles: Sequence[str],
    current_areas: Sequence[str],
    *,
    bags: Dict[str, List[str]],
    kept_areas: Sequence[str],
    config: Dict[str, Any],
    min_hits: int = MIN_TITLE_HITS,
    target_count: int = MIN_AREAS,
) -> List[str]:
    """Add bag areas strongly supported by titles until target_count (if possible)."""
    current = list(current_areas)
    if len(current) >= target_count or not titles:
        return current

    phrase_w = float(config.get("phrase_weight", 3.0))
    word_w = float(config.get("word_weight", 1.0))
    min_score = float(config.get("min_score", 1.0))

    title_stems = [stem_tokens(tokenize(t)) for t in titles if t and t.strip()]
    bag_phrases = {
        area: [prepare_keyword(k) for k in bags.get(area, []) if k and str(k).strip()]
        for area in kept_areas
        if area not in set(current)
    }

    hit_counts: Counter = Counter()
    for area, phrases in bag_phrases.items():
        hits = 0
        for stems in title_stems:
            score, _ = _score_text_against_bag(stems, phrases, phrase_w, word_w)
            if score >= min_score:
                hits += 1
        if hits:
            hit_counts[area] = hits

    ranked = [(hits, area) for area, hits in hit_counts.items() if hits >= min_hits]
    ranked.sort(key=lambda x: (-x[0], x[1]))

    for _hits, area in ranked:
        if len(current) >= target_count:
            break
        current.append(area)
    return current


def prepare(
    final_dir: Path,
    output_csv: Path,
    bags_path: Path,
    config_path: Path,
    *,
    extend_sparse: bool = True,
) -> Dict[str, Any]:
    tables = load_final_tables(final_dir)
    bags = load_json(bags_path)
    config = load_json(config_path)
    kept_from_bags = list(bags.keys())
    always_keep = list(config.get("always_keep_areas", []))

    # Build per-scholar normalized areas (intersect with bags / always_keep later in run.py)
    scholar_areas: Dict[str, List[str]] = {}
    extensions: Dict[str, List[str]] = {}
    for sid, raw_names in tables["sra_raw"].items():
        raw_count = len([n for n in raw_names if str(n).strip()])
        normalized = normalize_name_list(raw_names)
        # Keep only names that exist in bags (classifiable) for the scholar list used by classify
        in_bags = [a for a in normalized if a in bags]
        # Preserve order; if nothing mapped into bags, keep normalized anyway (may become NO_COMMON_AREA)
        base_areas = in_bags if in_bags else normalized

        # Add title-evidenced bag areas up to MIN_AREAS (coverage pass).
        # Raw 4–5+ profiles still only gain areas with clear title keyword support.
        if extend_sparse and len(base_areas) < MIN_AREAS:
            titles = scholar_titles(sid, tables["links"], tables["pubs"])
            # Prefer stronger evidence for scholars who already listed many raw areas.
            min_hits = 3 if raw_count >= 4 else MIN_TITLE_HITS
            extended = suggest_extra_areas(
                titles,
                base_areas,
                bags=bags,
                kept_areas=kept_from_bags,
                config=config,
                min_hits=min_hits,
                target_count=MIN_AREAS,
            )
            added = [a for a in extended if a not in base_areas]
            if added:
                extensions[sid] = added
            scholar_areas[sid] = extended
        else:
            scholar_areas[sid] = base_areas

    # Scholars with no SRA rows
    for sid in tables["scholars"]:
        scholar_areas.setdefault(sid, [])

    output_csv.parent.mkdir(parents=True, exist_ok=True)
    fieldnames = [
        "SCHOLAR_ID",
        "SCHOLAR_NAME",
        "GOOGLE_SCHOLAR_ID",
        "HEI_ID",
        "SCHOLAR_RESEARCH_AREAS",
        "SCHOLAR_RESEARCH_AREAS_ORIGINAL",
        "AREAS_ADDED",
        "PUBLICATION_ID",
        "PUBLICATION_TITLE",
        "PUBLICATION_YEAR",
        "PUBLICATION_VENUE",
        "PUBLICATION_CITATIONS",
        "PUBLICATION_RESEARCH_AREA",
    ]

    rows_out = 0
    with output_csv.open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        for link in tables["links"]:
            sid = link["scholar_id"]
            pid = link["publication_id"]
            scholar = tables["scholars"].get(sid, {})
            pub = tables["pubs"].get(pid, {})
            if not pub:
                continue
            original = normalize_name_list(tables["sra_raw"].get(sid, []))
            current = scholar_areas.get(sid, [])
            added = extensions.get(sid, [])
            writer.writerow(
                {
                    "SCHOLAR_ID": sid,
                    "SCHOLAR_NAME": scholar.get("scholar_name", ""),
                    "GOOGLE_SCHOLAR_ID": scholar.get("google_scholar_id", ""),
                    "HEI_ID": scholar.get("hei_id", ""),
                    "SCHOLAR_RESEARCH_AREAS": " | ".join(current),
                    "SCHOLAR_RESEARCH_AREAS_ORIGINAL": " | ".join(original),
                    "AREAS_ADDED": " | ".join(added),
                    "PUBLICATION_ID": pid,
                    "PUBLICATION_TITLE": pub.get("title", ""),
                    "PUBLICATION_YEAR": pub.get("publication_year", ""),
                    "PUBLICATION_VENUE": pub.get("venue", ""),
                    "PUBLICATION_CITATIONS": pub.get("citation_count", ""),
                    "PUBLICATION_RESEARCH_AREA": "",
                }
            )
            rows_out += 1

    area_freq = Counter()
    for areas in scholar_areas.values():
        area_freq.update(areas)

    summary = {
        "scholars": len(tables["scholars"]),
        "publications": len(tables["pubs"]),
        "rows": rows_out,
        "scholars_extended": len(extensions),
        "extensions": {
            sid: {
                "name": tables["scholars"].get(sid, {}).get("scholar_name", ""),
                "added": added,
                "final": scholar_areas[sid],
            }
            for sid, added in extensions.items()
        },
        "area_scholar_counts": dict(area_freq.most_common()),
        "always_keep": always_keep,
        "output": str(output_csv),
    }
    return summary


def main() -> int:
    parser = argparse.ArgumentParser(description="Prepare Final Data for run.py")
    parser.add_argument("--final-dir", type=Path, default=DEFAULT_FINAL)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUT)
    parser.add_argument("--bags", type=Path, default=ROOT / "bags_of_words.json")
    parser.add_argument("--config", type=Path, default=ROOT / "config.json")
    parser.add_argument(
        "--no-extend",
        action="store_true",
        help="Do not add areas for scholars with fewer than 4 areas",
    )
    args = parser.parse_args()

    summary = prepare(
        args.final_dir,
        args.output,
        args.bags,
        args.config,
        extend_sparse=not args.no_extend,
    )
    print(
        f"Wrote {summary['output']}: {summary['rows']} rows "
        f"({summary['scholars']} scholars, {summary['publications']} pubs)"
    )
    print(f"Scholars with areas extended: {summary['scholars_extended']}")
    for sid, info in list(summary["extensions"].items())[:25]:
        print(
            f"  {info['name']} ({sid}): +{info['added']} -> {info['final']}"
        )
    if summary["scholars_extended"] > 25:
        print(f"  ... and {summary['scholars_extended'] - 25} more")
    (ROOT / "output" / "prepare_summary.json").write_text(
        json.dumps(summary, indent=2), encoding="utf-8"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
