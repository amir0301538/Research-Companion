# Research Companion — New functionality implementation results

28 November 2026. This report covers changes implemented and verified in this execution.

## Account and administrator functionality

| Area | Implementation and evidence |
| --- | --- |
| Scholar registration | Verified the existing Oracle registration path with a dedicated account. A case-insensitive duplicate returned HTTP 409. Registration inserts only the account name, email, and bcrypt hash. The API, catalogue, and rankings distinguish accounts without academic evidence from indexed researchers. The live dashboard researcher count remained unchanged after registration. |
| Scholar authentication | Verified bcrypt login, signed expiring JWTs, current-user lookup, and rejection of invalid credentials and modified tokens. A driver-mocked regression test covers scraped-only scholars with null password hashes. React protects profile, interests, favourites, onboarding, and history routes. Sign-out clears the browser session and preferences. Already-issued tokens expire according to the configured JWT TTL. |
| Administrator provisioning | Added `npm.cmd run admin:provision`. The script accepts input only in an interactive terminal, suppresses password echo, verifies the second password entry, requires local confirmation, normalizes email, hashes with bcrypt, and inserts into `ADMIN` in a transaction. There is no public provisioning route. The approved test used the same insertion function with an in-memory generated test password. |
| Administrator authentication | Verified separate Oracle login, authenticated role lookup, administrator-only dashboard and catalogue routes, scholar rejection, and administrator rejection from scholar personalization. |
| Profile | Added display-name editing. The validated request contains only the display name. The repository locks the authenticated scholar row and excludes profiles with a Google Scholar URL or collected publications. |
| Research interests | Added atomic replacement alongside the existing list, add, and remove operations. The repository checks all area IDs before changing the current selection. The React controls use the API and support clearing and restoring selections, searching, sorting, and paging. The unselected filter applies to the current catalogue page. |
| Favourite scholars and publications | The shared API actions use the signed-in scholar identity. React shows saved state and dates, with real save and remove controls on cards, detail pages, related records, recommendations, and saved-item pages. The collection supports search, sort, tabs, and pagination. |
| Recommendation history | Explicit save and paginated retrieval use `RECOMMENDED_SCHOLARS`, `RECOMMENDED_PUBLICATIONS`, and `RECOMMENDED_HEIS`. The server validates an eligible entity and its area relationship before insertion and supplies the timestamp. Repeated saves of the same kind, area, and target return `recorded: false`. Recommendation GET requests have no history side effects. |
| Administrator dashboard | Displays API-backed counts and unclassified-publication totals. Protected catalogue pages support search, reset, record links, and pagination. Quality and assignment review show unclassified publications. Dataset Import supports local CSV preview, validation, and export. |

## API changes

All routes use the `/api/v1` prefix.

| Method and path | Access and purpose |
| --- | --- |
| `PATCH /users/me/profile` | Scholar. Accepts `{ name }`. |
| `PUT /users/me/interests` | Scholar. Accepts `{ areaIds }` and returns updated preferences. |
| `GET /users/me/recommendation-history` | Scholar. Accepts `page` and `limit`. |
| `POST /users/me/recommendation-history` | Scholar. Accepts `{ kind, areaId, entityId }`. |
| `GET /admin/catalog/:type` | Administrator. Accepts validated catalogue filters and pagination. |

Existing registration, scholar and administrator login, current-user lookup, administrator overview, recommendations, and preference endpoints were exercised. Preference listing and single-item mutation routes now require the scholar role explicitly. The gateway routes all requests through the existing services.

## Approved Oracle persistence test

The user approved creation and retention of one test scholar, one test administrator, and the dedicated scholar's test preferences and history. This included profile updates, interest changes, adding and removing both favourite types, and recording eligible recommendation history. Writes were enabled only in child processes for this test. A fresh read-only session verified the following retained rows after the test processes stopped.

| Table | Retained rows |
| --- | --- |
| `SCHOLARS` | 1, scholar ID 5, `rc-test-scholar-fyp261128v1@example.test`. The final display name reflects the tested profile update. |
| `ADMIN` | 1, administrator ID 1, `rc-test-admin-fyp261128v1@example.test`. |
| `RESEARCH_INTERESTS` | 1 for scholar ID 5. |
| `FAVOURITE_SCHOLARS` | 1 for scholar ID 5. |
| `FAVOURITE_PUBLICATIONS` | 1 for scholar ID 5. |
| `RECOMMENDED_SCHOLARS` | 1 for scholar ID 5. |
| `RECOMMENDED_HEIS` | 1 for scholar ID 5. |
| `RECOMMENDED_PUBLICATIONS` | 0. The API correctly rejected the unclassified test publication. The positive insert path is covered by a driver-mocked test. |

