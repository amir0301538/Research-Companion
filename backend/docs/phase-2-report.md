# Phase 2 handover report

## 1. Executive summary

Phase 2 is **partially implemented**, not complete. The existing Nest monorepo now includes an independent Analytics service, expanded mock academic catalog and search, fixture-based dashboard metrics, rankings and comparisons, plus partial React integration. Build, lint, unit tests and a three-process integration test passed. The actual Oracle schema and connection remain unverified; no schema-dependent SQL exists. Frontend discovery still filters and paginates a bounded fetched catalog locally, several design-derived page sections remain static, and the full requested browser journey suite has not been completed. Do not call this production-ready or full Phase 2 completion.

## 2. Phase 1 verification

Two apps, ConfigModule, TCP, shared contracts, Oracle pool lifecycle, health/readiness, Swagger and mock university pilot existed. Baseline backend build and lint passed; 2 Jest suites/9 tests passed. Frontend lint/build passed and 5 Vitest files/31 tests passed. The Phase 1 pilot and connection code remain; gateway readiness now also requires Analytics. No authoritative Oracle metadata was found. The ERD listing is not live-schema evidence. The pre-change audit is `phase-2-initial-audit.md`.

## 3. Actual technology stack

Node 24.16.0, npm 11.13.0, NestJS 11.2.12, TypeScript 5.9.3, node-oracledb 26.0.0; React 19, Vite 8, JavaScript, Tailwind 4, React Router 7, Redux Toolkit and Axios. Existing dependencies and lockfiles were preserved; no new runtime dependencies were installed. Nest CLI/Jest/Supertest remain in the backend. `npm audit` in Phase 1 reported three moderate development-chain findings; no forced upgrade was applied.

## 4. Relevant actual folder structure

```text
backend/
  apps/api-gateway/src/{main,app.module,api.controller,academic-client.service,analytics-client.service,phase2.controller}.ts
  apps/academic-service/src/{main,app.module,academic.controller,academic.service,catalog.controller,catalog.service}.ts
  apps/analytics-service/src/{main,app.module,analytics.controller,analytics.service}.ts
  libs/{config,contracts,database}/src/   data/mock/{researchers,publications,universities,researchAreas}.json
  scripts/{db-check.cjs,oracle-schema-inspection.sql}
  test/{foundation,oracle,phase2}.spec.ts  test/cross-process.cjs
  docs/  .env.example  nest-cli.json  package.json  package-lock.json  README.md
frontend/
  src/{pages,components,hooks,services,redux,routes,data/mock}/
  src/components/common/CatalogProvider.jsx  src/hooks/{CatalogContext.js,useCatalog.js}
  src/pages/Rankings/components/{MetricRanking,ComparisonPanel}.jsx
  src/pages/Dashboard/components/DashboardPageResearchAtAGlanceSection.jsx
  .env.example  package.json  package-lock.json  README.md
```

Generated directories are omitted. Existing Phase 1 historical reports were retained.

## 5. Updated system architecture

```mermaid
flowchart LR
 F[React frontend] -->|HTTP| G[Gateway :3000]
 G -->|TCP| A[Academic :4001]
 G -->|TCP| N[Analytics :4002]
 A --> M[Shared mock fixture files]
 N --> M
 A -->|Oracle mode health| P[Oracle pool]
 P --> O[(Existing Oracle)]
 A --> X[Oracle mapping pending]
 N --> X
```

```mermaid
sequenceDiagram
 participant F as React
 participant G as Gateway
 participant A as Academic or Analytics
 participant R as Repository/data
 F->>G: HTTP GET
 G->>G: Validate and apply timeout
 G->>A: TCP request
 A->>R: Read fixture in mock mode
 R-->>A: Matching data
 A-->>G: Result or structured error
 G-->>F: JSON or sanitized HTTP error
 Note over A,R: Oracle mode returns pending schema for academic/analytics data
```

Academic owns academic access; Analytics independently calculates from the same bundled fixtures. Neither imports another app's implementation. No unverified Oracle table is accessed. Shared database access for future analytics has not been selected: Oracle aggregation design awaits actual schema and data volume. Gateway never owns a pool.

## 6. Microservice inventory

