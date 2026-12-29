"""Source-aware publication resolution with conservative bibliographic sharing."""
import hashlib
import json
import re
from urllib.parse import parse_qs, urlparse

from .id_registry import normalize_pub_title, normalize_text, publication_natural_key


def citation_id(url):
    parsed = urlparse(url or "")
    if parsed.hostname != "scholar.google.com" or parsed.path != "/citations":
        return ""
    return (parse_qs(parsed.query).get("citation_for_view") or [""])[0]


def fields(row):
    return (normalize_pub_title(row.get("title")), str(row.get("publication_year", row.get("year")) or "").strip(),
            normalize_text(row.get("authors_text", row.get("authors"))),
            normalize_text(row.get("venue")))


def complete_bibliography(row):
    values = fields(row)
    return all(values) and not any(re.search(r"\.\.\.|…|\bet al\b", v, re.I) for v in values)


def doi(row):
    return (row.get("digital_object_identifier") or row.get("doi") or "").strip().lower().removeprefix("https://doi.org/")


def same_work(a, b):
    if doi(a) and doi(b):
        return doi(a) == doi(b)
    return complete_bibliography(a) and complete_bibliography(b) and fields(a) == fields(b)


def registry_key(row, owner="", index=""):
    source = citation_id(row.get("source_url"))
    if source:
        return "citation:v2:" + source
    payload = list(fields(row)) + [doi(row)]
    if not complete_bibliography(row):
        payload += [owner, str(index)]
    return "bibliography:v2:" + hashlib.sha256(json.dumps(payload).encode()).hexdigest()


def validation_key(row):
    source = citation_id(row.get("source_url"))
    return "citation:" + source if source else registry_key(row, index=row.get("publication_id"))


class PublicationResolver:
    def __init__(self, registry, tables=None):
        self.registry = registry
        tables = tables or {}
        self.rows = {r["publication_id"]: r for r in tables.get("PUBLICATIONS", [])}
        self.owners = {}
        for link in tables.get("Authors Publications", []):
            self.owners.setdefault(link["publication_id"], set()).add(link["scholar_id"])
        self.sources = registry._data["PUBLICATIONS"].setdefault("sources", {})
        self.observations = registry._data["PUBLICATIONS"].setdefault("observations", {})
        for pid, row in self.rows.items():
            source = citation_id(row.get("source_url"))
            if source:
                if source in self.sources and self.sources[source] != pid:
                    raise ValueError(f"Conflicting publication source binding: {source}")
                self.sources[source] = pid

    def resolve(self, row, scholar_id, google_id, index, timestamp):
        source = citation_id(row.get("source_url"))
        observation = registry_key(row, google_id, index)
        pid = self.sources.get(source) if source else self.observations.get(observation)
        reason = "SOURCE_ID" if source else "SAVED_OBSERVATION"
        ambiguous = []
        if not pid:
            candidates = []
            for candidate_id, previous in self.rows.items():
                previous_source = citation_id(previous.get("source_url"))
                same_owner_different_source = (scholar_id in self.owners.get(candidate_id, set()) and source and previous_source
                    and source != previous_source and source.split(":", 1)[0] == previous_source.split(":", 1)[0])
                if same_work(row, previous) and not same_owner_different_source:
                    candidates.append(candidate_id)
                elif fields(row)[:2] == fields(previous)[:2]:
                    ambiguous.append(candidate_id)
            if len(candidates) == 1:
                pid, reason = candidates[0], "COMPLETE_BIBLIOGRAPHY_OR_DOI"
            elif len(candidates) > 1:
                ambiguous += candidates
        if not pid:
            key = registry_key(row, google_id, index)
            legacy = publication_natural_key(row["title"], row.get("year", row.get("publication_year")))
            if self.registry.get_id("PUBLICATIONS", legacy) is None:
                key = legacy
            # Existing legacy IDs are never rekeyed or renumbered. New source
            # identities allocate independent keys instead of title/year slots.
            pid, _ = self.registry.get_or_create("PUBLICATIONS", key, timestamp, row.get("title") or "")
            reason = "NEW_SOURCE" if source else "NEW_BIBLIOGRAPHY"
        if source:
            self.sources[source] = pid
        else:
            self.observations[observation] = pid
        self.rows.setdefault(pid, row)
        self.owners.setdefault(pid, set()).add(scholar_id)
        return pid, reason, sorted(set(ambiguous), key=int)
