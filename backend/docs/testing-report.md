# Testing report

Executed locally on Windows, Node 24.16.0 and npm 11.13.0. Commands ran in `backend/`.

| Test | Command | Expected | Actual | Status |
|---|---|---|---|---|
| Clean dependency installation | `npm ci` | Lockfile installs | 888 packages installed; audit reported 3 moderate findings | PASS |
| Final lockfile consistency | `npm ci --dry-run` | Updated lockfile agrees with package.json | Exit 0 after adding explicit dotenv dependency | PASS |
| Build both apps | `npm run build` | Compile gateway and Academic | Both webpack builds succeeded after adding missing ts-loader | PASS |
| Lint | `npm run lint` | No lint errors | Exit 0 | PASS |
| Unit | `npm test` | Configuration, repositories, gateway and pool lifecycle | 2 suites, 9 tests passed | PASS |
| Real process boundary | `npm run test:e2e` after build | HTTP gateway reaches separate Academic TCP process | Mock university list returned expected record | PASS |
| Developer startup | `npm run start:dev`; `Invoke-RestMethod` for readiness and universities | Both startup scripts run and serve mock data | Both applications started; readiness reported mock and one university was returned | PASS |
| Validation and Swagger | `npm run test:e2e` | Invalid limit 400, docs 200 | Both assertions passed | PASS |
| Failure and recovery | `npm run test:e2e` | Stop Academic; gateway lives, dependent requests 503; restart recovers | Assertions passed | PASS |
| Oracle configuration | `npm test`; Academic launch with DATA_MODE=oracle and empty credentials | Reject missing credentials, gateway config does not require them | Unit assertions passed; startup logged `ORACLE_USER must not be empty` | PASS |
| Oracle pool lifecycle | `npm test` | Pool created once, connection released on error and pool closed | Mocked driver assertions passed | PASS |
| Real Oracle connection | `npm run db:check` with actual collaborator configuration | Connect and execute SELECT from DUAL | No authorized connection available | BLOCKED |
| Real academic SQL | None | Verified schema-dependent records | No verified schema or implemented data SQL | BLOCKED |
| Real frontend integration | None | Actual frontend reads API | Phase 1 leaves frontend unchanged | NOT RUN |

The end-to-end script spawns distinct gateway and Academic Node processes on loopback ports 31347 and 41347; it verifies mock readiness, list, invalid limit, Swagger, stopped dependency, gateway liveness and recovery. It is not an Oracle integration test. The database lifecycle unit test uses a mocked driver; it does not establish Oracle compatibility. Timeout mapping is tested with a controlled never-completing observable. Invalid mode, port, pool limits and missing credentials are unit tested. The gateway's direct independence from credentials is covered at configuration level; a separate Oracle-mode gateway process test was not run.

`npm audit` reported three moderate development-chain findings in `@nestjs/cli`, `glob`, and `minimatch`; npm suggested a major CLI upgrade. The lockfile pins the observed versions. Review advisories and compatible upgrades before production; no `npm audit fix --force` was used. An initial build failed because webpack could not resolve `ts-loader`; the package was installed and subsequent builds passed. `npm ci` emitted dependency deprecation warnings.
