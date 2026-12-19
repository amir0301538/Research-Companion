# Phase 1 implementation report

## 1. Executive summary

The local infrastructure comprises a NestJS HTTP gateway, independently running TCP Academic service, shared configuration/contracts, an illustrative university-list pilot, health checks, Swagger, and a node-oracledb pool with safe connectivity and metadata workflows. Oracle university queries are deliberately unavailable pending verification. Real Oracle connectivity, schema and academic SQL are **NOT VERIFIED**. No Phase 2 or 3 features were implemented. This foundation is not ready for public production use.

**PHASE 1 INFRASTRUCTURE COMPLETE — ORACLE INTEGRATION PENDING COLLABORATOR VERIFICATION.**

## 2. Initial project inspection

The root contains a Python scraper and a React frontend but had no backend. The frontend uses Vite, React, Redux Toolkit, Tailwind, React Router and Axios; `catalogService.list`, `getById` and `getRecords` use local fixtures and Redux changes, while the Axios instance is unused. Search, sorting and pagination are client-side. Four illustrative university examples and other catalog fixtures exist. The ERD listing document and scraper schema helpers are design evidence, not a live Oracle schema export. No database connection or authoritative DDL was available. See [initial audit](initial-audit.md) and [frontend mapping](frontend-api-mapping.md).

## 3. Technology stack and versions

