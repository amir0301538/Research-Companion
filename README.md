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

## Desktop interface and browser defaults

Launch with `python gui_app.py`. The compact Tkinter interface provides Scrape
Scholar, Delete Scholar and Refresh All Scholars in one action row, with a
scrollable metrics and activity-log area. The main mouse wheel scrolls the page;
text inputs and the log retain their own normal scrolling behavior.

GUI scraping and Refresh All always reuse the existing dedicated `.chrome_profile`
under the project directory. This directory is never reset by the GUI. Close other
processes using that dedicated profile before scraping. Show Browser Window is off
by default. Manual Verification Mode is off by default; enabling it requires a
visible browser and disables the conflicting visibility toggle. Verification must
be completed by the user; access restrictions are never bypassed.

All browser launches use the normal direct connection, with `--no-proxy-server`
and inherited routing environment variables removed only from the child browser
environment. Configurable proxy APIs, credentials, controls and `--proxy` CLI support
have been removed. DNS, timeout, system-routing, browser launch, HTTP 429 and CAPTCHA
diagnostics remain. No Windows network settings are changed.

CSV is the default display/export preference. CSV and JSON continue to mirror the
same validated canonical dataset regardless of that preference. Profile scraping
uses indeterminate progress while the total is unknown; batch refresh uses the
number of scholars processed. Incomplete/blocked/failed results never show 100%.

### Production launcher and test isolation

Always launch the real application with `python gui_app.py` from this project.
The production launcher pins storage to the project-root `output/` directory and
uses `run_scraper.execute_scraper_pipeline`. `SCHOLAR_OUTPUT_DIR` no longer
redirects the normal GUI. Explicit test instances may inject a runner/output
folder, but their window title says **ISOLATED TEST DATA**. The old screenshot
preview launcher is retired; it must not be used for real researcher operations.
A mismatch between requested and returned scholar IDs still stops export.

### Stable GUI operation states

The progress dashboard reserves bounded rows, a four-line scrollable status area and
space for manual/refresh controls. Long values have tooltips; complete status
messages remain in Activity Logs and the existing log file. Backend reports and
confirmation dialogs are retained. Values are reset for each operation; deletion
marks scraping-only values N/A. A committed successful result stops the animation
and sets 100% before a deferred completion dialog is displayed.

GUI worker events carry operation IDs. Terminal results have a separate priority
queue; normal log/progress handling is limited to 200 events per GUI tick, with
log insertions batched. Stale events cannot replace a terminal or newer state.
Logs follow the tail only when the user is already viewing it. Main viewport
position is not changed by status updates. The backend algorithms are unchanged.


### Preview Workspace and final desktop layout

The profile input uses a compact wrapping toolbar. On wide windows the progress
panel occupies approximately 44% of the workspace and Preview Workspace 56%;
small windows stack the panels and retain vertical scrolling. Activity Logs span
both panels. Production still launches with `python gui_app.py`, the real runner,
project `output/` and the existing `.chrome_profile`.

Selecting **Show Browser Window** activates a **noninteractive visual preview**
when scraping starts, independently of Manual Verification Mode.
It streams JPEG frames of the existing, identity-verified Chromium page using
Playwright's CDP session and `Page.startScreencast`. It does not load a second
page, navigate independently, copy cookies, or save frames to disk. An external
Chrome window is available only with Manual Verification Mode. Capture supports
both headless and headed operation and starts only when preview is selected. Refresh uses the same optional callback forwarding and its
existing sequential algorithm; deletion opens no browser and clears old imagery.

`ScholarScraperGUI.preview_interval_s` defaults to 1 second (minimum supported by
the capture helper: 0.25 seconds). Chromium supplies frames when the page changes;
only throttled frames are decoded/delivered. Capture is limited to 1920x1400 JPEG,
quality 85 (the existing 1280x900 browser viewport is unchanged). The GUI keeps at most one queued frame, preserves its aspect ratio,
and rejects old operation/profile frames. All CDP access stays on the browser
worker; only image bytes and profile URL/ID reach Tk. Capture stops/detaches before
the existing browser cleanup. Completion retains the last valid frame. Preview
failure logs a warning and does not fail scraping. CDP screencasting is a Chromium
experimental protocol feature, so browser-version compatibility remains a limit.

**Guide Video** plays the recorded local guide in the same workspace. It is
disabled during live preview. Playback setup and controls are documented below;
install Python dependencies with `python -m pip install -r requirements.txt`.

