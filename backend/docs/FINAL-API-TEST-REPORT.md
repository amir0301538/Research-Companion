# API test checkpoint

All paths below use the `/api/v1` prefix. Requests with placeholders are reproducible templates once verified IDs or approved accounts are available. No token, credential, account record, or live response was captured.

The real five-process run ended on its first HTTP readiness request with `connect EACCES 127.0.0.1:31347`. No live Oracle endpoint was tested through HTTP. SQL Developer separately verified the schema and representative read-only aggregates. The backend unit run passed 49 tests. Catalog repository tests verified parameter binding, null handling, status normalization, wildcard escaping, and rejection of unsupported filters with driver doubles.

| Method | Route | Auth | Service | Oracle dependency | Request | Expected result | Actual test status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GET | /health | Public | Gateway | None | GET /health | 200 gateway liveness | HTTP blocked |
| GET | /health/ready | Public | All four services | DUAL with current-schema verification in each Oracle dependency | GET /health/ready | 200 when all services are ready | Mock E2E EACCES |
| GET | /health/academic | Public | Academic | DUAL in Oracle mode | GET /health/academic | Academic database status | HTTP blocked |
| GET | /health/analytics | Public | Analytics | DUAL with current-schema verification | GET /health/analytics | Analytics dependency state | HTTP blocked |
| GET | /health/recommendation | Public | Recommendation | DUAL with current-schema verification | GET /health/recommendation | Recommendation dependency state | HTTP blocked |
| GET | /health/user | Public | User | DUAL with current-schema verification | GET /health/user | User dependency state | HTTP blocked |
| GET | /universities | Public | Academic | HEIS | GET /universities?limit=1 | Bounded list | Oracle path wired, HTTP blocked |
| GET | /catalog/:type | Public | Academic | SCHOLARS, HEIS, PUBLICATIONS, RESEARCH_AREAS, scholar links | GET /catalog/publications?universityIds=7,12&venue=conference&page=1&limit=5 | Filtered page or validation error | Driver-mocked tests pass |
| GET | /catalog/:type/:id | Public | Academic | Base entity and scholar-area links | GET /catalog/researchers/{verified-id} | 200 record or 404 | HTTP blocked |
| GET | /catalog/:type/:id/:related | Public | Academic | Verified relationship tables | GET /catalog/researchers/{verified-id}/publications | Up to 100 related records | Driver-mocked bounded route and failure propagation passed |
| GET | /catalog/:type/:id/:related/page | Public | Academic | Entity tables and relationship tables | GET /catalog/researchers/{verified-id}/publications/page?limit=5 | Bounded related records | HTTP blocked |
| GET | /search | Public | Academic | Four base entity tables and scholar links | GET /search?q=engineering&type=universities&limit=5 | Grouped result pages | HTTP blocked |
| GET | /dashboard/overview | Public | Analytics | SCHOLARS, SCHOLAR_PUBLICATIONS, HEIS, PUBLICATIONS, RESEARCH_AREAS | GET /dashboard/overview | Dataset aggregates and source indicator | Independent SQL query returned 178 publications, 136 with known citations. UI fixture passed. |
| GET | /analytics/research-trends | Public | Analytics | PUBLICATIONS | GET /analytics/research-trends | Annual counts and missing-year count | HTTP blocked |
| GET | /analytics/area-trends | Public | Analytics | RESEARCH_TREND, RESEARCH_AREAS | GET /analytics/area-trends?researchAreaId={verified-id} | Bounded periods or empty list | Live table empty, browser fixture passed |
| GET | /rankings/area-universities | Public | Analytics | AREA_HEIS_RANKING, HEIS, RESEARCH_AREAS | GET /rankings/area-universities?researchAreaId={verified-id} | Stored ranking periods with stored scores | Live table empty, driver mock and browser fixture passed |
| GET | /analytics/:type/:id | Public | Analytics | SCHOLARS, HEIS, PUBLICATIONS, SCHOLAR_PUBLICATIONS | GET /analytics/researchers/{verified-id} | Recorded and collected metrics | Driver mocks and representative read SQL passed |
| GET | /rankings/:type | Public | Analytics | SCHOLARS, HEIS, PUBLICATIONS and verified relationship tables | GET /rankings/universities?metric=publications | Ranked page | SQL rank and driver mocks passed |
| GET | /compare/:type | Public | Analytics | SCHOLARS, HEIS, PUBLICATIONS, SCHOLAR_PUBLICATIONS | GET /compare/researchers?ids={id1},{id2} | Comparison for 2–4 IDs | Representative uniqueness SQL passed, HTTP blocked |
| GET | /recommendations/:type | Public | Recommendation | RESEARCH_AREAS and related candidate tables | GET /recommendations/publications?researchAreaId={verified-id} | Evidence-based candidate page | Driver mocks only |
| POST | /auth/register | Public | User | SCHOLARS | POST /auth/register using isolated fixture credentials | 201 or safe duplicate response | Collision and guard tests passed with doubles. Live writes disabled. |
| POST | /auth/login | Public | User | SCHOLARS | POST /auth/login using authorized credentials | Token or 401 | Mock unit and repository doubles |
| POST | /auth/admin/login | Public | User | ADMIN | POST /auth/admin/login using authorized credentials | Admin token or 401 | Mock unit and repository doubles |
| GET | /auth/me | JWT | User | SCHOLARS or ADMIN | GET /auth/me | Current identity or 401 | HTTP blocked |
| GET | /users/me/preferences | Scholar JWT | User | RESEARCH_INTERESTS, FAVOURITE_SCHOLARS, FAVOURITE_PUBLICATIONS | GET /users/me/preferences | Owner-only saved items | Owner-scoped tests passed with doubles. Live HTTP blocked. |
| POST | /users/me/preferences/:kind/:entityId | Scholar JWT | User | RESEARCH_INTERESTS, FAVOURITE_SCHOLARS, FAVOURITE_PUBLICATIONS | POST /users/me/preferences/researchers/{verified-id} | Idempotent save for owner | Owner-scoped tests passed with doubles. Live HTTP blocked. |
| DELETE | /users/me/preferences/:kind/:entityId | Scholar JWT | User | RESEARCH_INTERESTS, FAVOURITE_SCHOLARS, FAVOURITE_PUBLICATIONS | DELETE /users/me/preferences/researchers/{verified-id} using an isolated fixture | Idempotent removal for owner | Owner-scoped tests passed with doubles. Live HTTP blocked. |
| GET | /admin/access | Admin JWT | Gateway + User | SCHOLARS or ADMIN for identity | GET /admin/access | 200 for admin, 403 for scholar | HTTP blocked |
| GET | /admin/overview | Admin JWT | User + Analytics | Account identity and dashboard tables | GET /admin/overview | Read-only overview or authorization error | HTTP blocked |

Recommendation history, profile updates and administrative dataset operation APIs still require implementation. Oracle registration and preferences are implemented behind the write flag. Live role, duplicate, restart and rollback scenarios require designated test accounts and gateway access.

