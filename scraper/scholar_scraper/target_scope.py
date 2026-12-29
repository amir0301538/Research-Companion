"""Derived selected-scope data for exports and downstream target-only analytics."""
from .university_catalog import resolve_university
from .validator import validate_dataset, DatasetValidationError


def selected_scope_dataset(tables, images):
    # Both flag and current catalog membership must agree: a stale flag cannot
    # accidentally include an institution removed from the selection.
    heis = [h for h in tables["HEIs"] if h["target_university"] == "1" and
            resolve_university(h["hei_name"]).status == "MATCHED"]
    hei_ids = {h["hei_id"] for h in heis}
    scholars = [s for s in tables["SCHOLARS"] if s["hei_id"] in hei_ids]
    scholar_ids = {s["scholar_id"] for s in scholars}
    authors = [a for a in tables["Authors Publications"] if a["scholar_id"] in scholar_ids]
    areas = [a for a in tables["Scholar Research Areas"] if a["scholar_id"] in scholar_ids]
    pub_ids = {a["publication_id"] for a in authors}
    area_ids = {a["research_area_id"] for a in areas}
    result = {"HEIs": heis, "SCHOLARS": scholars,
              "PUBLICATIONS": [p for p in tables["PUBLICATIONS"] if p["publication_id"] in pub_ids],
              "RESEARCH_AREAS": [a for a in tables["RESEARCH_AREAS"] if a["research_area_id"] in area_ids],
              "Scholar Research Areas": areas, "Authors Publications": authors}
    errors = validate_dataset(result)
    if errors:
        raise DatasetValidationError(errors)
    return result, [i for i in images if i["scholar_id"] in scholar_ids]