| App | Entry / default host and port | Transport / responsibilities | Dependencies / command | Status |
|---|---|---|---|---|
| api-gateway | `apps/api-gateway/src/main.ts`, 127.0.0.1:3000 | HTTP; validation, Swagger, routing, timeouts | TCP clients; `npm run start:gateway` | Mock tested |
| academic-service | `apps/academic-service/src/main.ts`, 127.0.0.1:4001 | TCP; health, catalog, relations and search; owns Oracle pool | config/contracts/database; `npm run start:academic` | Mock tested; Oracle mapping pending |
| analytics-service | `apps/analytics-service/src/main.ts`, 127.0.0.1:4002 | TCP; health, overview, trends, rankings, entity metrics and comparisons | config/contracts, fixture files; `npm run start:analytics` | Mock tested; Oracle mapping pending |

## 7. Module inventory

The implementation uses a compact controller/service organization, not one Nest module per entity. Academic `catalog.controller.ts` and `catalog.service.ts` implement list/detail/related/search over centralized JSON fixtures; DTOs are `libs/contracts/src/phase2.ts`. `academic.controller.ts` and `academic.service.ts` preserve health and the Phase 1 university repository. Oracle data operations are guarded pending schema. Analytics `analytics.controller.ts` and `analytics.service.ts` implement health, dashboard, years, metrics, ranking and comparison over the same fixture files, guarded in Oracle mode. Gateway `phase2.controller.ts` forwards to `AcademicClient` or `AnalyticsClient`. Unit and cross-process test coverage is summarized in section 22. Separate feature modules and dedicated Oracle repositories remain future work.

## 8. API endpoint inventory

All routes are GET under `/api/v1`. Full input/filter matrix and examples: [phase-2-api-reference.md](phase-2-api-reference.md).

| Endpoint | Gateway / service | Pattern | Contract | Mock / Oracle / test |
|---|---|---|---|---|
| `/health`, `/health/academic`, `/health/analytics`, `/health/ready` | ApiController / Phase2Controller; both | `academic.health.*`, `analytics.health` | health/readiness objects | Mock tested; Oracle pending |
| `/universities` | ApiController / Academic | `academic.universities.list` | `limit`, array | Phase 1 mock tested; Oracle pending |
| `/catalog/:type` | Phase2Controller / Academic | `academic.catalog.list` | validated query, paginated `{data,pagination,source}` | mock tested; Oracle pending |
| `/catalog/:type/:id` | Phase2Controller / Academic | `academic.catalog.detail` | entity or 404 | mock tested for missing; Oracle pending |
| `/catalog/:type/:id/:related` | Phase2Controller / Academic | `academic.catalog.related` | validated relation, array | unit tested; Oracle pending |
| `/search` | Phase2Controller / Academic | `academic.search` | q/page/limit; grouped paginated results | implemented; no browser API search test; Oracle pending |
| `/dashboard/overview` | Phase2Controller / Analytics | `analytics.dashboard` | counts and coverage | cross-process and browser; Oracle pending |
| `/analytics/research-trends` | Phase2Controller / Analytics | `analytics.trends` | recorded years, unknown count, null historical citations | implemented; Oracle pending |
| `/analytics/:type/:id` | Phase2Controller / Analytics | `analytics.entity.metrics` | researcher/university metrics | unit through comparison; Oracle pending |
| `/rankings/:type` | Phase2Controller / Analytics | `analytics.ranking` | metric/filter/page, ranks | cross-process/browser; Oracle pending |
| `/compare/:type` | Phase2Controller / Analytics | `analytics.comparison` | 2–4 unique IDs and metric summaries | unit/cross-process/browser; Oracle pending |

For example, `/catalog/researchers?universityId=hamdard&limit=1` returns one illustrative Umar Khan record, pagination total 1 and `source: "mock"`. `/dashboard/overview` returns 4 researchers, 4 publications, 4 universities and 12 research areas. These are synthetic fixture observations, not actual Oracle results.

## 9. Microservice communication

Tokens are `ACADEMIC_CLIENT` and `ANALYTICS_CLIENT`; pattern constants are in `libs/contracts/src/index.ts` and `phase2.ts`. DTOs validate list, detail, related, ranking, metric and comparison payloads. Gateway and RPC boundaries validate; invalid parameters map to 400, missing records to 404, unavailable services to 503 and timeout to 504. `MICROSERVICE_TIMEOUT_MS` defaults to 5000. Gateway liveness is independent; readiness requires both downstream services. If Analytics is stopped, Academic endpoints still respond. Error messages are sanitized.

## 10. Oracle database schema verification

Verified owner, tables, columns, constraints, relationships, views and Oracle version: **none**. The design ERD was available, but not a live export. `oracle-schema-mapping.md` records missing evidence and `oracle-schema-requirements.md` explains safe metadata capture. The name RESEARCH_COMPANION remains unverified.

