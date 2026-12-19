# Research Companion Oracle connectivity and application verification

28 November 2026, Pakistan time

**The Oracle connection is working.** The direct driver check, pool check, five-service readiness, 66 live HTTP checks, and 21 live browser checks passed. The backend remained in Oracle mode with writes disabled.

## A. Initial problems

PowerShell resolved the bare `npm` command to `npm.ps1`, which the machine's execution policy blocked. Commands used `npm.cmd`; no execution policy was changed.

The original database check hid its error. A standalone node-oracledb probe against the original configuration returned `NJS-518`. The connect string used `RESEARCH_COMPANION` as the service name. Oracle listened on port 1521 and accepted `freepdb1`. `RESEARCH_COMPANION` is the schema and session user.

## B. Actions performed

- Inspected the Oracle installation using `where.exe sqlplus`, `where.exe lsnrctl`, the installed `tnsnames.ora`, listener status, and TCP probes. Inspected the application config, private dotenv parsing, pool options, and Git ignore rules.
- Changed only the Oracle connect string in the Git-ignored `backend/.env`, to `127.0.0.1:1521/freepdb1`. Verified that every other parsed setting retained its existing value.
- Updated `backend/scripts/db-check.cjs` to load the backend dotenv file relative to the script, support direct and pooled checks, verify the active schema, and identify failures by stage with sanitized codes.
- Updated `frontend/src/pages/Recommendations/components/ProvisionalRecommendations.jsx` to label mock results as samples and use ordinary match wording for live results.
- Added `frontend/src/components/ui/PublicationYearTrend.jsx` and shared it from `frontend/src/pages/Analytics/components/AnalyticsPagePublicationTrendsOverTimeSection.jsx` and `frontend/src/pages/Dashboard/components/DashboardPageResearchAnalyticsOverviewSection.jsx`. This replaces the Analytics card's placeholder curve and dates with the same live series shown on Dashboard and Trends.
- Ran `node scripts/db-check.cjs --direct`, `npm.cmd run db:check`, `node scripts/check-logical-schema.cjs --physical`, standalone SQL comparisons, live HTTP checks, and read-only Playwright checks against the running application.
- No dependencies were installed or changed. No commit or push was performed.

## C. Oracle configuration

| Field | Verified result |
| --- | --- |
| Oracle Database | Oracle AI Database 26ai Free, `23.26.3.0.0` |
| Session user and current schema | `RESEARCH_COMPANION` |
| Service and PDB | Service `freepdb1`, PDB `FREEPDB1` |
| Listener | `127.0.0.1:1521` reachable from Node.js. Connection using the service above succeeded. |
| Node and npm | Node.js `26.13.1` and npm `11.20.0` |
| Driver | node-oracledb `26.0.0`, Thin |
| Environment | `DATA_MODE=oracle`, `ORACLE_WRITES_ENABLED=false`. Oracle user, connect string, password and JWT secret were set. No duplicate keys, BOM or shell overrides were found in the inspection. |

The Windows registry listed `OracleServiceFREE` and `OracleOraDB23Home1TNSListener`. Service Control Manager status queries returned access denied. `lsnrctl status`, including a direct TCP descriptor, returned `TNS-12560` and `TNS-00530` with Windows error 5. TCP reachability, Oracle session metadata, and successful Node queries independently verified listener and service operation.

## D. Connectivity results

| Check | Result |
| --- | --- |
| Direct driver check | Connected. `DUAL` returned 1. Current schema matched. Connection released. |
| `npm.cmd run db:check` | Pool initialized, connection acquired, schema verified, connection released, and pool closed. Exit 0. |
| Physical schema check | All 15 documented entities accessible. The checker reported zero discrepancies for its comparison rules. |
| Independent analytics SQL | 4 eligible scholars, 4 universities, 178 publications, and 13 research areas. Citation sum 2,861 across 136 known values. 42 citations and one publication year were unknown. 21 recorded year buckets. |

