# Phase 2 API reference

Base `/api/v1`; Swagger `/api/docs`. Gateway `Phase2Controller` forwards to TCP services; `ApiController` retains Phase 1 endpoints. All Phase 2 operations are mock-only pending schema verification. Invalid input is 400, unknown entity 404, unavailable dependency/repository 503, timeout 504, unexpected error 500. No credentials or SQL are returned. Mock responses are demonstration data.

| GET route | Message pattern | Request and result |
|---|---|---|
| `/health`, `/health/academic`, `/health/analytics`, `/health/ready` | `academic.health.ping`, `academic.health.readiness`, `analytics.health` | Gateway liveness, individual service state, or readiness requiring both services |
| `/universities?limit=1` | `academic.universities.list` | Phase 1 compatibility; plain array, limit 1–100 |
| `/catalog/:type` | `academic.catalog.list` | type researchers, publications, universities, research-areas; validated `q,page,limit,universityId,researchAreaId,researcherId,yearFrom,yearTo,sortBy,sortOrder`; unsupported entity/filter combinations return 400; `{data,pagination,source}` |
| `/catalog/:type/:id` | `academic.catalog.detail` | Single fixture record or 404 |
| `/catalog/:type/:id/:related` | `academic.catalog.related` | Supported researcher-publication/area, university-researcher/publication/area, area-researcher/publication/university, publication-researcher/area relations; array |
| `/search?q=...&page=1&limit=20` | `academic.search` | Grouped paginated catalog results; filters besides q/page/limit are rejected |
| `/dashboard/overview` | `analytics.dashboard` | Dataset counts, known/unknown citations, yearly counts |
| `/analytics/research-trends` | `analytics.trends` | Recorded publication years and unknown-year count; historical citation series null |
| `/analytics/:type/:id` | `analytics.entity.metrics` | type researchers or universities; fixture entity, collected counts, citation coverage and years |
| `/rankings/:type?metric=citations&page=1&limit=20` | `analytics.ranking` | type researchers/universities; supported metric/filter combinations, stable competition ranks, paginated result |
| `/compare/:type?ids=umar-khan,takreem-haider` | `analytics.comparison` | 2–4 unique IDs; array of entity metric summaries |

`GET /catalog/researchers?universityId=hamdard&limit=1` returns `{ "data": [{ "id": "umar-khan", ... }], "pagination": { "page": 1, "limit": 1, "total": 1, "totalPages": 1 }, "source": "mock" }`; `...` denotes omitted fields, not a literal JSON key. Lists default page 1 and limit 20, maximum 100. Year filters only apply to publications, university and area filters to researchers/publications; researcher filter to publications. Supported sort fields vary by entity and are allowlisted. Dynamic IDs are validated at the RPC boundary. The APIs do not yet expose area-specific analytics, every individual feature route, or database-backed pagination.
