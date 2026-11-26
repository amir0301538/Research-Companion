# Day 1 frontend baseline

Date: 26 November 2026 (Asia/Karachi). This is a transparent import of the locally generated frontend, not a claim that the screens were created on Day 1.

## Repository and source

- The remote repository is `amir0301538/Research-Companion`. At the start of Day 1, `origin/main` contained the initial presentation file and no frontend branch existed. The active original worktree was `feature/google-scholar-scraper`; its tracked files and unrelated untracked backend and CSV were left untouched.
- The frontend was copied into a separate worktree based on `origin/main`. All 307 copied source, asset, configuration, test, and documentation files were SHA-256 identical to the original. `node_modules/`, `dist/`, and historical build/format logs were regenerated or excluded from Git. A full archive of the original frontend, including those generated files, is kept outside the repository at `C:\Users\Muhammad Aamir\Desktop\FYP\Research-Companion-frontend-Day1-full-backup.tar`.
- Do not rerun the historical conversion scripts in `tools/` over edited React source. Their output was a starting point, not an ongoing build step.

## Architecture inventory

- `index.html` loads `src/main.jsx`; `src/App.jsx` composes the Redux provider, router, catalog provider, feedback provider, and error boundary.
- `src/routes/AppRoutes.jsx` defines lazy routes for the landing page, scholar auth, discovery, detail views, dashboard, rankings, analytics, profile, recommendations, admin demonstration, screen directory, and 404 page. `src/layouts/` supplies the four layout shells. The route map documents 32 source-mapped screens plus helper routes.
- `src/pages/` owns feature pages; `src/components/` owns shared controls, cards, forms, charts, and tables; `src/styles/` holds source-derived Tailwind and CSS styling; `public/` holds local SVG assets.
- `src/redux/` stores demo identity, preferences, comparison, UI state, and local record changes. `src/data/mock/`, `src/services/catalogService.js`, and `src/hooks/useCatalog.js` support the local catalog. `src/services/api.js` is the Axios client used by the current partial API integration.
- `package.json` specifies React 19, React Router 7, Redux Toolkit, Tailwind 4, Vite 8, Axios, Papa Parse, ESLint, and Vitest. `package-lock.json` pins installation. `vite.config.js` configures React, Tailwind, and tests. `eslint.config.js` configures linting. `.env.example` documents public browser settings only.

## Current runtime behavior and limits

The current source defaults to API catalog mode. On supported discovery and dashboard routes, `CatalogProvider` requests four catalog endpoints and displays an error with retry if the backend is absent. `VITE_DATA_SOURCE=frontend-demo` selects the local catalog for those routes. Dashboard overview, metric rankings, comparisons, and cross-catalog search call API endpoints even in that demo mode. Authentication, recommendations, preferences, and admin writes remain frontend demonstrations. The catalog provider rejects catalogs above 100 records per type; filtering and pagination remain in the browser. No production authorization is implemented.

The backend directory in the original worktree is untracked and is not included in this frontend branch. Its local `backend/docs/frontend-integration-report.md` describes the previous partial API work. API behavior must be verified against an agreed contract and a running backend in later days.

## Day 1 verification

From the isolated frontend worktree with Node 24.16.0 and npm 11.13.0: `npm ci --no-audit --no-fund`, `npm run lint`, `npm run test`, and `npm run build`. Record the final command outcomes in `FYP_FRONTEND_PROGRESS.md`. The production preview should return HTTP 200 for `/` and a direct detail route; this confirms static hosting and SPA fallback, not that the API-backed page has loaded data.
