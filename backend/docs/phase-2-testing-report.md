# Phase 2 testing report

| Test | Command / procedure | Expected / observed | Status |
|---|---|---|---|
| Phase 1 baseline backend | `npm run build`, `npm run lint`, `npm test` | Both apps built; lint passed; 2 suites, 9 tests passed | PASS |
| Phase 1 baseline frontend | `npm run lint`, `npm test`, `npm run build` | Lint/build passed; 5 files, 31 tests passed | PASS |
| Phase 2 backend build | `npm run build` | Gateway, Academic, Analytics built after fixing a TypeScript narrowing error | PASS |
| Phase 2 backend lint/unit | `npm run lint`; `npm test` | Lint passed; 3 suites, 15 tests passed | PASS |
| Three-process integration | `npm run test:e2e` | HTTP → separate TCP processes; list, filters, dashboard, rankings, validation, dependency failure and recovery passed | PASS |
| Fixture analytics | `npm test` | Expected 4 publications, 47 known citations, one unknown, ranking and comparison assertions passed | PASS |
| Frontend | `npm run lint`; `npm test`; `npm run build` | Lint/build passed; 5 files, 31 tests passed before final text-only corrections | PASS |
| Browser | Local browser at localhost:5173 | Researcher list, dashboard, ranking, 2-person comparison, area detail, backend failure and retry recovery observed | PARTIAL: other requested journeys, responsive and full console checks NOT RUN |
| Oracle connectivity and actual SQL | `npm run db:check` on collaborator's machine | Database and verified schema unavailable locally | BLOCKED |

The first frontend startup attempt reported port 5173 in use by an existing Vite instance; browser verification used that project instance. An additional Vite instance on 5174 was started for testing but not used for the browser because the configured CORS origin is 5173. The service-boundary test launches three processes on isolated ports, not real Oracle. Mock driver unit tests do not prove live Oracle compatibility. Existing Phase 1 audit reported three moderate development dependency findings; dependency versions were not deliberately upgraded in Phase 2.