## 11. Oracle query implementation

No academic or analytics Oracle entity query is implemented; there are no verified table names, joins or binds. Phase 1 pool connectivity uses `SELECT 1 FROM DUAL` and metadata discovery uses USER_* and optional ALL_* views. All live execution is NOT RUN. See `oracle-query-catalog.md` and `libs/database/src/oracle.service.ts`. Oracle mode does not return mock results.

## 12. Academic functionality

Four entity types have mock list, detail and selected related-entity operations; global search groups results. List queries validate bounded pagination, stable sorting and supported filters with explicit rejections for unsupported combinations. IDs and relationships come from frontend-derived illustrative fixtures; all referenced researcher IDs and researcher area IDs were checked during fixture extraction. No complete multi-author model or all entity-specific dedicated endpoints exist. Frontend filters still operate locally over a fetched catalog, and Oracle pagination is not implemented.

## 13. Analytics implementation

Dashboard counts fixture entities. Citation summaries distinguish known total, known count and unknown count; missing values are not coerced to zero. Recorded publication-year counts omit unknown years and report their count. Entity analytics separate recorded researcher metrics from collected unique publication counts. University counts deduplicate fixture publication IDs. Historical citations are unavailable, and fixture attribution covers one researcher per publication only. All values are illustrative and fixture-scoped. Full formulas and limitations are in `analytics-and-ranking-methodology.md`.

## 14. Ranking methodology

Researcher rankings use recorded global citations, h-index or publication count; university rankings use collected publication count, collected researcher count or known publication-citation total. Competition ties, ID tie-breaks, null-last and null unranked values are implemented. Page positions are assigned before slicing. Area filtering is membership-based; global researcher metrics are not area-specific, and university area filtering supports researcher count only. This transparent metric ordering is an implementation choice, not an approved composite ranking. No area-specific influence score is calculated.

## 15. Comparison functionality

`/compare/researchers` and `/compare/universities` accept 2–4 unique comma-separated IDs; duplicate IDs yield 400 and missing entities 404. The UI allows up to three selections through the existing Redux slice. The response contains entity metrics, collected counts, citation coverage and yearly series, without a winner. Unit, HTTP and browser checks passed for representative researcher comparisons. Chart-specific comparisons and broader test cases remain.

## 16. Frontend integration inventory

| Page/group | Source before → now | API / state | Loading/error / test | Status |
|---|---|---|---|---|
| Researcher, publication, university and area lists/details | local catalog → API-fetched catalog | `/catalog/:type`; existing local filtering/relations | provider loading/error/retry; researcher list and area detail observed | PARTIAL; no route-specific detail fetch or server paging |
| Search | local catalog → grouped search API | `/search`, 250 ms debounce and request cancellation | loading/error/retry; full search journey not tested | PARTIAL: first 20 results per group |
| Dashboard | local/static → API catalog plus overview | `/dashboard/overview` | local loading/error/retry; browser counts observed | PARTIAL; other sections remain static/demo |
| Rankings | placeholders → metric ranking plus existing placeholders | `/rankings/:type` | loading/error/retry; researcher ranking observed | PARTIAL; area influence unavailable |
| Comparison | local records → API metric summaries | `/compare/:type`, existing Redux selection | loading/error/retry; 2-researcher comparison observed | PARTIAL |
| Analytics/trends | local data/design sections → API catalog for shared components | catalog only; trends API not wired to every chart | provider state; charts not fully verified | PARTIAL |
| Auth, profile, favourites, recommendations, admin | local demo → local demo | existing Redux/local data | original behavior | DEFERRED / not security |

## 17. Frontend modifications

Added `CatalogProvider`, `CatalogContext`, `MetricRanking`; changed `App.jsx`, `useCatalog`, `SearchPage`, dashboard glance, ranking comparison/containers, `.env.example` and selected legacy text with incorrect hardcoded totals. No Redux slice or route was changed. UI structure and design were mostly retained, with added loading/error/retry and metric ranking sections. Static detail/dashboard text and frontend-specific demo data remain. `frontend-integration-report.md` inventories these limitations.

## 18. Mock and Oracle modes

`DATA_MODE=mock` selects deterministic backend fixtures; both services use the same files. `DATA_MODE=oracle` requires Academic credentials and an Oracle pool, while Analytics starts without its own pool and both services mark data mappings pending. There is no silent fallback. The frontend defaults to API mode; explicit `VITE_DATA_SOURCE=frontend-demo` uses the original local catalog, although dashboard/ranking/comparison components still require the backend. No frontend source change is needed to switch backend mode, but Oracle pages cannot work until schema-backed repositories exist.

