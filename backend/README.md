# Research Companion backend — Phase 3 in progress

Phase 3 is **partially implemented**. `npm run start:dev` now starts five applications and development mock User Service requires `JWT_SECRET` (at least 32 characters) in the locally ignored `.env`. Accounts are in-memory and disappear on restart; no administrator can currently be provisioned. Recommendation results are a provisional fixture-association baseline. Oracle integration and substantial frontend cleanup remain incomplete. Use [final-project-handover](docs/final-project-handover.md) and [phase-3-report](docs/phase-3-report.md) for current instructions and limitations. Older phase notes below are historical.

**Current status:** Phase 2 is partially implemented. Academic and Analytics APIs work with illustrative fixtures; Oracle schema mapping and live integration remain blocked, and frontend integration is partial. See [Phase 2 report](docs/phase-2-report.md), [API reference](docs/phase-2-api-reference.md), and [testing report](docs/phase-2-testing-report.md). The Phase 1 notes below are historical where they describe only two services. Analytics now runs on TCP port 4002; `npm run start:dev` starts all three processes. Independent command: `npm run start:analytics`. The combined build includes Analytics. Frontend uses the API by default and remains a partial integration.

Local NestJS monorepo: an HTTP API Gateway and a TCP Academic service. Mock university records are illustrative. Oracle connectivity infrastructure exists, but the live schema and database connection have not been verified. Node 22.12+ and npm are required. No Docker, RabbitMQ, Redis, local Oracle installation or paid service is required for mock mode.

From PowerShell:

```powershell
cd 'C:\Users\Muhammad Aamir\Desktop\FYP\Project\backend'
npm ci
Copy-Item .env.example .env
npm run start:dev
```

Alternatively use two terminals: `npm run start:academic` and `npm run start:gateway`. Both bind 127.0.0.1 by default. Gateway: port 3000; Academic TCP: 4001. Swagger: http://localhost:3000/api/docs. Endpoints: GET `/api/v1/health`, `/api/v1/health/academic`, `/api/v1/health/ready`, and `/api/v1/universities?limit=1`. Start scripts use Nest CLI; build with `npm run build`, run `npm run lint`, `npm test`, then `npm run test:e2e` after build. The end-to-end test launches separate processes on test ports 31347/41347 and checks failure/recovery. `npm run db:check` is for Oracle mode only.

For Oracle, the collaborator edits only their ignored `.env`, configures the local account and connect string, runs `npm run db:check`, then starts services. University data remains unavailable until verified schema mapping is implemented. See [database setup](docs/database-setup.md), [schema requirements](docs/oracle-schema-requirements.md), [architecture](docs/architecture.md), [frontend mapping](docs/frontend-api-mapping.md), [initial audit](docs/initial-audit.md), [test report](docs/testing-report.md), and [complete handover](docs/phase-1-report.md). Do not commit credentials. `.env.example` is sanitized. GitHub shares source, not the Oracle database. Review Git status before committing; no push was performed. This local foundation is not production-ready.

Folders: `apps/` applications, `libs/` shared config/contracts/database, `data/mock/` sample data, `scripts/` schema discovery and connectivity, `test/` unit and process tests, `docs/` handover.
