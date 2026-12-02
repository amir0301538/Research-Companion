# Google Scholar profile front-page scraper

## Publication identity and counts

Publication source IDs (`citation_for_view`) identify repeated extraction of the
same Scholar entry. Different citation IDs within the same profile are preserved
as separate records, even when titles and years match. Cross-profile sharing
requires an equal DOI or equal complete, untruncated title/year/authors/venue.
Citation counts do not participate in identity. Missing optional fields remain
empty; uncertain bibliography is preserved separately with a review diagnostic.

Existing registry entries and IDs remain in place. Newly distinct publications
receive additional source/bibliography keys. Registry `PUBLICATIONS.sources`
maps source citation IDs to internal IDs, including profile-specific aliases
for shared works. Per-row trace files are saved under
`output/system/publication_sources/<google_scholar_id>.json` in the dataset
transaction. Deletion removes the target's trace while retaining historical
registry reservations.

`SCHOLARS.total_publications` counts stored unique author-publication links.
On refresh, previously stored missing links remain retained for review. The GUI
separately reports current source rows, raw rows, confirmed duplicates, linked
IDs, skipped records and preserved identities needing review. Incomplete
pagination or DOM/extraction count mismatch cannot replace the dataset.
Required-field failures preserve all raw rows in a rejection report and stop
database export. No detail pages are requested.

Snapshot-only audit and controlled repair commands (repair makes a verified
complete backup first; no network requests):

```powershell
python -m scholar_scraper.publication_audit --output output
python -m scholar_scraper.publication_audit --output output --repair-google-id hrGhovkAAAAJ
```

The repair bypasses the already-stored notification through the existing refresh
pipeline. Other scholars are audited, not automatically refreshed or repaired.
Audit proposal IDs are provisional until a repair transaction commits them.

## Selected 11 Target Universities

New scraping and Refresh All require a unique affiliation match in the fixed
eleven-university catalog in `scholar_scraper/university_catalog.py`. This is the
user-supplied project selection, not a dynamically fetched ranking. Positions are
configuration and are never used as HEI IDs or added to CSV headers.
The gate runs after profile ownership/header checks and before SHOW MORE.
Case, Unicode punctuation, whitespace, hyphens, and `&`/`and` are normalized
only for matching. Full aliases and acronyms match complete words. `PU` alone
does not match; `PU Lahore` does. AU, UOL, RIU, UET, FCIT and generic faculty names
require institutional or geographic context as configured; BU alone is rejected.
UET Taxila/Peshawar and removed universities are rejected.
PUCIT and corroborated FCIT resolve to University of the Punjab.
Multiple matches remain ambiguous even if a
domain corroborates one candidate. Recognized institutional subdomains can
support a match or flag conflicting evidence; domains alone never admit a
profile. Raw affiliation and verification text remain in profile snapshots.

The active selection is exactly NUST, COMSATS, UET Lahore, University of the
Punjab, LUMS, QAU, Bahria University, GIKI, The University of Lahore, Air
University and Riphah International University. All other institutions remain
legacy data if already stored. Selection provenance and missing original
source details are recorded in `docs/university_selection_source.md`.
All canonical names, explicit aliases, websites, cities and supported domains
are maintained in the catalog module. Website/city metadata reuses the existing
verified reference catalog; no scholar homepage is used as a university website.
Bare FCIT and the generic faculty name require a PU domain or explicit parent
university/PUCIT in the affiliation; city alone does not suffice. Bare AU accepts
Islamabad/Multan or its domain; UET accepts Lahore or its domain; RIU requires
Islamabad/Rawalpindi/Lahore context or its domain. UOL requires Lahore/Pakistan,
a displayed computing department/faculty context, or its domain. BU alone is
never sufficient, including with a Bahria domain. Full multi-university matches
are never resolved by arbitrarily choosing the domain-supported candidate.

Research disciplines remain unrestricted. Existing non-target scholars are
retained. Refresh visits each stored profile to recheck affiliation; an outside,
missing, ambiguous, or conflicting affiliation fails that scholar's refresh
without changing their previous dataset records and is recorded in the report.
An unambiguous change to a different institution is also held for manual review;
refresh never silently reassigns that scholar to a new university.

The main `output/csv/` and `output/json/` datasets preserve legacy records.
`output/selected_scope/csv/` and `output/selected_scope/json/dataset.json` are
derived target-only exports committed in the same transaction after scraping,
normalization, refresh and deletion. They include only current approved flagged
HEIs and their related rows. Target-only analytics must use these exports or
`selected_scope_dataset()`; the unrelated web backend is outside this change.
Image paths in either representation remain relative to the main output root.

For existing organized datasets, run the offline, backed-up HEI normalizer once:

```powershell
python -m scholar_scraper.hei_normalization --output output
```

It retains canonical HEI IDs and created timestamps, merges confirmed aliases,
updates scholar foreign keys, and synchronizes CSV/JSON and registry in one
recoverable transaction. FAST/NUCES and SZABIST have explicit historical merge
rules; other unknown institutions are preserved for review. Non-target HEIs
receive `target_university=0`. Backups are `output_hei_backup_*` beside output;
the mapping is `output/reports/hei_normalization_report.json`. Retired duplicate
IDs remain reserved in the registry; renamed natural keys are recorded under
`HEIs.historical_keys`. No scholar, publication, or research-area IDs are reset.
When renaming, the normalizer prefers the existing registered canonical ID
within the confirmed group, preventing an unnecessary ID change. A reserved
canonical ID outside that group stops migration for review. The normalizer
checks the HEI's existing official website domain when resolving weak names.

