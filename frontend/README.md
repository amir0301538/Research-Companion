# Research Companion frontend

Research Companion – A Recommender System for Novice Research Scholars. This application converts the 32 current Stitch HTML screens into a modular React application for academic discovery and administrator demonstrations. The current frontend has partial API integration and defaults to API catalog mode. See [Day 1 baseline](docs/day1-baseline.md) for the exact runtime boundary and import provenance.

**Authentication, recommendation previews, preferences and administrative writes are demonstrations.** Catalog, dashboard overview, metric rankings, comparisons and search use backend endpoints in the current API mode. No production authorization is implemented; local demo changes stay in this browser.

## Run on Windows

Use Node.js 22.12 or newer; implementation was checked with Node 24.16 and npm 11.13. From PowerShell:

```powershell
cd 'C:\Users\Muhammad Aamir\Desktop\FYP\Project\frontend'
npm ci
npm run dev
```

Open [Research Companion](http://127.0.0.1:5173). Port 5173 is fixed; stop another process using that port if necessary. `npm install` also works when intentionally changing dependencies; keep the resulting lockfile in Git. Python is not needed to run or develop the React application.

Discovery and dashboard routes need the backend in the default API mode. To inspect the local catalog without it, set `VITE_DATA_SOURCE=frontend-demo` in `.env.local` and restart Vite. Dashboard overview, metric rankings, comparisons and cross-catalog search still need the API in that mode.

```powershell
npm run lint
npm run test
npm run build
npm run preview
```

The production output is `dist/`. A production static host must serve `index.html` for application routes such as `/researchers/umar-khan`; asset paths must continue serving their actual files. Vite development and preview servers handle direct SPA URLs automatically. No deployment was created.

## Explore the demonstration

Start at `/`, `/dashboard`, or the [screen directory](http://127.0.0.1:5173/screens). The directory exposes all 32 converted screens. Scholar discovery remains available without login. Administrator routes offer an explicit **Enter administrator demo** button or the separate administrator login form.

Demo forms accept a valid email and non-empty password. For example:

| Role | Email | Example password |
|---|---|---|
| Scholar | scholar@example.test | Scholar123! |
| Administrator | admin@example.test | Admin123! |

These are examples, not real credentials or a secure login. Registration additionally validates the name, eight-character minimum, matching passwords and demo terms. Profile password updates require 12 characters and matching confirmation, but never change or store a real password. Passwords remain transient component state and are never sent to Redux, localStorage, or a server.

Try these journeys:

1. Search for Takreem on `/researchers`, bookmark the record, open its profile, then visit `/favourites`.
2. Select interests on `/interests`, save them, and return to the dashboard. Draft changes can be cleared or reset before saving.
3. Use `/rankings/researchers` to compare the same centralized sample scholars. Area influence remains honestly uncalculated.
4. Enter the administrator demo, create or edit a local record, and inspect the corresponding discovery/detail view. Deleting a linked institution or scholar shows a relationship safeguard.
5. On `/admin/import`, choose `tests/sample-publications.csv`, validate its structure, review the quoted title, and stage rows locally. No database insert runs.
6. On `/admin/acquisition`, validate an HTTPS Scholar citations URL with a user parameter, then start the explicitly simulated staging preview. No scraping request runs.

## Technology

React 19, Vite 8, JavaScript/JSX, Tailwind CSS 4 using the official Vite plugin, Redux Toolkit, React Redux, React Router DOM 7, Axios, ESLint 9, Vitest, and Papa Parse for proper quoted CSV handling. Inter Variable and Material Symbols Outlined are npm-bundled. Existing SVG charts and small accessible CSS charts are preserved; a charting framework was unnecessary. Exact resolved versions are in `package-lock.json`.

## Project organization

```text
public/                 Local book logos / favicon
docs/                   Audit, architecture, routes, testing and final report
src/
  components/           Shared cards, controls, forms, charts and tables
  layouts/              Main, Dashboard, Auth and Admin layouts
  pages/<Feature>/      Page modules and feature-owned components
  routes/AppRoutes.jsx  Lazy page imports and nested application routes
  redux/                Store and auth/preferences/ui/comparison/records slices
  data/mock/            Central sample records and relationships
  services/             Mock catalog boundary and future Axios instance
  hooks/                Catalog, URL discovery, and local page state access
  utils/                Filtering, CSV, formatting, storage and action mapping
  styles/               Source-derived tokens, scoped styles and animations
tests/                  Local CSV browser-test fixture
tools/                  Historical audit/migration helpers and screen manifest
```

`App.jsx` composes providers and routing. It does not contain the pages. Each major feature has its own directory; repeated chrome and cards live in shared components. Long source screens are split into feature-owned sections, preserving section order and source Tailwind classes.

## Routing and state

`BrowserRouter`, nested layouts and `Outlet` provide navigation, active sidebar links, direct URL access, browser history and a 404 page. Detail routes use `useParams` to select actual catalog records; unknown IDs show a missing-record state. `/search` is a small cross-catalog helper added for the shared header. `/screens` is a demonstration/review directory. See [route-map.md](docs/route-map.md).

Redux manages the demo identity, saved interests/favourites, sidebar state, comparison selections, and browser-local record overlays. Forms, dialogs, password visibility, draft interests, carousel position and tabs use local React state. Search, area/university/researcher selection, sorting, page and page size use URL search parameters. Numeric and checkbox filters are local to their feature.

Non-sensitive demo preferences, identity and record overlays persist under `research-companion.react.demo.v1`. Comparison and sidebar state are transient. Sign out through the account controls. To reset the *new React demo only*, delete that exact key from the site's browser storage and reload. The original HTML prototype uses a different storage key and is never modified.

## Mock data and services

`src/data/mock/` holds four researchers, four institutions, four detailed publication previews, and 12 selectable disciplines. Ten disciplines come from the directory design; Computer Vision and Software Engineering preserve meaningful onboarding/interests variants. All relationships use stable IDs. Missing venues, citations, years and abstracts stay unavailable.

The source's totals (for example, 178 publications) are retained as **illustrative corpus coverage**, not a claim that 178 complete publication records are bundled. Active discovery and editable tables show their actual sample counts and paginate those records. Original inconsistent publication illustrations were normalized to the public listing records for listing/detail/admin/comparison consistency. Some governance and pipeline panels remain labelled source-design specimens.

`catalogService.js` provides `list` and `getById` and applies local added/updated/deleted overlays and manual publication-area assignments. Relationship names are hydrated from the same catalog so local institution/scholar edits appear on related records. `useCatalog` gives React the current catalog and responds to Redux changes. The mock boundary deliberately does not make HTTP requests.

`src/services/api.js` exports the Axios instance used by the partial API integration. Copy `.env.example` to `.env.local` to configure the backend URL or local catalog mode:

```dotenv
VITE_API_BASE_URL=http://localhost:3000/api/v1
```

The URL is the current local gateway default. Vite environment values are public browser configuration; never place secrets there. Remaining work includes scalable catalog loading, consistent request/loading/error handling, and server-enforced authentication and authorization. No backend source is included in this frontend baseline branch.

## Extending the application

**Add a page:** create a JSX module under `src/pages/<Feature>/`, add its lazy import and route under the correct layout in `src/routes/AppRoutes.jsx`, and add navigation where appropriate. Add a manifest row if it should appear in the review directory. Use existing tokens and mock services.

**Add a shared component:** place it in the relevant `src/components/` subdirectory with meaningful props. Keep feature-only sections inside that feature's `components/`. Use semantic buttons for actions and `Link`/`NavLink` for navigation.

**Add shared state:** create a `createSlice` module under `src/redux/slices`, export its actions, and add its reducer to `store.js`. Persist only justified non-sensitive data; update the persistence allowlist explicitly if necessary. Keep temporary form state outside Redux.

**Collaborate:** assign separate feature folders to collaborators. Coordinate changes to shared components, routes, design tokens, service contracts and the lockfile. Use small feature branches and review the relevant routes plus lint/build/tests. Do not edit generated dependencies or `dist/`.

The Python tools record the one-time conversion process and require BeautifulSoup if deliberately used. **Do not rerun conversion/refinement scripts over an edited application**: they contain historical transforms and may replace later JSX work. Normal maintenance uses the source modules directly. `tools/screen-manifest.json` documents provenance; `src/constants/screenManifest.js` drives the review directory.

## Design and verification

The actual source palette takes priority: `#000a24` primary, `#14213d` primary container, `#0051d5` secondary, and `#faf8ff` surface. Tokens, original font sizes, spacing, borders, gradients, SVGs, form structures and six feature cards are retained. Tailwind is installed through npm, not a CDN. Fonts and icons are available locally after installation. The remote exported logo returned an error; a semantically matching local book icon replaces it. See [assets.md](docs/assets.md).

Dialogs use native modal focus management and Escape dismissal. Controls have visible focus styles; mobile navigation and wide-table scrolling are supported. The ticker and carousel respect reduced-motion preferences. CSV previews cap files at 5 MB and display at most 20 rows. Local CSV validation checks structure, headers and row widths; it does not certify database constraints, duplicates across a production corpus, or academic validity.

See [design-audit.md](docs/design-audit.md), [frontend-architecture.md](docs/frontend-architecture.md), [testing-report.md](docs/testing-report.md), [implementation-report.md](docs/implementation-report.md), and [integration-plan-14-day.md](docs/integration-plan-14-day.md) for the screen mapping, previous verification, integration plan and limitations. The unrelated scraper project and original design directory remain intact.

# Phase 2 API integration

Run the backend services and then the Vite frontend for API mode. `VITE_API_BASE_URL` configures the gateway; default `VITE_DATA_SOURCE=api` loads the backend catalog. Explicit `VITE_DATA_SOURCE=frontend-demo` selects the old local catalog on supported routes. Dashboard statistics, metric rankings, comparisons and search still require the backend in either mode. Current catalog integration fetches at most 100 records per type and keeps filtering and pagination in the browser; it is not ready for a larger Oracle dataset. The backend directory and its integration report are local to the original worktree and are not part of this frontend branch.
