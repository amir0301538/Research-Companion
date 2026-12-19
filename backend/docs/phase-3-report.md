# Phase 3 implementation report

## 1. Executive summary

**PHASE 3 PARTIALLY IMPLEMENTED.** A provisional association-based Recommendation Service and a development-only User Service now run through the existing gateway. Local tests cover five processes, mock recommendations, temporary registration/login and server-side rejection of an ordinary user at an admin endpoint. Frontend recommendation and authentication integration was added. Real Oracle access, schema mappings, persistent users, administrator provisioning, full frontend cleanup, complete browser verification and academic recommendation evaluation remain incomplete. The project is not production-ready or a completed FYP.

## 2–6. Previous audit, Phase 2.1 gaps, performance, eager loading and static content

Phase 2.1 baseline contained gateway, Academic and Analytics services, partial server-paged mock catalog and UI integration. Its 20 backend and 34 frontend tests passed on inspection. `CatalogProvider` still eagerly fetches up to 100 records per entity on supported pages; this Phase did not remove it, so large datasets remain blocked. Detail-page design figures, charts and pipeline claims identified in `phase-2.1-report.md` and `phase-2.1-static-review-candidates.txt` remain; they are not evidence of actual data. The new recommendation UI fetches area options in pages and uses a request-specific endpoint, but does not resolve all app-wide duplicate requests. No large-fixture or production performance test was performed.

## 7–10. Stack, structure and service responsibilities

Node 24.16.0/npm 11.13.0 at baseline; Nest 11, TypeScript 5.9, node-oracledb 26, React/Vite/Tailwind/Redux/Axios. New dependencies: `@nestjs/jwt` 11, bcrypt 6, `@nestjs/throttler` 6, Helmet 8 and bcrypt types. JWT major 12 initially failed Jest/CommonJS compatibility and was replaced by major 11. Lockfiles were updated. `apps/` contains `api-gateway`, `academic-service`, `analytics-service`, `recommendation-service`, `user-service`; `libs/` contains config/contracts/database; fixture JSON remains in `data/mock/`. `frontend/src/` retains pages, components, hooks, Redux and services. See `final-architecture.md` for a diagram. Existing academic/analytics behavior remains mock-backed; gateway owns HTTP and JWT guards; recommendation owns provisional association matching; user owns bcrypt credential handling and volatile users.

## 11–12. API and message inventory

Existing endpoints/patterns are in `phase-2-api-reference.md`. New `/recommendations/:type`, `/health/recommendation`, `/auth/register`, `/auth/login`, `/auth/me`, `/admin/access`, `/health/user` are described in `final-api-reference.md`. Shared patterns: `recommendations.health`, `recommendations.list`, `users.health`, `users.register`, `users.login`, `users.profile`; clients `RECOMMENDATION_CLIENT` and `USER_CLIENT`. Gateway readiness now checks all four dependencies, while liveness remains independent. TCP uses timeout and sanitized error mapping. No profile update, server logout, refresh, administrative data write or admin provisioning exists.

## 13–18. Recommendation service, methodology, evidence and evaluation

The mock baseline validates a selected existing area, filters researchers by explicit area membership, universities by the affiliation of matching researchers, and publications by explicit area assignment. It deduplicates IDs and sorts name/ID; it does not calculate a score, percentage, weighted formula or ML prediction. Each result includes its actual fixture-based association explanation and `provisional-area-association-v1` identifier. AI sample yields two associated researchers; publications yield no results because area IDs are null. These are illustrative examples, not real Oracle results. Tests exercise evidence, empty results, deduplication/paging, missing area and Oracle guard; no ground truth was available and academic quality has not been evaluated. Full methodology: `recommendation-methodology.md`.

## 19–24. User service, passwords, JWT, authorization and administration