The application opens a user-supplied Google Scholar researcher profile, clicks
**SHOW MORE** until the publication listing is complete, and extracts only data
shown on that profile. Publication title links are saved as `source_url`; they
are never opened by the scraper. Google Scholar HTTP 429 and CAPTCHA restrictions
stop the run. Manual verification is available only for an interactive challenge
that Google permits the user to solve.

## Run

```powershell
python gui_app.py
python run_scraper.py --url "https://scholar.google.com/citations?user=vdh-mOQAAAAJ" --export-format csv
python run_scraper.py --url "https://scholar.google.com/citations?user=vdh-mOQAAAAJ" --export-format json
python -m pytest -q
```

Install dependencies with `python -m pip install -r requirements.txt`.
The GUI defaults to CSV. The six CSV tables in `output/csv/` are canonical
persistent storage. `output/json/dataset.json` mirrors the same validated
tables and scholar image metadata after every scrape, refresh, and deletion,
regardless of the selected format. The selection controls the highlighted
export location. Switching format does not reassign IDs. Existing scholars are
reported without scraping again.

## Output layout and migration

```text
output/
  csv/                 six core tables and scholar_images.csv
  json/                dataset.json
  profile_images/      validated scholar photos
  reports/             extraction and refresh_all_report.json
  logs/                scraper.log
  system/              id_registry.json, .dataset.lock, record_linkage.csv
    checkpoints/       retained historical detail checkpoints
    snapshots/         retained global and scholar-scoped profile snapshots
    historical/        retired publication detail and yearly citation CSVs
    legacy/            other preserved files from the old layout
```

Starting the GUI or runner automatically detects the former flat `output/`
layout. Before moving files, it validates the core CSVs, checks image paths,
creates a complete byte-verified backup beside `output/` named
`output_migration_backup_*`, and uses a recovery journal for the migration.
The original ID registry bytes are preserved. The backup remains available for
manual recovery and is excluded from Git. Re-running migration is a no-op.
If validation or a locked file prevents migration, the prior dataset is restored
and the error is shown. Do not manually mix files from the old and new layouts.

**Refresh All Scholars** confirms the number of stored profiles, then visits
their front pages sequentially. It updates existing IDs, metrics, publication
counts, interests, affiliations, and validated profile images. New publications
are added; publications missing from one complete profile remain linked and are
listed for review in `output/reports/refresh_all_report.json`. Ambiguous
title/year changes for an existing citation URL are also listed for review.
The Stop button finishes the current scholar transaction and skips the rest.
HTTP 429 or CAPTCHA stops the batch. No publication detail page is visited.

## Data model

The six DOCX-verified CSV headers remain unchanged:

| File | Columns |
|---|---|
| `heis.csv` | `hei_id,hei_name,short_name,city,country,website_url,target_university,created_at` |
| `scholars.csv` | `scholar_id,hei_id,google_scholar_id,scholar_name,email,google_scholar_profile_url,h_index,total_publications,total_citations,last_synced_at` |
| `publications.csv` | `publication_id,title,publication_year,citation_count,venue,authors_text,digital_object_identifier,source_url,last_synced_at` |
| `research_areas.csv` | `research_area_id,area_name,description,is_computing_area,keywords,created_at` |
| `scholar_research_areas.csv` | `scholar_id,research_area_id,is_primary_area,area_source,updated_at` |
| `authors_publications.csv` | `scholar_id,publication_id,author_order,source_method,recorded_at` |

`scholar_images.csv` is a proposed additional entity keyed by `scholar_id`.
Its columns are `scholar_id,google_scholar_id,local_profile_image_path,original_image_url,image_status,last_image_synced_at`.
Oracle deployments need a separate scholar image table and foreign key to
`SCHOLARS.scholar_id`; the original ERD and core table headers are unchanged.
`dataset.json` has the entity keys `HEIs`, `SCHOLARS`, `PUBLICATIONS`,
`RESEARCH_AREAS`, `Scholar Research Areas`, `Authors Publications`, and
`SCHOLAR_IMAGES`, with the exact field names above.

The browser reads the image URL from `#gsc_prf_pup-img` (src, data-src, or
computed background image), resolves it against the profile URL, and downloads
it with the active browser context. JPEG, PNG, WebP, and GIF signatures and
MIME types must agree. Valid bytes are stored in `output/profile_images/`
under the Google Scholar ID with the actual extension. Missing, anonymous, or
failed downloads use the bundled `assets/default_anonymous.svg`. An existing
verified image is preserved if a later download fails. The default is an SVG
rather than a PNG; its format is declared honestly in metadata.

The ID registry retains historical mappings, including IDs of deleted rows.
Scraping, deletion, and export share an OS dataset lock. Core CSVs, JSON, image
metadata, image bytes, and registry updates use a staged, backed-up transaction
journal. The next operation recovers an interrupted transaction. Deletion keeps
shared publications, HEIs, and research areas and updates image metadata and
JSON in the same transaction.

Historical publication detail and yearly citation CSVs are retained in
`output/system/historical/`; detail checkpoints are retained in
`output/system/checkpoints/`. They remain available for deletion compatibility.
New scraping runs never create or update detail records or checkpoints.
Scholar-scoped raw profile snapshots are under `output/system/snapshots/profiles/`.

Unknown research areas are stored with an empty `is_computing_area`; research
discipline never determines scraper eligibility. The displayed verified email
domain is not converted into an invented email address.
