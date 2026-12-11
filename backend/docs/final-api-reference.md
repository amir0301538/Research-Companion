# Current API reference

All routes use `/api/v1`. Existing academic and analytics routes remain documented in `phase-2-api-reference.md`; mock catalog filters added in Phase 2.1 are in `phase-2.1-report.md`. New routes:

| Method | Route | Behavior |
|---|---|---|
| GET | `/health/recommendation`, `/health/user` | Service reachability, mode and repository readiness; gateway readiness now checks all four downstream services. |
| GET | `/recommendations/:type?researchAreaId=...&page=1&limit=20` | type researchers/publications/universities; provisional association-only mock results, explanations and pagination; invalid input 400, unknown area 404, Oracle pending 503. |
| POST | `/auth/register` | `{name,email,password}` creates a non-persistent USER only in mock development; validated, throttled, duplicate 409. |
| POST | `/auth/login` | `{email,password}` returns short-lived bearer token, expiry and safe profile; invalid credentials 401, throttled. |
| GET | `/auth/me` | Bearer token required; profile is fetched from User Service; missing/invalid token 401. |
| GET | `/admin/access` | Bearer token and server-verified ADMIN role required; normal user 403. No admin provisioning exists. |

Academic endpoints remain public. Dependency failure and timeouts map to 503/504; the gateway remains live. See Swagger `/api/docs`. No persistent user, administrative write, server-side logout or refresh API exists.
