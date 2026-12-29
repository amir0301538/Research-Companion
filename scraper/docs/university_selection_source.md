# Selected 11 Target Universities

## Selection provenance

- Authoritative project selection: the user's final approved list supplied in this Codex conversation.
- Recorded/implemented: 2026-12-01, Asia/Karachi.
- Original selection collection date: **pending user input**.
- Original ranking/source URL: **pending user input**.
- Ranking edition/publication date: **pending user input**.
- Original subject/category and selection methodology: **pending user input**.
- Stated project context: computing-related university research analytics.
- Screenshot provenance: referenced by the user; no independently verifiable original ranking citation was supplied.

This is a project-approved selection, not an independently verified national
Top 11 ranking. Positions below identify catalog entries, not ranks or database IDs.
The implementation previously contained 14 active entries; the user referred to
the preceding selection as 15. This final list replaces that active configuration
entirely. FAST, ITU, PIEAS, NED and IBA Karachi are removed; UOL and Riphah are
included. Existing data for non-target institutions is retained as legacy data.

## Final selection

1. National University of Sciences and Technology (NUST)
2. COMSATS University Islamabad (COMSATS)
3. University of Engineering and Technology, Lahore (UET Lahore)
4. University of the Punjab (PU)
5. Lahore University of Management Sciences (LUMS)
6. Quaid-i-Azam University (QAU)
7. Bahria University (BU)
8. Ghulam Ishaq Khan Institute of Engineering Sciences and Technology (GIKI)
9. The University of Lahore (UOL)
10. Air University (AU)
11. Riphah International University (RIU)

## Institutional metadata sources

Existing verified project reference data supplies retained institutions' websites,
cities, country and institutional domains. Canonical names and aliases follow the
user's final list. No scholar homepage is used as an institutional website.

New UOL metadata was checked on 2026-12-01 using official sources:

- https://uol.edu.pk/contact-us/ — institution website, Lahore address, Pakistan.
- https://cmsd.uol.edu.pk/contact — Lahore address and `info@uol.edu.pk`.
- https://uol.edu.pk/wp-content/uploads/2025/06/Academic-Calendar-for-Fall-2024-and-Spring-2025-supersession.pdf — university name, website and institutional email domain.

These sources establish institutional identity/contact metadata, not the source
or methodology used to select the final eleven universities. That evidence is
still pending user input.

## Scope policy

Main CSV/JSON datasets preserve all scholars. Derived `output/selected_scope/`
CSV/JSON exports include only approved flagged institutions and their related
scholars, publications, areas and bridges. Target-only analytics consumers must
use these exports or `selected_scope_dataset`; legacy institutions must not be
included in selected-university rankings. The unrelated web backend is not
modified by this scraper correction.

Weak acronyms require context/domain evidence. FCIT is a constituent PU unit,
not a separate HEI. Affiliation changes on refresh are reported for review and
the previous dataset records are preserved rather than silently reassigned.
