# Phase 2.1 implementation report

## Executive summary

**Phase 2.1 remains partially complete.** The four catalog card collections now request bounded server-side mock pages with supported filtering and sorting, detail pages request their entity by ID, and several related-record components use the Academic API. Grouped global search now accepts a type and page. The dashboard's publication-year panel uses the Analytics API rather than a design-derived timeline. The Oracle handover metadata script now lists foreign-key column pairs and routine names. Build, lint, representative tests and a three-process mock integration test pass. Oracle connectivity, schema and entity SQL are not verified. Significant independent frontend work remains, especially removing the eager 100-record provider and replacing legacy static academic claims/charts.

## Previous Phase 2 gaps

| Gap | Status and evidence |
|---|---|
| Browser-side catalog cards | Partially resolved: `CatalogCollection` uses server pages, sort and supported filters. `CatalogProvider` still eagerly requests up to 100 of each entity for other components and blocks larger catalogs. Some result counts elsewhere still use local data. |
| Search first page only | Partially resolved: entity type, page and next/previous now sent to `/search`; all-type mode uses the same page for each group. Full journeys and edge cases need more browser testing. |
| Detail/related use fetched catalog | Partially resolved: details and `RelatedRecords` call Academic endpoints; some other page sections still derive from provider data or static text. Related endpoint returns an unpaged array. |
| Static charts and metrics | Partially resolved: dashboard recorded-year list is API-driven; many other charts, metrics, badges and claims remain design-derived. |
| Oracle integration | Blocked: no authoritative live schema, access or version. No speculative SQL was added. |
| Browser journeys | Partial: researcher university filter and detail/related content, typed university search and dashboard years observed; full requested suite remains NOT RUN. |

## Implementation details

- Gateway search DTO now accepts the optional entity type, page and limit. Existing routes and service boundaries are retained.
- Academic `CatalogService` handles multi-university and status filters, citation/h-index/publication ranges, publication venue, missing-value options, and validated sort choices. University area filtering uses the fixture's explicit `areaIds`; it is not a verified database relationship. Unsupported entity/filter combinations and reversed ranges are rejected. Existing related-record API gained researcher-to-university support.
- Shared contracts contain runtime-validated filter fields and a dedicated `SearchQuery`. No new Oracle entity repository or schema-dependent SQL exists. Analytics formulas and Redux slices were not changed.
- Frontend `catalogQuery.js` maps existing controls to API parameters; `CatalogCollection` requests server pages and uses response metadata. Search and catalog requests debounce and cancel obsolete requests. PageController requests entity details by route ID, and `RelatedRecords` fetches supported relationships. Explicit `frontend-demo` mode retains the old local catalog behavior for the list component.
- Dashboard `DashboardPageResearchAnalyticsOverviewSection.jsx` retrieves recorded publication-year counts and reports unknown years; area publication statistics remain unavailable. No fabricated historical citation series is shown there.
- Oracle metadata changes are read-only. `.gitignore` excludes the suggested local metadata output. No actual `.env` was overwritten, no dependencies installed and no database objects changed.

## Frontend integration matrix

| Page / route | Endpoint | Server pagination / filters | Dynamic status / browser result | Remaining limitations |
|---|---|---|---|---|
| Researchers `/researchers` | `/catalog/researchers` | Cards: yes; q, areas, universities, status, metrics, sorting | Air filter visibly returned one record | Other counts and provider are still local/eager; larger sets blocked by provider |
| Researcher detail `/researchers/:id` | `/catalog/researchers/:id`, related endpoints | Detail yes; related array unpaged | Mansoor detail, areas and publication observed | Static counts, citation trajectory and verification/sync text remain |
| Publications `/publications`, `/publications/:id` | `/catalog/publications`, detail/related | Cards: yes; year, venue, researcher, university, area, citations, sort | Build and unit mapping pass; full browser journey NOT RUN | Provider cap; legacy text and some detail sections remain |
| Universities `/universities`, `/universities/:id` | `/catalog/universities`, detail/related | Cards: yes; q, area and supported sort | Build pass; full browser journey NOT RUN | Provider cap; legacy metrics/chart sections remain |
| Research areas `/research-areas`, `/research-areas/:id` | `/catalog/research-areas`, detail/related | Cards: yes; q and sort | Build pass; prior phase area page observed | Interest-only filter explicitly unavailable via API; static taxonomy and metrics remain |
| Global search `/search` | `/search` | type, q, page, limit | University-only search visibly returned four results | Multi-group paging is shared; full navigation and back/forward NOT RUN |
| Rankings `/rankings/*` | `/rankings/:type` | Existing metric ranking API pagination, area-membership filter for researchers | Previous phase checked researcher ranking | Legacy area-specific influence panels remain unavailable; full journeys NOT RUN |
| Comparisons | `/compare/:type` | 2–4 IDs API, UI selects up to 3 | Previous phase observed researcher comparison | University comparison and all charts NOT RUN in this phase |
| Dashboard `/dashboard` | `/dashboard/overview`, `/analytics/research-trends` | Not applicable | 2021–2023 counts and one unknown year observed | Other preview panels and text remain static |
| Analytics/trends | catalog and analytics endpoints | Partial | Build only | Several charts and figures remain design-derived; not verified |
| Auth, preferences, recommendations, administration | Local demo | Not applicable | Preserved | Phase 3; not authentication or authorization |