Protocol references: [Playwright CDP session](https://playwright.dev/python/docs/api/class-browsercontext#browser-context-new-cdp-session),
[Chrome page screencasting](https://chromedevtools.github.io/devtools-protocol/tot/Page/#method-startScreencast).


### Approved Research Companion presentation

The window is branded **Research Companion — Google Scholar Scraper**, with a
local vector academic logo. The header omits the university-count subtitle;
the approved 11-institution eligibility catalog and university matching are
unchanged. The Scholar ID badge sits beside the URL. Browser/export/action groups
have separators and wrap when needed. Buttons retain their real callbacks and
native keyboard focus, with hover and disabled styling. Cancel Verification and
Stop Refresh are separate outlined buttons below progress, enabled only by their
existing operation states.

Full status messages are selectable in a read-only, four-line Text widget with an
independent scrollbar. Activity Logs retain their own scrollbar below the roomy
workspace. The main canvas scrolls the full application; scrolling either Text
widget does not scroll the main canvas. Long metric values wrap to their actual
allocated width and keep full-text tooltips. No production data or schema migration
is part of this visual change.

The old preview's short container constrained aspect-preserving rendering into a
thumbnail. The preview now reserves at least 480 Tk units of height and requests
width-derived height using the existing 1280:900 viewport aspect. It preserves
original decoded frames, uses LANCZOS resampling, and debounces redraws by 60 ms.
Incoming frame contents do not change panel geometry. Resizing uses existing
image data and makes no extra browser request. Chrome is separately interactive
only with Manual Verification Mode; the preview is visual only. Native Tk panels use soft rectangular
borders rather than a custom rounded-window embedding system.


### Guide playback and independent browser modes

Guide Video now discovers exactly one supported local file in project-relative
`Video/`. Missing or multiple files produce a readable workspace error. Playback
is embedded in the existing workspace using `python-vlc` and a matching 64-bit
VLC runtime (installed here: VLC 3.0.24). On another Windows computer install VLC
from VideoLAN and run `python -m pip install -r requirements.txt`. The original
video remains unchanged. Play/pause, stop, seeking, elapsed/total time, volume,
mute and Return to Preview are provided. libVLC decodes and synchronizes audio
and video asynchronously in-process. Returning, closing the app, or starting live
preview releases player/media/instance resources and cancels polling. No external
VLC player window or process is launched.

Show Browser Window launches the app-controlled Chrome in headed mode and keeps
Preview Workspace mirroring that same Playwright session (CDP screencast — no
second scrape). Manual Verification Mode remains independent for challenge
handling. Combinations: unchecked/unchecked=headless without preview;
checked/unchecked=headed with preview; unchecked/checked=headed without preview;
checked/checked=headed with preview. On HTTP 429, headed Chrome stays open while
scraping pauses (no auto-retry). Persistent `.chrome_profile`, direct networking,
and access-restriction handling are otherwise unchanged. Headless scraping without
preview can leave the guide playing; starting preview stops the guide and audio
first. Frame frequency, quality, queue bounds and Playwright thread ownership are
unchanged.

Wrapped toolbar groups align left instead of separating Export Format at the
right edge. Actual group requests determine whether browser/export share a row;
actions wrap as one group. No backend refresh algorithm is changed.


### Guide player controls

The guide retains the existing libVLC engine and original local media. Its dark
control bar uses vector icons, a blue click/drag timeline with hover timestamps,
and elapsed/total time read from the media engine. The bar stays visible below
the native video surface: this avoids unreliable Tk overlays over Direct3D video.
The speaker reveals a compact volume slider; the reserved slot prevents layout
movement. Leaving the group hides it after 450 ms unless it is being adjusted.
Mute restores the previous nonzero volume. The gear menu offers 0.25x through 3x
in 0.25x steps, checks the actual libVLC rate and reports rejection. Audio time
stretching is enabled; perceived pitch quality still depends on libVLC/audio.

Fullscreen promotes the same Tk player frame with `wm manage` and restores it
with `wm forget`. The video HWND and media player are retained; no second media
instance or restart is needed. Escape exits fullscreen. Normal playback remains
embedded. The close icon returns to Preview Workspace and releases audio/video.

With focus on a player control (or the fullscreen player), Space/K toggles play,
Left/Right seeks five seconds, Up/Down changes volume by five, M toggles mute,
F toggles fullscreen, and Escape dismisses settings/exits fullscreen. These
bindings are scoped to player widgets and do not intercept the URL or log inputs.
Click-to-toggle on the native video surface and auto-hiding overlay controls are
not implemented; the always-visible control bar is the reliable supported option.
