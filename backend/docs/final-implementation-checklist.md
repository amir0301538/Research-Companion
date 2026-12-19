# Final implementation checklist

- [x] Extract all 15 Logical Design V2 tables to `backend/data/logical-design-v2.json`; original DOCX unchanged.
- [x] Create recoverable pre-change source backup excluding actual environment files, dependencies and builds.
- [x] Implement and unit-test initial Oracle academic catalog, selected relationships, dashboard/yearly trends, provisional recommendation reads, and scholar/admin account reads. All need real schema and live execution checks.
- [x] Move dashboard researcher preview and analytics activity charts off the 20-record compatibility hook.
- [x] Add mock authenticated per-account interests and researcher/publication favourites; test gateway-to-user flows and selected UI actions.
- [x] Keep Oracle writes disabled by default and add transaction rollback tests; prepared writes remain unconnected and unverified.
- [ ] Finish Oracle academic filters, analytics rankings/comparisons, stored trends/rankings, recommendation history, safe user/personalization writes, and physical-schema support.
- [ ] Complete frontend dynamic-content cleanup, all supported controls, stale-response protection for preference mutation races, browser journeys and responsive coverage.
- [ ] Run live schema compatibility checks and queries with Agha; obtain approval for writes and validated recommendation methodology.
