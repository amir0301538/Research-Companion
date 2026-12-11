# Testing report

Completed 26 November 2026, Asia/Karachi. Commands were run from the frontend directory on Windows with Node 24.16.0 and npm 11.13.0.

## Executed commands

| Check | Result |
|---|---|
| `npm install --no-audit --no-fund` | Passed; dependencies and lockfile installed |
| `npm run lint` | Passed; zero errors/warnings in the final checked source |
| `npm run test` | Passed; 31 tests across 5 files |
| `npm run build` | Passed; Vite production output generated in `dist/` |
| `npm run dev` | Passed; Vite started on `http://127.0.0.1:5173/` |
| `npm run preview -- --port 5175` | Passed; production root and direct detail URL returned HTTP 200 |
| Original design integrity | Passed; all 137 source files unchanged, no added source files |

Build and formatting logs are recorded locally as `build-output.log` and `format-output.log` (ignored by Git). The committed tests are the reproducible checks; browser measurements and journeys below were executed through the available Codex browser tools, not a separate checked-in Playwright runner.

## Automated coverage

- Search normalization, multi-word related-field search, combined area/institution filtering, numeric sorting, empty results and source-array immutability.
- Selected-record filtering, unknown publication years, pagination clamping and disjoint pages.
- Quoted CSV commas/escaped quotes, BOM/CRLF/empty lines, duplicate headers, malformed row widths and header-only files.
- Stable/unique sample IDs, valid researcher/university/area relationships, publication authorship links, local CRUD overlays, manual assignments and missing-record results.
- Institution/researcher name changes propagating into related publication records.
- Safe demo identity shape with password exclusion, favourite toggling, deduplicated interests, comparison limits/removal and local record deletion.
- Source-control navigation mapping and quick-filter/reset actions.

## Browser route audit

All **32 source-mapped screens** were opened directly and rendered non-empty content. Scholar and administrator layouts, auth screens, discovery, details, rankings, analytics, interests, profile, acquisition/import, data-quality and assignment/processing views were included. The administrator demo role was entered explicitly. The helper directory exposes every route and valid example detail IDs.

The final all-screen mobile audit used **390 × 844**, waited for local fonts, and found **0 horizontal document overflows, 0 broken images and 0 browser console errors/warnings** across the 32 routes. A separate desktop route audit and the representative matrix below covered desktop rendering. Direct detail routes selected the requested sample record instead of a shared default profile.

Earlier development checks found SVG property warnings, a URL-query/filter integration error, source-only static pagination, a hidden-arrow carousel grid issue, stale counters/detail labels, and responsive overflow. These were corrected before the final checks. Intermediate hot-reload logs during the conversion are not reported as clean final sessions.

## Responsive matrix

The following ten routes were measured at every requested width: `/`, `/login`, `/dashboard`, `/researchers`, `/publications`, `/admin/import`, `/admin/research-areas`, `/favourites`, `/admin/processing`, and `/researchers/umar-khan`.

| Width | Height | Routes checked | Final horizontal overflow |
|---|---|---:|---|
| 1920 | 1000 | 10 | None |
| 1440 | 1000 | 10 | None |
| 1280 | 900 | 10 | None |
| 1024 | 900 | 10 | None after wrapping fixes and settled-font recheck |
| 768 | 1024 | 10 | None |
| 390 | 844 | 10, plus all 32 screen routes | None |

Tests compared document scroll width to client width after the relevant screen rendered. Tables deliberately scroll within bounded containers. A 1024px source import stepper was changed to a three-column grid; the area-management filter row wraps. Mobile breadcrumb and tab strips remain usable, sidebars open/close, and the source's desktop card grids are retained.

These measurements do not certify every text baseline at every possible viewport. Initial icon-font swaps can briefly show fallback text before the bundled font loads; settled layout was used for width assertions.

## Representative user journeys

| Journey | Observed result |
|---|---|
| Scholar demo login and show/hide password | Input type toggled; valid demo form opened dashboard |
| Administrator demo entry | All management routes became accessible without a backend |
| Researcher search | Takreem query returned the correct record and URL query state |
| Independent H-index minimum | Minimum 10 returned only the sample with H-index 28 |
| Empty query results/reset | Explicit empty state shown; reset restored discovery |
| Bookmark/persistence | Saved scholar appeared in favourites after navigation/reload |
| Dynamic profile relationship | Takreem profile linked to `/universities/nust` |
| Detail tabs | Publications tab showed the selected scholar's linked sample publication |
| Pagination | Four rows per page on research areas, next page changed URL and showed page 2 of 3 |
| Dashboard research-area selector | Button enabled after selection and opened `/research-areas/robotics` |
| Researcher comparison | Selected scholars showed 145/17 publications, 2,375/235 citations and 28/8 H-index; area influence stayed uncalculated |
| Admin CRUD | Created a demo scholar, reloaded, edited it, and deleted the test record through confirmation |
| CSV selection | Local fixture produced a two-row preview and preserved a quoted comma in its title |
| CSV validation/staging | Structural validation succeeded; explicit acknowledgement enabled local-only staging |
| Modal keyboard behavior | Source guidelines opened in a native dialog; Escape dismissed it |
| Mobile sidebar | Open and close controls worked at 390px |
| Landing carousel | Three desktop cards; next control selected the second set of three |
| Headline ticker | Pause changed the control to Resume and set pressed state |
| Manual publication assignment | Assignment persisted in Redux/local demo state and filtered publication discovery |
| Production assignment details | Assigned publication displayed its manual area and enabled the correct research-area navigation |
| Production interest clearing | Counter displayed 0 selected and all 12 discipline options remained available |

## Visual verification

The current landing HTML was served read-only on a separate local port and compared with the React landing at the same viewport. The original 40px desktop heading, 16px root spacing scale, palette, hero composition, search area and section ordering were retained. Screenshots were also inspected during desktop/mobile work; the remote source logo was unavailable and replaced with a local book icon. Source SVGs and typography tokens were converted directly rather than recreated as unrelated dashboard designs.

This is a **manual representative comparison**, not an automated pixel-difference pass over every screen. Shared chrome, real sample tables, source-copy corrections and responsive fixes intentionally differ where required for an honest functional frontend. The implementation report lists these differences.

The final production carousel was additionally measured at 1440px: **1240px viewport with three visible cards**; at 390px: **258.8px viewport with one visible card and no document overflow**. The built version was rechecked after replacing hidden arrow attributes with disabled/invisible arrows to preserve the grid columns under Tailwind's preflight rules. Production browser logs were empty after these checks.

Saved evidence: [production landing](screenshots/production-home-desktop.jpg) and [production feature carousel](screenshots/production-features-desktop.jpg).

## Limits of verification

No real API, database, production identity service, scraper, classifier, recommendation engine or influence calculation was invoked. CSV structural validation is not server/schema validation. Cross-browser, screen-reader and production-host deployment certification were not performed. Original illustrative governance panels retain their visual examples, explicitly separate from the editable local sample data.