## API endpoint inventory

All routes are under `/api/v1` and mock-only for academic/analytics data until schema verification:

| GET | Query / response | Status |
|---|---|---|
| `/health`, `/health/academic`, `/health/analytics`, `/health/ready` | liveness and readiness objects | Cross-process tested |
| `/universities` | Phase 1 `limit`, plain array | Cross-process tested |
| `/catalog/:type` | q, page, limit, universityId(s), researchAreaId, researcherId, status, metric/year ranges, missing-value options, venue, sortBy/sortOrder; `{data,pagination,source}`; only valid combinations accepted | Unit tests and one browser filter; full HTTP filter matrix NOT RUN |
| `/catalog/:type/:id` | entity or 404 | Existing integration and researcher browser detail |
| `/catalog/:type/:id/:related` | related array | Unit test and researcher browser detail; pagination not implemented |
| `/search` | q, optional type, page, limit; grouped paginated objects | Unit test and university-only browser search |
| `/dashboard/overview`, `/analytics/research-trends`, `/analytics/:type/:id` | fixture counts, recorded years, entity metrics | Dashboard/year browser and unit tests; Oracle pending |
| `/rankings/:type`, `/compare/:type` | validated metric/filter/page or 2–4 IDs | Unit/integration tests; prior browser comparison |

`type` is one of researchers, publications, universities or research-areas. Empty results have total 0 and totalPages 0. Ranges use nonnegative integers where applicable and reject reversed bounds. Null values remain unknown unless the caller explicitly includes them in a filter. Unknown query keys are rejected by the global pipe. Search responses and rankings are mock demonstrations, not verified Oracle records.

## Static content audit

The review found remaining unverified text/graphics in `ResearcherDetailsPage.jsx`, `ResearcherDetailsPageAcademicOverviewSection.jsx` (synced/verified claims, hardcoded counts and citation trajectory), `UniversityDetailsPage.jsx` and its overview (sync/verified text and charts), `ResearchAreaDetailsPageSection1Section.jsx`, `ResearchAreaDetailsPageAboutArtificialIntelligenceSection.jsx` (178, taxonomy IDs, queue and example graph), `ResearchAreasPageSection1Section.jsx`, `UniversitiesPageSection1Section.jsx`, `UniversitiesPageExploreUniversityResearchPerformanceSection.jsx`, `TrendingAreasPage.jsx` and its trend/growth sections, `AnalyticsPage.jsx` and its Section2, coverage, institution activity, citation comparison, trend, explore and filter components. Several ranking screens retain area influence placeholders. They remain because the full screen-by-screen replacement and validation is unfinished, not because their data is verified. `phase-2.1-static-review-candidates.txt` records 115 grep matches for further review; it is a heuristic list, includes benign matches and is not an exhaustive manual audit. Do not treat these figures or historical graphics as real data.

## Oracle status

| Item | Status |
|---|---|
| Connection pool/configuration | Implemented in Phase 1, mock lifecycle tests only |
| Live schema metadata / owner / version | BLOCKED; no authoritative evidence found |
| SQL entity mapping | BLOCKED; no invented tables, relationships or queries |
| Live connectivity / query verification | NOT RUN; collaborator must run `npm run db:check` and metadata inspection locally |
| Real-data frontend integration | BLOCKED; Oracle-mode academic/analytics operations remain unavailable, with no fallback |