Observed Node 24.16.0, npm 11.13.0; installed Nest core/common/microservices 11.2.12, CLI 11.0.24, Config 4.0.4, Swagger 11.4.8, TypeScript 5.9.3, node-oracledb 26.0.0, class-validator 0.15.1, class-transformer 0.5.1, RxJS 7.8.2, Jest 29.7.0, ts-jest 29.4.15, Supertest 7.3.2, ESLint 9.39.5. Exact dependency graph is in `package-lock.json`. Oracle Thin mode requires an appropriate database version/configuration; the actual database version is unknown. See [Oracle's compatibility guidance](https://node-oracledb.readthedocs.io/en/latest/user_guide/installation.html).

## 4. Backend structure

```text
backend/
  apps/api-gateway/src/{main,app.module,api.controller,academic-client.service}.ts
  apps/api-gateway/tsconfig.app.json
  apps/academic-service/src/{main,app.module,academic.controller,academic.service}.ts
  apps/academic-service/tsconfig.app.json
  libs/config/src/index.ts
  libs/contracts/src/index.ts
  libs/database/src/{index,oracle.module,oracle.service}.ts
  data/mock/universities.json
  scripts/{db-check.cjs,oracle-schema-inspection.sql}
  test/{foundation.spec.ts,oracle.spec.ts,cross-process.cjs}
  docs/{initial-audit,architecture,database-setup,oracle-schema-requirements,frontend-api-mapping,testing-report,phase-1-report}.md
  .env.example  .gitignore  eslint.config.mjs  nest-cli.json
  package.json  package-lock.json  README.md  tsconfig.json  tsconfig.build.json
```

The compact module layout intentionally avoids empty feature and common libraries; the academic service and controller currently contain the small pilot and health handlers. Generated directories are excluded.

## 5. Architecture

```mermaid
flowchart LR
 F[Frontend] -->|HTTP| G[Gateway]
 G -->|Nest TCP| A[Academic]
 A --> M[Mock fixture]
 A --> O[Oracle pool and pending repository]
 O --> D[(Existing Oracle)]
```

The gateway has no database dependency. Academic owns data-mode selection and the Oracle pool; shared contracts/config have no application dependency. The pool is not initialized in mock mode. Nest TCP gives a conventional synchronous boundary without an external broker. Future analytics, recommendation and user services are only documented. Detailed sequence diagram and trade-offs: [architecture](architecture.md).

## 6. Microservice inventory

| App | Entry point | Default address and transport | Modules/responsibility | Command | Status |
|---|---|---|---|---|---|
| api-gateway | `apps/api-gateway/src/main.ts` | 127.0.0.1:3000 HTTP | AppModule, ConfigModule, ClientsModule; HTTP validation, CORS, Swagger, health and TCP forwarding | `npm run start:gateway` | Implemented |
| academic-service | `apps/academic-service/src/main.ts` | 127.0.0.1:4001 TCP | AppModule, ConfigModule, OracleModule; health, repository selection and university list | `npm run start:academic` | Mock implemented; Oracle mapping pending |

## 7. HTTP endpoint inventory

All controller methods are in `apps/api-gateway/src/api.controller.ts`; downstream calls use `academic-client.service.ts`. `UniversityQuery` in `libs/contracts/src/index.ts` validates `limit` as an optional integer 1–100; unknown query keys are rejected. Default maximum is 100. The university response is an unwrapped array compatible with the frontend's catalog-list style, though no frontend integration has occurred. Sample fields include `id`, `name`, `city`, `country`, `researcherId`, `researcherName`, `scholars`, `publications`, `citations`, `hIndex`, `areaIds`, and `sourceUrl`.

| Method and route | Request / response | Mode and error behavior | Tested |
|---|---|---|---|
| GET `/api/v1/health` | No DTO; `{ "service":"api-gateway", "status":"ok" }` | Local liveness independent of Academic | Cross-process |
| GET `/api/v1/health/academic` | No DTO; service, status, dataMode, database, repository, ready | Mock reports not_required; Oracle reports connection and pending repository. 503 unavailable; 504 timeout; 500 unexpected | Mock path through readiness; Oracle not verified |
| GET `/api/v1/health/ready` | No DTO; gateway status plus academic health | 200 only when Academic and selected repository are ready; 503 unavailable/pending; 504 timeout | Cross-process failure and recovery |
| GET `/api/v1/universities?limit=1` | UniversityQuery; array | Mock sample array; Oracle pending returns 503, never mock fallback. Invalid query 400; timeout 504; unexpected 500 | Cross-process mock and invalid limit |

Example mock response (abbreviated): `[{"id":"hamdard","name":"Hamdard University","city":"Karachi","country":"Pakistan", "...":"other documented fields"}]`. The ellipsis is explanatory, not a literal response field. The values are illustrative, not Oracle results. Nest standard error objects contain HTTP status and sanitized message; no stack is sent. No 404 resource operation exists yet, though client RPC mapping supports it. Swagger is at `/api/docs` and should be protected or disabled before production.

## 8. Communication contracts

Injection token: `ACADEMIC_CLIENT`. Shared patterns: `academic.health.ping`, `academic.health.readiness`, `academic.universities.list`. Health payload is `{}` and returns `{service,status,dataMode,database,repository,ready}`. List payload is `{limit?: number}` and response is a university array. `MICROSERVICE_TIMEOUT_MS` defaults to 5000. Structured RPC codes `BAD_REQUEST`, `NOT_FOUND`, `UNAVAILABLE` map to 400, 404 and 503; connection refusal maps to 503, RxJS timeout to 504, unexpected failures to 500. Errors are sanitized. Gateway validation happens before TCP; Academic validates the list payload again. Gateway forwards the result unchanged.

## 9. Oracle infrastructure

`OracleService` creates one pool at Academic startup in Oracle mode, acquires connections per operation, executes a reviewed SELECT with binds, releases in `finally`, and closes the pool on application shutdown. Ping executes `SELECT 1 AS CONNECTION_OK FROM DUAL`. Failure to create a pool stops startup without exposing credentials. `db:check` performs a standalone connectivity check. Thin mode is used; Thick mode is not configured. A SELECT prefix check is not a security boundary: only reviewed SQL and a least-privilege read-only account are appropriate. No schema-dependent SQL has been implemented or verified.

## 10. Database schema verification

No live tables, columns, relationships, constraints, grants, owner or Oracle version have been verified. The ERD listing provides candidate design information, not proof of the deployed database. `scripts/oracle-schema-inspection.sql` provides owner USER_* and commented owner-filtered ALL_* metadata queries, plus optional version lookup. It contains no DDL or research-record reads. Follow [schema requirements](oracle-schema-requirements.md) to export sanitized metadata. Status: **PENDING_SCHEMA_VERIFICATION**.

## 11. Mock and Oracle modes

`DATA_MODE=mock|oracle` is validated; an Academic module provider selects `MockUniversityRepository` or `PendingOracleUniversityRepository`. Mock returns deterministic backend-local fixtures without a pool; Academic health identifies mock and database `not_required`. Oracle requires credentials and pool initialization; the repository responds unavailable until the schema is verified. No silent fallback occurs. Oracle connectivity has not been tested against a real server.

## 12. Frontend compatibility

The reserved Axios base URL matches the gateway prefix by default, but catalog access remains synchronous/local with Redux overlays and client-side joins. The pilot array mirrors illustrative university fixture fields but does not reproduce dynamically recomputed joins or server pagination. API migration will require adapting hooks and agreeing contracts. The frontend and original designs were not modified. [Frontend mapping](frontend-api-mapping.md) lists pages, filters, candidate APIs, phases and open questions.

## 13. Environment variables

Defaults apply to both services unless the table says otherwise; Oracle credentials are required only by Academic in Oracle mode.

| Variable | Purpose | Default | Service / mode / required |
|---|---|---|---|
| NODE_ENV | environment label | development | both / all / optional |
| API_GATEWAY_HOST | HTTP bind | 127.0.0.1 | gateway / all / optional |
| API_GATEWAY_PORT | HTTP port | 3000 | gateway / all / optional |
| API_PREFIX | HTTP route prefix | api/v1 | gateway / all / optional |
| FRONTEND_ORIGIN | allowed CORS origin | http://localhost:5173 | gateway / all / optional |
| ACADEMIC_SERVICE_HOST | TCP bind and target | 127.0.0.1 | both / all / optional |
| ACADEMIC_SERVICE_PORT | TCP port | 4001 | both / all / optional |
| MICROSERVICE_TIMEOUT_MS | gateway TCP request deadline | 5000 | gateway / all / optional |
| DATA_MODE | repository selection | mock | Academic / all / optional; only mock or oracle |
| ORACLE_USER | account | none | Academic / oracle / required |
| ORACLE_PASSWORD | credential | none | Academic / oracle / required |
| ORACLE_CONNECT_STRING | host, port, service; no credentials | none | Academic / oracle / required |
| ORACLE_POOL_MIN | minimum connections | 1 | Academic / oracle / optional |
| ORACLE_POOL_MAX | maximum connections | 4 | Academic / oracle / optional |
| ORACLE_POOL_INCREMENT | pool expansion | 1 | Academic / oracle / optional |

Ports, pool bounds and timeout are validated; pool min must not exceed max. `.env` is ignored; `.env.example` contains no secrets. Gateway can start in Oracle mode without Oracle credentials. Keep both processes' service host/port configuration consistent.

## 14. Exact execution commands

```powershell
cd 'C:\Users\Muhammad Aamir\Desktop\FYP\Project\backend'
npm ci
Copy-Item .env.example .env
npm run start:dev
# Alternatively in separate terminals:
npm run start:academic
npm run start:gateway
Start-Process 'http://localhost:3000/api/docs'
npm run build
npm run lint
npm test
npm run test:e2e
npm run db:check
```

The final command requires configured Oracle mode; it does not validate schema. Start commands are alternatives; run each separate-service command in its own terminal. Test ports 31347 and 41347 must be free.

## 15. Collaborator setup

Pull the reviewed repository changes after they are committed and pushed by the team. Run `npm ci`, copy `.env.example` to `.env`, set `DATA_MODE=oracle` and the real local account/password/connect string privately. Keep Oracle local. Run `npm run db:check`, then `npm run start:dev` and inspect `/api/v1/health/academic`. Connected Oracle still yields pending repository and readiness 503. Execute the metadata SQL in SQL Developer as described in [schema requirements](oracle-schema-requirements.md); share sanitized metadata and sanitized error codes, never credentials or research records. Oracle connection failures cause Academic startup to fail; resolve local configuration and compatibility before retrying.

## 16. Actual testing results

See [testing report](testing-report.md) for exact commands, status and limitations. Cross-process testing uses two actual child processes and loopback TCP; mocked driver tests are not real Oracle verification. Build, lint, unit tests and mock service-boundary testing passed. Real Oracle connection and real academic SQL are blocked by unavailable database access.

## 17. Architecture decisions

The monorepo shares versioned TypeScript contracts while keeping application processes independent. Closely related academic entities belong in one service to avoid a service per table. TCP avoids introducing infrastructure for synchronous calls; RabbitMQ can be revisited for events or background ingestion. Official node-oracledb keeps Oracle behavior explicit; no ORM, migrations or schema synchronization risk altering the existing database. Mock mode enables local development without the collaborator's database. Oracle belongs to Academic, never the gateway. User/authentication, analytics and recommendation functionality and schema-dependent queries were deferred to their authorized phases. Modules are intentionally compact for the current pilot.

## 18. Files created and modified

All persistent changes are under `backend/`: application source, shared libraries, sample fixture, schema and connectivity scripts, configuration, package and lockfile, tests and documentation as listed in section 4. Gateway files implement HTTP and error mapping; Academic files implement TCP health and repository selection; database files own pool lifecycle; contracts/config provide shared types and validation; scripts and docs enable safe collaboration. No frontend, design or scraper file was modified, and no Git push was made.

## 19. Known issues, risks and technical debt

- Actual database, schema owner, version, tables and constraints are unverified; no real SQL data query exists.
- Oracle Thin compatibility and production network/account policy are unknown. Thick mode is not implemented.
- University Oracle repository is intentionally unavailable and readiness remains false in Oracle mode even when connectivity succeeds.
- Mock fixtures are illustrative; frontend joins, pagination and filtering are not yet server contracts.
- TCP is unauthenticated/unencrypted, there is no authentication or authorization, and Swagger is exposed locally: do not deploy publicly as-is.
- The internal SELECT check does not replace Oracle read-only privileges. Driver failures are sanitized and may require local troubleshooting.
- npm audit reported three moderate development dependency findings through Nest CLI/glob/minimatch; see testing report. No forced major upgrade was applied.
- End-to-end coverage exercises mock mode, not a real Oracle or the frontend. Oracle startup error/connection tests use controlled mocks.

## 20. Phase 2 readiness checklist

- [x] Gateway, Academic, TCP and shared infrastructure operate in mock mode.
- [x] Configuration, pool infrastructure, health, API mapping and representative tests exist.
- [ ] Real Oracle connectivity and driver/database compatibility verified by collaborator.
- [ ] Actual schema, object ownership, grants and relationships verified.
- [ ] University and subsequent academic SQL mapped and tested against actual schema.
- [ ] Frontend integration and production security requirements agreed and tested.

## 21. Information required before Phase 2

Oracle version/edition, confirmed schema owner, sanitized DDL or metadata for real tables/columns/types/nullability, primary/foreign/unique/check constraints, views, relevant procedures and grants, recommendation-related structures if present, and actual sanitized connection test results. Confirm discrepancies between the ERD and live objects. Agree frontend data contracts, metric definitions and pagination requirements. Never provide passwords or data records.

## 22. Recommended Phase 2 order

Verify connectivity, permissions and schema first; then implement and test the university mapping and list/detail contracts, researchers and affiliations, publications/authorship, research areas/associations, followed by search/filter/pagination and agreed analytics/rankings/comparisons. Adapt frontend hooks after stable contracts exist. Recommendations, user functionality and administration remain Phase 3 decisions.