| Oracle table | Rows |
| --- | ---: |
| `HEIS` | 4 |
| `SCHOLARS` | 4 |
| `PUBLICATIONS` | 178 |
| `SCHOLAR_PUBLICATIONS` | 178 |
| `ADMIN` | 0 |
| `RESEARCH_AREAS` | 13 |
| `SCHOLAR_RESEARCH_AREAS` | 14 |
| `RESEARCH_TREND` | 0 |
| `AREA_HEIS_RANKING` | 0 |
| `RECOMMENDED_SCHOLARS` | 0 |
| `RECOMMENDED_PUBLICATIONS` | 0 |
| `RECOMMENDED_HEIS` | 0 |
| `RESEARCH_INTERESTS` | 0 |
| `FAVOURITE_SCHOLARS` | 0 |
| `FAVOURITE_PUBLICATIONS` | 0 |

## E. Backend service status

| Service | Port | Startup | Data mode | Health |
| --- | ---: | --- | --- | --- |
| API Gateway | 3000 | Running | Oracle-backed | HTTP 200 liveness and readiness |
| Academic | 4001 | Running | Oracle | Ready, database connected |
| Analytics | 4002 | Running | Oracle | Ready |
| Recommendation | 4003 | Running | Oracle | Ready |
| User | 4004 | Running | Oracle | Ready, writes disabled |

Each configured port accepted a local TCP connection. Gateway readiness reported all four downstream repositories in Oracle mode.

## F. API verification

The live HTTP run passed 66 checks, including 60 HTTP 200 responses, four expected 401 responses, one expected 400, and one expected 404. Representative filters, sort order, pagination, counts, citation coverage, year buckets, comparison totals and recommendation counts matched independent Oracle queries. Swagger UI and the OpenAPI document loaded.

Paths below are relative to `/api/v1` unless they start with `/api/docs`. Search used the full name of a scholar from the live public catalog.