## 19. Environment variables

| Variable | Default | Purpose / service / mode |
|---|---|---|
| NODE_ENV | development | environment label, both/all |
| API_GATEWAY_HOST / API_GATEWAY_PORT | 127.0.0.1 / 3000 | gateway bind, all modes |
| API_PREFIX | api/v1 | gateway route prefix |
| FRONTEND_ORIGIN | http://localhost:5173 | gateway CORS |
| ACADEMIC_SERVICE_HOST / PORT | 127.0.0.1 / 4001 | TCP bind/target, both |
| ANALYTICS_SERVICE_HOST / PORT | 127.0.0.1 / 4002 | TCP bind/target, gateway and Analytics |
| MICROSERVICE_TIMEOUT_MS | 5000 | gateway timeout |
| DATA_MODE | mock | mock or oracle; all services |
| ORACLE_USER / PASSWORD / CONNECT_STRING | empty | Academic Oracle mode required; do not commit |
| ORACLE_POOL_MIN / MAX / INCREMENT | 1 / 4 / 1 | Academic Oracle pool |
| VITE_API_BASE_URL | http://localhost:3000/api/v1 | frontend gateway URL |
| VITE_DATA_SOURCE | api | `api` or explicit `frontend-demo` for catalog |

The complete actual backend variable names use `ACADEMIC_SERVICE_HOST`, `ACADEMIC_SERVICE_PORT`, `ANALYTICS_SERVICE_HOST`, `ANALYTICS_SERVICE_PORT`, `ORACLE_PASSWORD`, `ORACLE_CONNECT_STRING`, `ORACLE_POOL_MIN`, `ORACLE_POOL_MAX`, and `ORACLE_POOL_INCREMENT`. Defaults are optional except Oracle credentials in Academic Oracle mode. `.env` is ignored; examples are sanitized.

## 20. Exact development commands

```powershell
cd 'C:\Users\Muhammad Aamir\Desktop\FYP\Project\backend'
npm ci
Copy-Item .env.example .env
npm run start:dev
# Alternatively, in separate terminals:
npm run start:gateway
npm run start:academic
npm run start:analytics
# In a separate terminal:
cd 'C:\Users\Muhammad Aamir\Desktop\FYP\Project\frontend'
npm ci
npm run dev
Start-Process 'http://localhost:3000/api/docs'
# Backend directory:
npm run build
npm run lint
npm test
npm run test:e2e
npm run db:check
# Frontend directory:
npm run lint
npm test
npm run build
```

Run `db:check` only after privately configuring Oracle mode. The separate-service commands are alternatives and require separate terminals; test:e2e requires built apps and free ports 31347, 41347 and 41348. If port 5173 is in use, use another port and set `FRONTEND_ORIGIN` to its exact browser origin.

## 21. Collaborator setup

Pull the reviewed committed branch, install backend dependencies, copy the example environment, set local Oracle credentials and connect string privately, run `npm run db:check`, then start services and frontend. Execute the metadata script with the verified schema owner in SQL Developer, export sanitized definitions only, and supply Oracle version and sanitized test results. The current Oracle-mode catalog and analytics intentionally return unavailable, so actual Oracle-backed page tests and repository verification are blocked until schema-backed code exists. Exact steps are in `collaborator-oracle-verification.md`.

## 22. Actual testing results

| Test | Command / expected | Actual | Status |
|---|---|---|---|
| Baseline backend | build/lint/test | build/lint pass; 2 suites, 9 tests | PASS |
| Baseline frontend | lint/test/build | pass; 5 files, 31 tests | PASS |
| Backend Phase 2 | `npm run build`, `npm run lint`, `npm test` | three apps build; lint pass; 3 suites, 15 tests | PASS |
| Cross-process | `npm run test:e2e` | three actual processes; APIs, independent failure/recovery pass | PASS |
| Analytics correctness | `npm test` | fixture counts, citations, rankings and comparison assertions pass | PASS |
| Frontend checks | lint/test/build | pass; 5 files, 31 tests; final text corrections followed by lint/build | PASS |
| Browser | localhost:5173 | list, dashboard, ranking, comparison, area detail and failure/retry observed | PARTIAL |
| Other requested browser journeys, responsive and console checks | not executed | not established | NOT RUN |
| Oracle connectivity / actual SQL | collaborator-side check | no connection or verified schema available | BLOCKED |