Development/test mock mode uses a process-local in-memory user map, bcrypt hashes (default cost 12, 72-byte input limit), normalized email, and only USER registration. Accounts disappear on restart. User startup requires a local random `JWT_SECRET` of at least 32 characters; HS256 tokens expire after `JWT_EXPIRES_SECONDS` (default 900). Gateway validates signatures/expiry and retrieves the current user from User Service before checking roles. Registration/login use a per-process 5/minute throttle; Helmet supplies HTTP headers. `/auth/me` requires a token and `/admin/access` additionally requires server-side ADMIN. No administrator account can be provisioned, and no protected admin data operations exist. Oracle mode rejects user operations pending verified schema and approved writes. Logout clears client memory only; no revocation or refresh exists. See `authentication-architecture.md` and `security-review.md`.

## 25–27. Frontend, Redux and mock data

Recommendation page adds paged area selection and explanation-bearing API results. Login/signup call the backend; access tokens are held in JavaScript memory, not localStorage or Redux. The Redux auth identity is no longer persisted; preferences and local demo records remain persisted. Admin layout calls the protected access endpoint rather than allowing a browser-only admin entry. Other profile and administration controls remain demonstrations and are not persistent backend functionality. Browser testing of these changes is NOT RUN. Shared academic fixtures are illustrative and remain unchanged. The earlier eager provider, many static charts and design-derived claims remain. See `final-frontend-integration.md`.

## 28–30. Oracle and user persistence

Oracle Thin pool infrastructure and connectivity check exist, but actual Oracle version, owner, tables, keys, data, SQL and privileges have not been verified. No schema modification, migration or user write was performed. Oracle mode never silently falls back to mock recommendation/user data. `proposed-user-schema.md` records requirements without executable DDL. The collaborator must provide sanitized metadata and execute checks locally.

## 31. Environment variables

Existing variables are documented in `phase-2.1-report.md`. Added: `RECOMMENDATION_SERVICE_HOST=127.0.0.1`, `RECOMMENDATION_SERVICE_PORT=4003`, `USER_SERVICE_HOST=127.0.0.1`, `USER_SERVICE_PORT=4004`, `JWT_SECRET` (empty in sanitized example; minimum 32 characters required for mock User Service), `JWT_EXPIRES_SECONDS=900`, `BCRYPT_ROUNDS=12`. Frontend retains `VITE_API_BASE_URL` and `VITE_DATA_SOURCE`. Actual `.env` files are ignored and were not overwritten. Do not commit secrets.

## 32–33. Security and performance review

Security details and unresolved risks are in `security-review.md`. Local auth is not a complete production security system. A single local bcrypt cost-12 hash took 335 ms; no throughput or production-scale benchmark was run. Gateway throttling is per-process and local TCP is not authenticated/encrypted. Oracle pool performance and real query behavior are unverified. Eager catalog loading and frontend performance debt remain.

## 34–37. Actual tests, five-process and browser verification

| Check | Actual result | Status |
|---|---|---|
| Backend `npm run build`, `npm run lint`, `npm test` | Five apps built; lint passed; 5 suites, 27 tests passed | PASS |
| `npm run test:e2e` | Gateway and four real child processes; recommendation, registration/login, profile, missing/invalid/expired token, normal-user admin rejection, login throttling, individual service stop/restart and recovery | PASS |
| Frontend `npm run lint`, `npm test`, `npm run build` | Passed; 6 files, 34 existing tests | PASS |
| Live Oracle connection/queries | No database or verified metadata available | BLOCKED |
| Phase 3 browser journeys, responsive widths, console/network audit | Not executed | NOT RUN |
| Recommendation academic-quality evaluation | No approved ground truth or methodology | BLOCKED |

Five-process tests do not establish a working administrator account, real database integration, frontend interaction correctness, or production security. Historical Phase 2.1 browser observations are not new Phase 3 verification.

## 38–39. Git status, backup and files

