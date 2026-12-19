# Final web implementation report

Date: 2026-11-27. **The web application and Oracle integration are not complete.** No live Oracle connection or SQL execution was possible. This report distinguishes implemented design-based reads from verified mock functionality and unfinished independent work. See `final-implementation-checklist.md` and `AGHA-ORACLE-INTEGRATION.md`.

## Implemented in this task

- Extracted all paragraphs and 15 attribute tables from `Research Companion-Logical Design V2.docx` to `backend/data/logical-design-v2.json`; the source document was not modified. The extraction includes each documented type, constraint and description.
- Added parameterized, bounded Oracle academic catalog, ID lookup, grouped search, selected related-page queries, selected filters and allowed sorting. IDs are selected with `TO_CHAR`, validated as decimal strings and bound through `TO_NUMBER`; no account email or password hash is returned by the academic catalog. The provisional discovery rule requires a profile URL or an authorship link. Some filters and sort options explicitly return unavailable or invalid, and legacy unpaged relationships remain unavailable in Oracle mode.
- Added Oracle dashboard totals, known/unknown publication citations and yearly publication counts; provisional recommendation candidate reads based on explicit area associations; and separate `SCHOLARS`/`ADMIN` account lookups with prefixed subjects. Scraped-only records cannot authenticate. All SQL requires physical schema verification and live testing.
- Added a transaction helper that rejects Oracle writes unless `ORACLE_WRITES_ENABLED=true`, commits on success and rolls back and releases the connection on failure. Prepared scholar/preference write methods are not exposed through Oracle endpoints and were not executed. They need ownership, duplicate and profile-claiming review before any use.
- Added separate `/auth/admin/login`; regular registration cannot choose a role. Mock user interests and favourite researchers/publications now use authenticated, owner-derived backend state; duplicate adds are idempotent and invalid fixture IDs are rejected. State is in memory and resets when the User Service stops. Existing React controls now use these endpoints, with an error/retry notice for preference loading.
- Replaced the analytics activity charts with paginated ranking responses and changed the dashboard researcher preview to request four records; unsupported chart metrics show unavailable. Other design-derived sections remain.
- Added `scripts/check-logical-schema.cjs` for a preliminary machine-readable current-schema comparison. Its offline fixture test passes. It cannot fully establish FK target columns, constraint expressions, all privilege requirements, timestamp precision, version or SQL compatibility; the existing read-only SQL inspection script remains necessary.

## Logical entities and repository coverage

| Logical entity | Current coverage | Status |
| --- | --- | --- |
| HEIS | Catalog/detail/related; candidate university reads | ORACLE REPOSITORY IMPLEMENTED FROM LOGICAL DESIGN; LIVE ORACLE EXECUTION PENDING |
| SCHOLARS | Discovery/catalog and separate scholar authentication reads | ORACLE REPOSITORY IMPLEMENTED FROM LOGICAL DESIGN; LIVE ORACLE EXECUTION PENDING |
| PUBLICATIONS | Catalog/detail/related, year totals and candidate reads | ORACLE REPOSITORY IMPLEMENTED FROM LOGICAL DESIGN; LIVE ORACLE EXECUTION PENDING |
| SCHOLAR_PUBLICATIONS | Bound authorship filters and related reads, profile eligibility | ORACLE REPOSITORY IMPLEMENTED FROM LOGICAL DESIGN; LIVE ORACLE EXECUTION PENDING |
| ADMIN | Separate account read and token subject | ORACLE REPOSITORY IMPLEMENTED FROM LOGICAL DESIGN; LIVE ORACLE EXECUTION PENDING |
| RESEARCH_AREAS | Catalog and recommendation area lookup | ORACLE REPOSITORY IMPLEMENTED FROM LOGICAL DESIGN; LIVE ORACLE EXECUTION PENDING |
| SCHOLAR_RESEARCH_AREAS | Batched scholar associations, related pages and recommendation candidate checks | ORACLE REPOSITORY IMPLEMENTED FROM LOGICAL DESIGN; LIVE ORACLE EXECUTION PENDING |
| RESEARCH_TREND | No stored-period repository wired | FAILED OR NOT VERIFIED |
| AREA_HEIS_RANKING | No stored rankings repository wired | FAILED OR NOT VERIFIED |
| RECOMMENDED_SCHOLARS | No history repository or authenticated write endpoint | FAILED OR NOT VERIFIED |
| RECOMMENDED_PUBLICATIONS | No history repository or authenticated write endpoint | FAILED OR NOT VERIFIED |
| RECOMMENDED_HEIS | No history repository or authenticated write endpoint | FAILED OR NOT VERIFIED |
| RESEARCH_INTERESTS | Mock backend verified; Oracle write code prepared but unconnected, no Oracle read | COMPLETE AND VERIFIED IN MOCK MODE; ORACLE FAILED OR NOT VERIFIED |
| FAVOURITE_SCHOLARS | Mock backend verified; Oracle write code prepared but unconnected, no Oracle read | COMPLETE AND VERIFIED IN MOCK MODE; ORACLE FAILED OR NOT VERIFIED |
| FAVOURITE_PUBLICATIONS | Mock backend verified; Oracle write code prepared but unconnected, no Oracle read | COMPLETE AND VERIFIED IN MOCK MODE; ORACLE FAILED OR NOT VERIFIED |

Oracle reads do not silently substitute mock fixtures. Oracle readiness remains false while dependent service functionality is incomplete. SQL uses `OFFSET ... FETCH` and identity-era features requiring version verification. Authentication registration and preference operations in Oracle mode still report unavailable. The preliminary schema comparison is not a substitute for checking physical constraints, privileges or application SQL.