| Method | Path | HTTP | Oracle data | Result |
| --- | --- | ---: | --- | --- |
| GET | `/health` | 200 | — | Passed |
| GET | `/health/ready` | 200 | Oracle readiness | Passed |
| GET | `/health/academic` | 200 | Oracle readiness | Passed |
| GET | `/health/analytics` | 200 | Oracle readiness | Passed |
| GET | `/health/recommendation` | 200 | Oracle readiness | Passed |
| GET | `/health/user` | 200 | Oracle readiness | Passed |
| GET | `/api/docs` | 200 | — | Passed |
| GET | `/api/docs-json` | 200 | — | Passed |
| GET | `/catalog/researchers?page=1&limit=2` | 200 | Yes | Passed |
| GET | `/catalog/researchers/4` | 200 | Yes | Passed |
| GET | `/catalog/publications?page=1&limit=2` | 200 | Yes | Passed |
| GET | `/catalog/publications/82` | 200 | Yes | Passed |
| GET | `/catalog/universities?page=1&limit=2` | 200 | Yes | Passed |
| GET | `/catalog/universities/4` | 200 | Yes | Passed |
| GET | `/catalog/research-areas?page=1&limit=2` | 200 | Yes | Passed |
| GET | `/catalog/research-areas/5` | 200 | Yes | Passed |
| GET | `/universities?limit=3` | 200 | Yes | Passed |
| GET | `/catalog/researchers/4/publications/page?limit=2` | 200 | Yes | Passed |
| GET | `/catalog/researchers/4/publications` | 200 | Yes | Passed |
| GET | `/catalog/researchers/4/research-areas/page?limit=2` | 200 | Yes | Passed |
| GET | `/catalog/researchers/4/research-areas` | 200 | Yes | Passed |
| GET | `/catalog/researchers/4/universities/page?limit=2` | 200 | Yes | Passed |
| GET | `/catalog/researchers/4/universities` | 200 | Yes | Passed |
| GET | `/catalog/publications/82/researchers/page?limit=2` | 200 | Yes | Passed |
| GET | `/catalog/publications/82/researchers` | 200 | Yes | Passed |
| GET | `/catalog/publications/82/research-areas/page?limit=2` | 200 | Yes | Passed |
| GET | `/catalog/publications/82/research-areas` | 200 | Yes | Passed |
| GET | `/catalog/universities/4/researchers/page?limit=2` | 200 | Yes | Passed |
| GET | `/catalog/universities/4/researchers` | 200 | Yes | Passed |
| GET | `/catalog/universities/4/publications/page?limit=2` | 200 | Yes | Passed |
| GET | `/catalog/universities/4/publications` | 200 | Yes | Passed |
| GET | `/catalog/universities/4/research-areas/page?limit=2` | 200 | Yes | Passed |
| GET | `/catalog/universities/4/research-areas` | 200 | Yes | Passed |
| GET | `/catalog/research-areas/5/researchers/page?limit=2` | 200 | Yes | Passed |
| GET | `/catalog/research-areas/5/researchers` | 200 | Yes | Passed |
| GET | `/catalog/research-areas/5/publications/page?limit=2` | 200 | Yes | Passed |
| GET | `/catalog/research-areas/5/publications` | 200 | Yes | Passed |
| GET | `/catalog/research-areas/5/universities/page?limit=2` | 200 | Yes | Passed |
| GET | `/catalog/research-areas/5/universities` | 200 | Yes | Passed |
| GET | `/catalog/publications?yearFrom=2020&hasCitations=true&sortBy=citations&sortOrder=desc&limit=2&page=2` | 200 | Yes | Passed |
| GET | `/catalog/researchers?universityIds=4&limit=2` | 200 | Yes | Passed |
| GET | `/search?q={public-scholar-name}&limit=2` | 200 | Yes | Passed |
| GET | `/search?type=researchers&q={public-scholar-name}&limit=2` | 200 | Yes | Passed |
| GET | `/dashboard/overview` | 200 | Yes | Passed |
| GET | `/analytics/research-trends` | 200 | Yes | Passed |
| GET | `/analytics/researchers/4` | 200 | Yes | Passed |
| GET | `/compare/researchers?ids=4,2` | 200 | Yes | Passed |
| GET | `/rankings/researchers?metric=citations&limit=2` | 200 | Yes | Passed |
| GET | `/rankings/researchers?metric=hIndex&limit=2` | 200 | Yes | Passed |
| GET | `/rankings/researchers?metric=publications&limit=2` | 200 | Yes | Passed |
| GET | `/analytics/universities/4` | 200 | Yes | Passed |
| GET | `/compare/universities?ids=4,1` | 200 | Yes | Passed |
| GET | `/rankings/universities?metric=citations&limit=2` | 200 | Yes | Passed |
| GET | `/rankings/universities?metric=researchers&limit=2` | 200 | Yes | Passed |
| GET | `/rankings/universities?metric=publications&limit=2` | 200 | Yes | Passed |
| GET | `/analytics/area-trends?researchAreaId=1` | 200 | Yes | Passed |
| GET | `/rankings/area-universities?researchAreaId=1` | 200 | Yes | Passed |
| GET | `/recommendations/researchers?researchAreaId=1` | 200 | Yes | Passed |
| GET | `/recommendations/publications?researchAreaId=1` | 200 | Yes | Passed |
| GET | `/recommendations/universities?researchAreaId=1` | 200 | Yes | Passed |
| GET | `/auth/me` | 401 | — | Passed |
| GET | `/users/me/preferences` | 401 | — | Passed |
| GET | `/admin/access` | 401 | — | Passed |
| GET | `/admin/overview` | 401 | — | Passed |
| GET | `/catalog/publications?page=0` | 400 | — | Passed |
| GET | `/catalog/researchers/99999999999999999999999999999999999999` | 404 | — | Passed |

## G. Frontend verification