See `collaborator-oracle-verification.md`. The SQL script uses USER_* views and provides commented owner-filtered ALL_* alternatives. Its new queries have not been run against Oracle. The suggested local output is `backend/oracle-metadata-review.txt`, which is ignored; review and redact before sharing.

## Testing results

| Test | Command / actual result | Status |
|---|---|---|
| Baseline backend | `npm run build`, `npm run lint`, `npm test`: 3 suites, 15 tests passed | PASS |
| Baseline frontend | `npm run lint`, `npm test`, `npm run build`: 5 files, 31 tests passed | PASS |
| Updated backend build/lint | `npm run build`, `npm run lint`: three apps compile, lint passes | PASS |
| Updated backend unit | `npm test`: 3 suites, 20 tests passed, including range, empty page, search and competition ties | PASS |
| Updated three-process integration | `npm run test:e2e`: service communication, dependency failures and recovery passed | PASS |
| Updated frontend | `npm run lint`, `npm test`, `npm run build`: 6 files, 34 tests passed | PASS |
| Browser | Local browser: researcher Air filter, researcher detail/related records, typed university search, dashboard recorded-year panel | PASS for these observations only |
| All other requested journeys, visual regression, responsive, console/network audit, browser back/forward and isolated frontend failure/retry | Not exercised in this phase | NOT RUN |
| Live Oracle connection and SQL | No accessible authorized database | BLOCKED |

The pre-change test that expected university area filtering to be unsupported was updated to test an actually unsupported university year filter, since area filtering is now supported by the mock contract. No lint rule or test was disabled. Mock unit/integration tests are not live Oracle tests.

## Git status and changed files

At inspection and handover `backend/`, `frontend/`, and `research_area_reviews.csv` were untracked in the existing root repository. No nested Git repository was found. `git ls-files` found no tracked node_modules, dist, `.env` or dump files; `git check-ignore` confirmed actual backend and frontend `.env` files are ignored and examples are not. Existing lockfiles remain. No commit, push or history modification occurred.

Phase 2.1 touched: backend `libs/contracts/src/phase2.ts`, `apps/academic-service/src/catalog.service.ts`, `catalog.controller.ts`, `apps/api-gateway/src/phase2.controller.ts`, `scripts/oracle-schema-inspection.sql`, `test/phase2.spec.ts`, `.gitignore`, `docs/collaborator-oracle-verification.md`, and added `docs/phase-2.1-gap-analysis.md`, `docs/phase-2.1-report.md`, `docs/phase-2.1-static-review-candidates.txt`; frontend `src/hooks/useDiscovery.js`, `src/components/common/PageController.jsx`, `src/components/cards/CatalogCollection.jsx`, `RelatedRecords.jsx`, `src/services/catalogQuery.js`, `catalogQuery.test.js`, `src/pages/Search/SearchPage.jsx`, and dashboard `DashboardPageResearchAnalyticsOverviewSection.jsx`. Because both project folders are wholly untracked, review all files before staging.

## Known limitations and decisions

The API-backed card collection still sits beneath a global provider which eagerly requests four datasets and rejects more than 100 records per type. Thus the app as a whole is **not scalable server-side pagination** yet. Some `page.count()` labels still use the provider's local filtered data. Some frontend controls/options are not represented by API contracts; interest-based area filtering explicitly reports unavailable. Related lists lack pagination, some static select options and charts are not data-driven, and mock details contain design-derived claims. The global provider also prevents granular service-specific error handling when Academic is down; all-type search paging uses one page number. Browser verification of the complete requested journeys and responsive/console behavior remains unfinished. The fixtures do not model verified multi-author publications or publication-area associations. Oracle mode was not live tested; recommended read-only privileges remain necessary. These are not reasons to treat Phase 2.1 as complete.

The choice to retain the provider temporarily preserved existing components and deferred demos, but creates the cap and local-data debt above. Unsupported research-area interest filtering is surfaced rather than silently ignored. Analytics continues transparent single-metric competition ranking; no composite score is introduced. The dashboard's available publication years are shown as sample counts rather than inferred citation history.

## Phase 3 readiness

Mock-mode foundation: **partially ready**, with frontend integration and static-data cleanup outstanding. Actual Oracle integration: **not ready**. Recommendation-related database relationships: **not verified**. User-related database structures: **not available/verified**. Required frontend functionality: **not fully integrated**. Resolve these gaps and obtain collaborator metadata before declaring Phase 3 ready; no Phase 3 service or feature was started.