The persistence run passed 53 HTTP checks. A second run with writes disabled rejected six write requests with HTTP 503 and returned the saved preferences and history through two authenticated reads. The second run used a short-lived test token scoped to the retained scholar. Test credentials were randomly generated for the persistence process and were not saved or logged. The private local configuration still has `ORACLE_WRITES_ENABLED=false`. Database objects and existing academic records were preserved. No commit or push was made.

## Data processing readiness

Inspected the scraper's `id_registry.py`, `transform.py`, `reference_data.py`, the CSV importer, database backup definitions, and the project analytics and recommendation methodology. The scraper implements canonical key normalization and deduplication. The existing service calculates counts by recorded publication year, exposes single-metric rankings, and reads stored area trends and rankings. No implementation or approved methodology was found that assigns research areas to publications or populates `RESEARCH_TREND` or `AREA_HEIS_RANKING`.

| Offline preview | Result |
| --- | --- |
| Existing normalization function, project outputs | 11 distinct normalized keys for 11 area rows. No duplicate keys or proposed merges. The 422-row local export has no explicit publication area IDs. |
| Existing normalization function, import package | 10 distinct normalized keys for 10 area rows. No duplicate keys or proposed merges. The 178-row import package has no explicit publication area IDs. |
| Existing importer, default offline mode | Six files, 385 rows, valid IDs and cross-file references. It reported one missing publication year, 42 missing citation counts, eight missing venues, and four publication years requiring review. |

The offline previews made no database changes. Positive live verification of publication recommendation history requires a real classified publication. Classification, trend generation, and area-specific ranking calculations require the approved methodology and separate dataset authorization.

## Verification

| Check | Result |
| --- | --- |
| Backend build, lint, and Jest | All five NestJS targets built. Lint passed. 53 Jest tests passed across 10 suites. |
| Five-process HTTP regression | Passed. Added assertions for profile validation, authenticated ownership, atomic interest changes, role rejection, recommendation history, invalid tokens, duplicates, and history pagination. |
| Authorized Oracle write test | 53 persistence HTTP checks passed. Eight more HTTP checks verified write protection, and a separate read-only session confirmed the retained row counts. |
| Frontend build, lint, and unit regression | Production build and lint passed. 34 Vitest tests passed. |
| Chrome / Playwright | 26 tests passed on the isolated five-process mock stack, including seven new cases. The persistence and write-protection runs used real Oracle. |

The new driver-mocked tests cover the write guard, successful transaction commit, owner row locking, validation before an interest replacement changes any rows, protected academic names, and publication-history eligibility and duplicate handling. New browser cases cover protected routes, profile persistence, explicit history saves, saved timestamps, admin catalogue search, analytics filters, local CSV preview, area-specific links and CSV exports, and public navigation.

## Source files

- Backend gateway, contracts, Oracle service, and user-service files under `backend/apps` and `backend/libs`.
- `backend/scripts/provision-admin.cjs`, `backend/package.json`, `backend/test/oracle-persistence.cjs`, `backend/test/cross-process.cjs`, `backend/test/oracle.spec.ts`, and `backend/test/oracle-user.spec.ts`.
- Frontend auth and preference state, API client, route protection, shared cards and controls, and page components under `frontend/src`. New frontend files are `AdminCatalog.jsx`, `RecommendationHistoryPage.jsx`, `SaveRecommendation.jsx`, and `useDatasetOverview.js`. Playwright changes are in `frontend/playwright.config.cjs` and `frontend/tests/browser.e2e.cjs`.

## Remaining work and authorization

- [x] Deliver and verify the authorized scholar, administrator, and personalization paths.
- [x] Retain only the approved test account and preference/history rows, then verify them with writes disabled.
- [x] Preview available normalization and CSV validation without changing the academic dataset.
- [ ] Connect approved publication classification, area trend generation, and area-specific university rank generation when the methodology is supplied. Get separate authorization before applying generated values.
- [ ] Verify the positive publication-history case against Oracle once an eligible classification exists.
- [ ] Administrator mutation controls, portal-triggered collection and imports, institutional single sign-on, and self-service password recovery remain unavailable. The portal supports administrator browsing, review, and local CSV validation.
- [ ] Remove remaining illustrative copy and retirement-only screen templates where the application has no equivalent approved data or feature. The browser suite covers named scenarios and does not constitute an exhaustive check of every control.

Routine use of registration and personalization against Oracle requires an explicit operating decision to enable application writes. The completed test approval covered only the dedicated test records.