Detailed commands, caveats and initial compilation fix are recorded in `phase-2-testing-report.md`. No mocked test is reported as a live Oracle test.

## 23. Git and collaboration status

Root is an existing Git repository with remote `origin`; `backend/`, `frontend/`, and `research_area_reviews.csv` were already untracked at inspection. Backend and frontend work remains uncommitted; there was no commit or push. Secret `.env` files are ignored; sanitized examples and existing lockfiles are present. Because both directories are untracked, review the full files carefully before adding them; coordinate with collaborators to avoid divergent frontend/backend histories and lockfile conflicts.

## 24. Architecture decisions

Academic retrieval and Analytics calculations run in separate TCP apps. Shared fixtures make demonstration calculations reproducible without duplicating source data. Analytics avoids fetching whole Oracle tables through Academic; its real data access strategy awaits verified schema and performance requirements. No speculative SQL or schema changes were introduced. The gateway forwards and sanitizes errors. The React provider minimizes changes to the existing design, but bounded eager catalog loading and local filtering are temporary compromises. Transparent single-metric ranking replaces no approved influence algorithm; area-specific influence remains unavailable.

## 25. Known issues and technical debt

- No verified Oracle schema/version, live connection, entity SQL or Oracle-backed frontend pages.
- The fixture represents four researchers and four publications, not the full source corpus; multi-author and cross-university publication attribution are not modeled.
- Frontend fetches at most 100 records per entity and fails above that limit; detail, search, filtering and pagination are not yet individually API-driven.
- Some old detail and dashboard text contains unverified counts, taxonomy IDs, pipeline/synchronization claims and placeholders. Browser inspection confirmed this on the area detail screen. These must be removed or replaced with verified data.
- Some dashboard/analytics charts, area-specific influence ranking and all requested browser journeys remain unfinished. Search displays only the first 20 results per group. The selected frontend-demo catalog does not make dashboard/ranking/comparison/search independent of backend.
- Service transport lacks production authentication/encryption; CORS, Swagger and timeout settings are development defaults. No real user authorization exists.
- Competition ranking and university citation sums use incomplete illustrative data; null coverage is exposed and rankings must not be presented as comprehensive.
- Unit coverage is representative, not exhaustive; Oracle integration, accessibility/responsive and console/network checks remain unverified.

## 26. Phase 2 completion matrix

| Area | Status | Evidence / remaining work |
|---|---|---|
| Gateway, TCP, mock readiness | COMPLETE AND VERIFIED | three-process mock test |
| Researchers/publications/universities/areas | PARTIALLY IMPLEMENTED | mock generic list/detail/selected relations; Oracle unavailable, richer behavior pending |
| Search/filter/sort/pagination | PARTIALLY IMPLEMENTED | backend mock API; frontend mostly local, bounded to 100 |
| Dashboard, trends, entity analytics | PARTIALLY IMPLEMENTED | fixture overview, years and selected metrics; many charts/area metrics not integrated |
| Rankings/comparisons | PARTIALLY IMPLEMENTED | metric-based mock APIs/UI; area-specific rankings and comprehensive validation pending |
| Oracle repositories and real integration | BLOCKED | metadata and local access unavailable |
| Frontend academic/analytics integration | PARTIALLY IMPLEMENTED | shared API catalog and selected components; legacy static content remains |
| Browser verification | PARTIALLY IMPLEMENTED | representative screens and recovery observed; full journeys not run |
| Recommendations, user service, authentication, admin writes | DEFERRED TO PHASE 3 | intentionally unchanged |

## 27. Phase 3 readiness

The transport, mock catalog, basic metrics and validated contracts are useful foundations, but Phase 2 gaps and real Oracle verification should be resolved before relying on them for recommendations, user features or authorization. Research-area recommendation evidence is especially limited because mock publication-area assignments are null. Authentication and admin screens are demonstrations, not security boundaries. Required inputs include verified schema, citation and authorship semantics, agreed recommendation evaluation and user/access requirements.

## 28. Recommended Phase 3 implementation order

First finish Phase 2 frontend/server pagination, remove misleading static content, obtain sanitized Oracle schema and verify read-only repositories against the collaborator's database. Agree identity, privacy and role requirements; then implement user/authentication and authorization, followed by evidence-based research-area recommendations and explanations with reproducible evaluation. Administrative writes require separate review, explicit authorization and a verified schema. No Phase 3 features were implemented here.