Branch `feature/google-scholar-scraper`, existing origin; `backend/`, `frontend/`, and `research_area_reviews.csv` were untracked before and remain untracked. No commit, push, reset or history change occurred. Backup: `C:\Users\Muhammad Aamir\.codex\backups\research-companion-pre-phase3-20261127-070446.zip`, 369 source files, ZIP integrity PASS; secrets, dependency directories, build outputs and CSV exports excluded. The CSV contained only review headers and was not staged. Added recommendation/user app files, shared contract DTOs, gateway controllers/guards, tests and Phase 3 docs; modified monorepo/npm config, `.env.example`, frontend recommendation/auth/admin components and lockfile. No original Stitch files were modified. Review the full untracked directories before staging.

Key implementation files: `apps/recommendation-service/src/{main,app.module,recommendation.controller,recommendation.service}.ts`; `apps/user-service/src/{main,app.module,user.controller,user.service}.ts`; `apps/api-gateway/src/{recommendation-client.service,recommendation.controller,user-client.service,auth.guard,auth.controller,app.module,api.controller,academic-client.service,main}.ts`; `libs/contracts/src/{recommendation,user,index}.ts`; `libs/config/src/index.ts`; `test/{recommendation.spec,user.spec,foundation.spec}.ts` and `test/cross-process.cjs`; `nest-cli.json`, `package.json`, `package-lock.json`, `.env.example`, backend README and documentation. Frontend changes: `src/pages/Recommendations/RecommendationsPage.jsx`, `components/ProvisionalRecommendations.jsx`, `src/services/api.js`, `src/redux/{store.js,slices/authSlice.js}`, `src/utils/storage.js`, `src/components/common/PageController.jsx`, and `src/layouts/AdminLayout.jsx`.

## 40–43. Decisions, assumptions, limitations and blockers

Association-only/name ordering is an explicitly provisional choice, not an approved scientific algorithm. In-memory authentication is limited to development/test and not persistent. No role escalation endpoint or default admin credential exists. Existing profile/admin frontend actions remain demos; no admin provisioning exists. The UI token is vulnerable to XSS and is lost on reload. Per-process throttling is not distributed and registration exposes duplicate-account conflict. Session revocation and refresh are absent. Mock fixtures cannot establish multi-author attribution or area-specific citation counts. The global provider, hardcoded content, all browser testing and Oracle integration remain open. No unverified Oracle identifiers or academic scores were invented.

## 44. Collaborator setup

See `final-project-handover.md` for Windows commands, and `collaborator-oracle-verification.md` for local Oracle connectivity and sanitized metadata export. GitHub transfers source, not the running database or users. Test Oracle connectivity separately from actual application query verification.

## 45. Completion matrix

| Feature | Status |
|---|---|
| Five-process mock communication | COMPLETE AND VERIFIED for tested paths |
| Recommendation association baseline | PROVISIONAL METHODOLOGY; mock tests pass; quality not evaluated |
| Development authentication | PARTIALLY IMPLEMENTED; volatile accounts and protected profile tested |
| Administration | PARTIALLY IMPLEMENTED; denial guard tested, no admin provisioning or actual admin operations |
| Frontend recommendation/auth | PARTIALLY IMPLEMENTED; builds, browser testing NOT RUN |
| Phase 2.1 cleanup | PARTIALLY IMPLEMENTED; eager provider and static claims remain |
| Oracle academic/analytics/recommendation/user mappings | BLOCKED |
| Production readiness and full FYP completion | BLOCKED |

## 46–47. Remaining work and defense preparation

Finish page-scoped data loading, eliminate unverified design claims, complete browser/responsive/network tests, and verify sanitized Oracle metadata and authorized connectivity. Agree and evaluate the recommendation methodology with relevance judgments. Design approved persistent user/role storage, admin provisioning, secure session lifecycle and protected admin functionality. In a defense, explain that current mock recommendations are explainable association filters sorted by name, not a trained model or validated relevance ranking; distinguish fixture tests from Oracle and academic validation. Do not claim full project completion.
