# Phase 2.1 gap analysis

Baseline inspection, 27 November 2026. No verified live Oracle schema or connection was found; the ERD is design evidence. Both project directories were already untracked. Baseline backend lint and 15 tests passed; frontend lint, build and 31 tests passed. Backend three-app build was started separately.

| Feature | Current implementation | Remaining work | Database dependency | Planned resolution |
|---|---|---|---|---|
| Academic lists | Gateway catalog API pages/filter/sorts fixtures; frontend eagerly loads 100/type and slices locally | Connect list requests and pagination metadata to controls; cover supported filters and URL state | Oracle mappings unverified | Extend validated mock contracts and wire lists; retain pending Oracle |
| Detail/related records | Detail and relation APIs exist, UI finds records in eager catalog | Fetch requested entity and relations directly; remove misleading mock-specific values | Verified schema required for real data | API-backed loading/error/empty states |
| Search | Grouped API, first 20 shown | Add group selection and pagination | Oracle search pending schema | Extend mock query contract and UI |
| Analytics/dashboard | Overview, year series, entity metrics; some charts/text are static | Connect available series, distinguish null/partial | Oracle aggregation pending | Render real fixture-derived outputs and mark unavailable metrics |
| Rankings/comparisons | Mock API and partial UI; area influence unavailable | Test ties, pagination and failure paths | Area-specific relationships unverified | Use transparent metrics; leave unsupported scores unavailable |
| Configuration/health | Three local TCP apps, mode checks and timeout | Verify startup and no fallback, error recovery | Live Oracle unavailable | Test mock and controlled failures |
| Oracle handover | Read-only metadata script; incomplete referenced FK columns/routine list | Extend owner-filtered queries and collaborator instructions | Live execution needs collaborator | Prepare script without asserting live success |
| UI integrity | Design-derived entity values and pipeline claims remain | Audit and replace/mark unsupported content | Some actual facts unavailable | Preserve layout and display unavailable states |
| Verification | Prior representative browser checks | Run current tests and available browser journeys | Live Oracle blocked | Report actual pass/fail/untested results |
