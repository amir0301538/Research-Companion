# Research Companion — Scholar Catalogue Regression Fix

## Live acceptance status

Blocked by this session's Windows execution restrictions. Direct and pooled Oracle diagnostics returned `NJS-503 / EACCES`. A separate Node socket probe returned `EACCES` for both `localhost` and `127.0.0.1` on ports 1521, 3000, 4001–4004, and 5173. `Get-NetTCPConnection` could not access CIM, and `netstat` did not expose the listener owners to this session. An escalation request was automatically rejected because sandbox approvals are disabled. No processes were stopped.

The application’s live HTTP 503 cause remains unconfirmed. Source inspection confirmed an unconditional `SCHOLARS.GOOGLE_SCHOLAR_ID` dependency. On a schema without that column, the Oracle error would be `ORA-00904`, which the repository maps to HTTP 503. The previous export is historical evidence only.

## Repair

- Researcher listings, details, search, related records and administrator listings now retry the same SQL with a null image-ID projection when Oracle specifically rejects `GOOGLE_SCHOLAR_ID`. The fallback preserves filters, pagination, academic fields, and original errors for unrelated SQL failures.
- The same compatibility handling applies to analytics, rankings, comparisons, recommendations, saved recommendation history, favourites, and scholar account retrieval. A valid direct database ID takes precedence. For legacy rows, the existing public `SCHOLAR_PROFILE_URL` can supply a validated Google Scholar user ID, matching the importer’s identity convention. The application uses the ID to request the local photo. An unavailable identity is null. This work makes no assumption about a relationship with `SCHOLARS_EXT`.
- The researcher page shows active criteria from the current URL-backed state. Empty metric controls are unbounded, and Reset and Clear all use the existing reset action.
- The image folder contains 44 JPGs and one SVG. The Oracle audit now reports relevant object types, column definitions and keys, plus academic and file-match counts when it can connect.
- Oracle schema, academic records, credentials, routine-write configuration, CORS configuration, and image files were preserved.

## Test results

All five backend builds and ESLint passed. Jest reported 64 passed and one Windows symbolic-link case skipped across 12 suites. The run included the original local JPG and SVG byte checks through the Nest HTTP adapter. Frontend build and lint passed. Vitest passed 42 tests, including the unfiltered defaults and the active-criteria mapping.

Live requests to gateway readiness, the three requested catalogue URLs, the example JPEG and the default SVG returned `EACCES` before receiving any HTTP response. Chrome attempted both real researcher URLs without request interception and returned `ERR_NETWORK_ACCESS_DENIED`. The startup attempts reported occupied ports, including gateway 3000, academic 4001, analytics 4002, and Vite 5173. The updated stack could not be verified as running. No real browser screenshot was captured.

## Main changes by file

- `backend/libs/database/src/scholar-identity-query.ts` and `backend/libs/contracts/src/scholar-image.ts` implement the optional SQL projection and validated stored-profile identity.
- The academic, analytics, recommendations, and user Oracle repositories use the optional projection on scholar reads.
- `backend/scripts/check-scholar-images.cjs` verifies the live schema and computes local image matches when Oracle is accessible. `backend/test/scholar-identity-regression.spec.ts` exercises the optional-column failure and confirms that unrelated SQL errors still propagate.
- `frontend/src/services/catalogQuery.js`, `frontend/src/components/forms/UniversityFilters.jsx` and the researcher filter section use consistent checkbox, criteria, and request state. The catalog query tests cover explicit numeric bounds and unfiltered defaults.
- `frontend/tests/oracle-scholar-catalogue.cjs` adds a read-only live verification run. It compares three catalogue responses with independent Oracle queries, checks the original media bytes, and exercises search, filters, pagination, and profile navigation on both origins without intercepting requests. It writes each live screenshot only after that origin's browser assertions pass.

## Live verification requirements

Use an approved Windows execution session with access to process ownership diagnostics and to `localhost` and `127.0.0.1` on ports 1521, 3000, 4001–4004, and 5173. The read-only audit is `node scripts/check-scholar-images.cjs` from `backend`. The updated services can then be verified against the actual database using `/api/v1/health/ready` and `/api/v1/catalog/researchers`, followed by the scholar page on both frontend origins.

Run `node tests/oracle-scholar-catalogue.cjs` from `frontend` after bringing up the corrected services on the original ports. The first attempt stopped at gateway readiness with `EACCES`, before any database comparison, browser assertion, or screenshot ran.