React ran at [http://localhost:5173/](http://localhost:5173/) and used the existing local gateway API URL. The live browser verified the landing totals and 21 page or interaction checks. The final run recorded zero uncaught exceptions, console errors, failed API responses or attempted write requests.

| Page or interaction | API response | HTTP | Result |
| --- | --- | ---: | --- |
| `/` | `/dashboard/overview` | 200 | Passed |
| `/dashboard` | `/dashboard/overview` | 200 | Passed |
| `/researchers` | `/catalog/researchers` | 200 | Passed |
| `/researchers/4` | `/catalog/researchers/4` | 200 | Passed |
| `/publications` | `/catalog/publications` | 200 | Passed |
| `/publications/82` | `/catalog/publications/82` | 200 | Passed |
| `/universities` | `/catalog/universities` | 200 | Passed |
| `/universities/4` | `/catalog/universities/4` | 200 | Passed |
| `/research-areas` | `/catalog/research-areas` | 200 | Passed |
| `/research-areas/5` | `/catalog/research-areas/5` | 200 | Passed |
| `/search?q={public-scholar-name}&type=researchers` | `/search` | 200 | Passed |
| `/analytics` | `/analytics/research-trends` | 200 | Passed |
| `/trends` | `/analytics/research-trends` | 200 | Passed |
| `/rankings/researchers` | `/rankings/researchers` | 200 | Passed |
| `/rankings/researchers comparison` | `/compare/researchers` | 200 | Passed |
| `/rankings/universities` | `/rankings/universities` | 200 | Passed |
| `/rankings/universities comparison` | `/compare/universities` | 200 | Passed |
| `/recommendations` | `/catalog/research-areas` | 200 | Passed |
| `/recommendations selections` | `/recommendations/researchers` | 200 | Passed |
| `/recommendations selections` | `/recommendations/publications` | 200 | Passed |
| `/recommendations selections` | `/recommendations/universities` | 200 | Passed |

The Analytics trend card initially showed a static illustration and made no trend request. The shared live year-series component resolved that issue. The final browser test checked that the rendered year rows matched the live series.

## H. Database safety

No Oracle records or database objects were modified. No migrations, DDL, account provisioning or live test writes ran. The Oracle write flag remained false, confirmed by the User service. The browser permitted only GET and OPTIONS requests to the gateway. The separate cross-process regression uses mock mode with distinct test ports and in-memory state.

## I. Automated tests

| Check | Result |
| --- | --- |
| Backend `npm.cmd run build` | All five apps passed |
| Backend `npm.cmd run lint` | Passed |
| Backend `npm.cmd test` | 49 passed across 10 suites |
| Backend `npm.cmd run test:e2e` | Passed in mock mode with separate ports, including dev auth, role rejection and service recovery |
| Frontend `npm.cmd run build` and `npm.cmd run lint` | Passed |
| Frontend `npm.cmd test` | 34 passed across 6 suites |
| Live API and browser validation | 66 HTTP checks and 21 browser checks passed |

The existing frontend `test:browser` suite contains mock-only fixture expectations and mutating registration and preference tests. It was not run against live Oracle. The read-only Playwright run covered the live dataset and verified console health.

## J. Remaining issues

- Live sign-in, authenticated personalization, admin routes with credentials, and Oracle writes remain untested. The live database has no administrator and no scholar account with both email and password hash. Unauthenticated access guards returned 401.
- Recommendation history, profile updates, remaining admin controls and remaining placeholder frontend controls are outside the verified read-only flow.
- Oracle currently has no classified publications, stored research-area trends or stored area university rankings. Corresponding read endpoints returned valid empty results. These tables require real input data before their screens can display populated results.
- Windows administrative status commands are unavailable from this terminal. Direct TCP, database login and application readiness all worked.

## K. Exact startup commands

Backend PowerShell terminal:

```powershell
Set-Location -LiteralPath 'C:\Users\Computer House\Documents\Research companion FYP\Project\backend'
npm.cmd run db:check
npm.cmd run start:dev
```

Frontend PowerShell terminal:

```powershell
Set-Location -LiteralPath 'C:\Users\Computer House\Documents\Research companion FYP\Project\frontend'
npm.cmd run dev
```

- [Website](http://localhost:5173/)
- [Gateway readiness](http://localhost:3000/api/v1/health/ready)
- [Swagger](http://localhost:3000/api/docs)

Both development processes were running at the end of verification.


## Restart verification

On 28 November 2026, the direct and pooled Oracle checks passed again. The gateway and frontend initially refused connections. Both development servers were restarted using the commands above. Gateway readiness returned ready in Oracle mode for all four downstream services, with writes disabled. The dashboard counts matched all four live catalogs. Swagger and the React homepage loaded, and the homepage received an Oracle response with zero browser console errors. The full test totals above describe the original verification run.
