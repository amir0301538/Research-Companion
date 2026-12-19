# Research Companion system checkpoint

27 November 2026

**Live Oracle schema verified. Full application acceptance is pending.** Read-only SQL ran successfully in SQL Developer against Oracle AI Database 26ai Free `23.26.3.0.0`. The NestJS application still needs a successful Oracle connection and full gateway and browser verification.

## Implemented

- Preserved React, Redux and Vite, the NestJS HTTP gateway, and the Academic, Analytics, Recommendation, and User TCP microservices. Oracle queries remain in service repositories.
- Verified all 15 Logical Design V2 entities, their relevant key relationships, and live aggregate coverage. The dataset has four eligible scholars, four universities, 178 publications, and 13 research areas. No publications have area assignments. The stored trend and area-ranking tables are empty.
- Added bound Oracle catalog filters and the legacy catalog adapters, Oracle metrics, rankings, comparisons, stored periods, and schema-aware health checks.
- Connected Oracle registration, research interest, and favourite operations to the existing authenticated routes. The application write flag remains disabled. No existing academic or account data was written.
- Wired landing counts, global search, and recorded trend and ranking panels. Replaced misleading landing values and fixed icon overflow. Preserved the ticker and carousel.

## Verification

| Check | Result |
| --- | --- |
| Builds and lint | Backend and frontend passed. |
| Backend unit and driver-double tests | 49 passed across 10 suites. |
| Frontend unit tests | 34 passed across 6 suites. |
| Live database | Schema and representative dashboard, ranking, comparison, association, and account-coverage reads succeeded through SQL Developer. |
| Pool access from NestJS | Blocked. TCP 1521 returned `EACCES`. At the last check, the private backend configuration still parsed without Oracle username, password, and connect string. |
| Five-process HTTP regression | The first mock readiness request returned `connect EACCES 127.0.0.1:31347`. Live Oracle service readiness remains unverified. |
| Live browser | Localhost navigation returned `ERR_NETWORK_ACCESS_DENIED`. |
| Isolated frontend browser checks | Landing rendered synthetic API totals at 1440, 1280, 1024, 768 and 390 pixels with no horizontal overflow. Search keyboard submission, retry, stored trend empty state, and stored area-ranking display passed. |
| Live write, login, and persistence tests | Pending. The live database has zero administrators and zero scholar rows with both email and password hash. No account was created or modified. |

The four reports include the Oracle mapping, endpoint inventory, and changed interface behavior. Pending requirements include full frontend control coverage, live Oracle-backed verification for all routes, authenticated recommendation history, approved profile updates, remaining admin data features, and live persistence and authorization tests. The current recommendation method uses explicit associations. Academic relevance accuracy and an influence formula have no confirmed evaluation in this task.

## Current startup and resume

The original private settings remain in mock mode. To resume Oracle validation, save the schema-owner username and password privately in the project backend `.env`, together with the configured endpoint `127.0.0.1:1521/freepdb1`. Leave writes disabled. Run the pool and schema check from regular Windows PowerShell.

```powershell
Set-Location -LiteralPath 'C:\Users\Computer House\Documents\Research companion FYP\Project\backend'
node scripts/check-logical-schema.cjs --physical > oracle-driver-metadata.log
```

Once this succeeds, set `DATA_MODE=oracle` and `ORACLE_WRITES_ENABLED=false` in the private backend file. Start the services from two normal PowerShell terminals.

```powershell
# Backend terminal
Set-Location -LiteralPath 'C:\Users\Computer House\Documents\Research companion FYP\Project\backend'
npm.cmd run start:dev
```

```powershell
# Frontend terminal
Set-Location -LiteralPath 'C:\Users\Computer House\Documents\Research companion FYP\Project\frontend'
npm.cmd run dev
```

- [Website](http://localhost:5173/)
- [Swagger](http://localhost:3000/api/docs)
- [Gateway liveness](http://localhost:3000/api/v1/health)
- [Gateway readiness](http://localhost:3000/api/v1/health/ready)

No Oracle-mode application server was left running. Test the read routes first. Once they pass, agree on isolated or rollback-based write tests, designated scholar and admin test identities, and recovery arrangements. Review and stage only changed web application source, tests and reports after verification.

## Changed source and test files

- `backend/apps/academic-service/src/academic.service.ts`
- `backend/apps/academic-service/src/app.module.ts`
- `backend/apps/academic-service/src/catalog.controller.ts`
- `backend/apps/academic-service/src/oracle-catalog.repository.ts`
- `backend/apps/analytics-service/src/analytics.controller.ts`
- `backend/apps/analytics-service/src/oracle-analytics.repository.ts`
- `backend/apps/api-gateway/src/api.controller.ts`
- `backend/apps/api-gateway/src/auth.controller.ts`
- `backend/apps/api-gateway/src/phase2.controller.ts`
- `backend/apps/api-gateway/src/recommendation.controller.ts`
- `backend/apps/recommendation-service/src/oracle-recommendation.repository.ts`
- `backend/apps/recommendation-service/src/recommendation.controller.ts`
- `backend/apps/user-service/src/oracle-user.repository.ts`
- `backend/apps/user-service/src/user.controller.ts`
- `backend/apps/user-service/src/user.service.ts`
- `backend/libs/config/src/index.ts`
- `backend/libs/contracts/src/index.ts`
- `backend/libs/contracts/src/phase2.ts`
- `backend/libs/database/src/oracle.service.ts`
- `backend/scripts/check-logical-schema.cjs`
- `backend/test/foundation.spec.ts`
- `backend/test/oracle-analytics.spec.ts`
- `backend/test/oracle-catalog.spec.ts`
- `backend/test/oracle-user.spec.ts`
- `frontend/src/components/cards/CatalogCollection.jsx`
- `frontend/src/components/common/PageController.jsx`
- `frontend/src/components/ui/Pagination.jsx`
- `frontend/src/components/ui/RecordedAreaSeries.jsx`
- `frontend/src/index.css`
- `frontend/src/layouts/AdminLayout.jsx`
- `frontend/src/pages/Admin/AdminReadOnly.jsx`
- `frontend/src/pages/Analytics/AnalyticsPage.jsx`
- `frontend/src/pages/Dashboard/components/DashboardPageResearchAnalyticsOverviewSection.jsx`
- `frontend/src/pages/Home/HomePage.jsx`
- `frontend/src/pages/Home/components/HomePageAGrowingAcademicResearchDatasetSection.jsx`
- `frontend/src/pages/Home/components/HomePageBuiltForTheNextGenerationOfResearchersSection.jsx`
- `frontend/src/pages/Home/components/HomePageDiscoverTheRightResearchFindYourAcademicSection.jsx`
- `frontend/src/pages/Home/components/HomePageWhatWouldYouLikeToExploreSection.jsx`
- `frontend/src/pages/Rankings/UniversityRankingsPage.jsx`
- `frontend/src/pages/Rankings/components/ComparisonPanel.jsx`
- `frontend/src/pages/Rankings/components/MetricRanking.jsx`
- `frontend/src/pages/ResearchAreas/TrendingAreasPage.jsx`
- `frontend/src/pages/Search/SearchPage.jsx`
- `frontend/tests/browser.e2e.cjs`

Git remains on `feature/google-scholar-scraper`. The backend and frontend were untracked at the start. No branch, commit, push, dependency lockfile, scraper or research dataset was changed. Private environment files and the Oracle evidence exports are Git-ignored.