## API and frontend coverage

All paths use `/api/v1`. Existing API groups include `health`, `catalog/:type`, `catalog/:type/:id`, `catalog/:type/:id/:related/page`, `search`, `dashboard/overview`, `analytics/research-trends`, `analytics/:type/:id`, `rankings/:type`, `compare/:type`, `recommendations/:type`, `auth/register`, `auth/login`, `auth/me`, `admin/access` and `admin/overview`. Added `POST auth/admin/login`; `GET users/me/preferences`; and `POST`/`DELETE users/me/preferences/:kind/:entityId` for `interests`, `researchers`, `publications`. These preference routes use authenticated identity, never a client-provided owner. Oracle mode does not yet implement those routes.

| Pages | API and verification | Remaining limitations |
| --- | --- | --- |
| Home, researchers, publications, universities, areas, search and details | Existing catalog/search endpoints; browser covered home, researcher list/filter/detail, publication and university lists, university and area details and search | Not all filters, pages and detail relationships were browser-tested; some academic content remains illustrative. |
| Rankings and comparisons | Existing ranking/compare APIs; browser checked both types | Oracle ranking, comparisons and many page controls remain unimplemented or unverified. |
| Dashboard and analytics | Existing overview and yearly trend APIs; dashboard visited in browser | Static design-derived analytics sections remain; activity charts use ranking responses and dashboard researcher cards request four records. Dynamic values are not fully audited. |
| Recommendations | Provisional association API; browser exercised three categories and explanations | Not academically evaluated; history and full error/large-data journeys are incomplete. Oracle candidate SQL is unexecuted. |
| Registration, login, profile, logout and admin | Auth and admin APIs; browser exercised registration, profile, logout, denial and development admin login | Accounts are temporary in mock mode. Oracle registration/profile changes and complete admin features are not implemented. |
| Interests and favourites | New authenticated preference API; browser saved an interest and added/removed researcher and publication favourites | Browser interest removal and every error/race case were not exercised; concurrent preference responses may need coordination. Oracle persistence is incomplete. |

## Verification and limitations

- Backend `npm ci`: PASS (npm reported 3 moderate vulnerabilities); frontend `npm ci`: PASS (npm reported 0 vulnerabilities). Backend `npm run lint`: PASS; `npm test`: PASS, 10 suites and 40 tests; `npm run build`: PASS for all five applications; `npm run test:e2e`: PASS with actual gateway/TCP operations, authenticated preference add/remove, admin denial/login, token rejection, independent service failure/recovery and readiness checks. Oracle tests use driver/response mocks only. An earlier run failed because the old throttling test counted the now-separate admin route; its assertion was corrected to test the same five-request scholar-route limit.
- Frontend `npm run lint`, `npm test` and `npm run build`: PASS; 6 test files and 34 tests. Playwright `npm run test:browser`: PASS, 18 tests, plus a later focused dashboard/analytics request test (1 passed) after the chart changes. Tests use installed Windows Chrome. Browser network assertions checked that home avoids catalog preloads and the researcher list fetches its own page. The browser request failure/retry test intercepts a request rather than stopping the actual service; real process failures were checked in backend integration.
- Researcher layout checked at 390, 768, 1024, 1280 and 1440px for heading/results and document overflow; login and recommendations at 390 and 1024px after interactive load. Other pages, clipping and overlaps are not fully audited. Browser testing did not cover all requested user journeys or a synthetic >100-record frontend dataset. The researcher fixture pagination unit test does cover more than 100 records.
- Oracle connectivity, physical schema verification, live queries and writes: LIVE ORACLE EXECUTION PENDING. No remote connection was attempted and no Oracle schema or records were changed. `check-logical-schema.cjs` was exercised with controlled fixture metadata only.
- Recommendation scores, relevance judgments and academic validation are BLOCKED BY MISSING REQUIREMENTS. The available baseline uses explicit associations and name ordering; it is not an approved academic ranking or a machine-learning claim.
- Independently fixable work remains: complete Oracle repositories and safe integration; remove remaining first-page preview consumers in legacy/admin components; replace/qualify all unsupported academic values and charts; finish all UI controls and error states; complete browser and responsive verification; implement recommendation history; improve concurrency handling. Do not describe this as a complete application or ready for live Oracle handover.

## Git, backup, setup and assumptions

Branch `feature/google-scholar-scraper` has untracked `backend/`, `frontend/`, `research_area_reviews.csv`, and `Research Companion-Logical Design V2.docx`. No staging, commit or push occurred. Actual `.env`, node_modules, builds and the suggested schema report are ignored. An additional source backup excluding credentials, dependencies and generated artifacts is at `C:\Users\Muhammad Aamir\.codex\backups\research-companion-before-logical-v2-20261127-140044.zip`; earlier backup was preserved. Review `git status --short --untracked-files=all`, then `git add --dry-run -- backend frontend`; inspect the files and secrets before any `git add -- backend frontend`. Do not stage unrelated CSV or the design document without review.

After clean installs, `npm run start:dev` started all five applications and `/api/v1/health/ready` returned ready in mock mode; `npm run dev` served the frontend.

Mock startup: in `backend`, run `npm ci`, copy `.env.example` to `.env` only if absent, configure `DATA_MODE=mock`, `NODE_ENV=development` and a private 32+ character `JWT_SECRET`, then `npm run start:dev`. In `frontend`, run `npm ci` and `npm run dev`; visit http://localhost:5173. Swagger is http://localhost:3000/api/docs. Optional development administrator credentials are local configuration only. Agha's setup and verification steps are in `AGHA-ORACLE-INTEGRATION.md`.
