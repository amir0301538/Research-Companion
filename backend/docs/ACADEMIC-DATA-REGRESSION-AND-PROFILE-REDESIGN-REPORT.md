# Academic data regression fixes and profile redesign

> Latest evidence review: 6 December 2026, Pakistan time. The laptop ZIP confirms live Oracle and all service readiness; the academic data audit still fails. See section 18 for stale-process analysis and guarded restart commands. Section 17 describes the earlier sandbox-only attempt.

Date: 5 December 2026 (Pakistan time)

Project: `C:\Users\Computer House\Documents\Research companion FYP\Project`

## Completion status

The four source changes are implemented. Builds, lint, unit tests, and controlled browser checks have been exercised. **Live Oracle acceptance is blocked by this execution session's network restrictions. This report does not claim that the running Oracle-backed website has passed acceptance.**

| Issue | Implemented changes | Live acceptance |
| --- | --- | --- |
| University counts and metrics | Independent affiliation/publication aggregations, complete response mapping, metric labels, details, comparison, recommendations, sorting and navigation | Blocked |
| Research-area icons and metrics | Shared semantic icon families, fallback icon, relationship counts, actual assigned publication counts, optional stored growth records | Blocked |
| Academic source links | Extension-aware scholar identity, canonical profile URLs, publication source metadata discovery, validated external anchors | Blocked |
| My Profile and Edit Profile | Responsive account dashboard, API-backed activity, interests, accessible edit dialog, validation, shared account updates | Controlled UI checks passed; Oracle persistence blocked |

No existing server was stopped or restarted. The live service adoption of the rebuilt code is unverified. Restarting the application without inspecting active classification work could interrupt the separately managed NLP work, so this task did not do that.

## 1. Inspection, backups and preservation

The complete attached prompt was read: 793 lines. The initial Git tree already contained a modified `.gitignore` and untracked backend, frontend, NLP, dataset, documentation and setup files. That pre-existing work was retained.

Affected implementation trees were backed up before editing:

`output/academic-regression-20261205/backup/`

The backup includes backend applications, libraries and tests, frontend source and tests, and the two frontend configuration files subsequently changed. No private environment file was copied into the deliverables or printed.

Read-only inspection covered catalogue SQL and mappings, analytics/rankings, recommendations, account DTOs and guards, profile persistence implementation, gateway routing, shared account state, cards, detail pages, research interests, source handlers, icon dependencies, and existing tests. There was no applicable additional repository AGENTS.md found in the inspected application trees.

## 2. University root causes

The Oracle catalogue definition selected only HEI identity, name and location. Its mapper returned no scholar count, publication count, citations, h-index aggregation or linked scholar name. The React card rendered a missing scholar count as zero; other omitted fields became blank or unavailable. This is a confirmed response-contract defect in the source. It is not evidence that Oracle contained zero scholars.

The old university detail design also contained static placeholder values and stale explanatory text. Its publication overview looked for `entity.researchers`, while the catalogue supplied neither `researchers` nor `scholars`. The directory's area action opened the global research-area directory rather than the university's related areas. Its scholar link used a URL parameter the request builder did not forward. Several university sort options lacked matching backend SQL.

No live physical-schema or affiliation-data defect is claimed: Oracle access was denied before metadata could be retrieved.

## 3. University metric definitions and SQL

| Response field | Definition |
| --- | --- |
| `scholars` / `researchers` | Actual SCHOLARS rows affiliated through `SCHOLARS.HEI_ID = HEIS.HEI_ID` |
| `publications` | Unique PUBLICATIONS rows having an authorship link through an affiliated scholar |
| `citations` | Sum of available citation counts on those unique publication rows; null if none are known |
| `knownCitationCount` | Number of linked publication records with a known citation value |
| `averageScholarHIndex` | Average of non-null affiliated scholar H_INDEX values; null if none exist |
| `researcherId` / `researcherName` | A deterministic example affiliated scholar, selected by scholar ID; no influence ranking is implied |
| `areaIds` / `areaNames` | Distinct declared research areas of affiliated scholars |

The UI labels the average **Average Scholar H-index**. It is not presented as the university's own h-index. All counts describe the indexed dataset, not a university's complete academic output.

Reviewed query shape:

```sql
SELECT COUNT(*)
FROM SCHOLARS us
WHERE us.HEI_ID = h.HEI_ID
```

```sql
SELECT COUNT(*)
FROM PUBLICATIONS up
WHERE EXISTS (
  SELECT 1
  FROM SCHOLAR_PUBLICATIONS usp
  JOIN SCHOLARS us ON us.SCHOLAR_ID = usp.SCHOLAR_ID
  WHERE us.HEI_ID = h.HEI_ID
    AND usp.PUBLICATION_ID = up.PUBLICATION_ID
)
```

The same publication predicate scopes SUM(CITATION_COUNT). AVG(H_INDEX) is calculated in a separate scholar aggregation. These independent subqueries prevent a scholar's areas and coauthors from multiplying publication or citation counts.

University-specific scholar and area relationships do not apply the global public-discovery eligibility filter. Analytics university counts and researcher rankings use the same affiliation scope. Existing recommendation ordering and association methodology were preserved; university candidate responses now include the relevant aggregate fields.

## 4. Actual Oracle university counts before and after

| University | Before: directly verified Oracle scholar count | After: directly verified Oracle scholar count |
| --- | --- | --- |
| Air University | Not verified: EACCES | Not verified: EACCES |
| Bahria University | Not verified: EACCES | Not verified: EACCES |
| COMSATS University Islamabad | Not verified: EACCES | Not verified: EACCES |
| Capital University of Science and Technology | Not verified: EACCES | Not verified: EACCES |

There were no academic data writes or schema changes. The reported zero-card symptom must not be substituted for an independently measured database count. Historical CSVs, screenshots and prior database totals were not used as live data.

## 5. Research-area root causes and implementation

The old repository read nullable stored `RESEARCH_AREAS.TOTAL_SCHOLARS` and `TOTAL_HEIS`. The card interpolated a null value into “null active”. It also hardcoded “0 classified”. The card expected `record.icon`, but the Oracle response provided no icon field. Detail-page placeholders compounded the inconsistency.

Scholar counts now use distinct declared SCHOLAR_RESEARCH_AREAS associations to actual scholar rows. University counts use distinct non-null affiliations of those scholars. Publication counts and available citations use `PUBLICATIONS.RESEARCH_AREA_ID`. Declared scholar areas and publication classifications remain separate; this task applied no classifications.

The catalogue checks USER_TAB_COLUMNS before optionally reading existing RESEARCH_TREND fields. When available, it returns the latest stored growth rate and period. A genuine stored zero remains zero; absent/null growth displays “Not calculated”. No velocity algorithm, inference or new calculation was introduced. Research-area detail pages retain access to the existing recorded trend interface.

`ResearchAreaIcon` and `getResearchAreaIcon` use the already-installed Material Symbols library. Lucide was not installed, and no new icon dependency was added. Name normalization is limited to icon selection: case, punctuation, whitespace and abbreviations such as A.I/AI are handled consistently. Security, neural networks, networks, language, vision, data, software, hardware, education and other semantic families receive meaningful icons. Unknown future names automatically receive `menu_book`.

The component is used on area cards and details, interest selectors/chips, dashboard interests, publication area badges, related areas and recommendation area context. Oracle names and IDs are unchanged. No NLP inference is used for icon selection.

## 6. Source-link root causes and database field handling

Confirmed code defects:

- The shared `source` action always displayed “Academic source unavailable”, without consulting the record.
- Publication mapping explicitly returned `sourceUrl: null`.
- The former optional scholar-ID compatibility path discarded a missing primary ID column without checking the extension table.

Physical field locations remain **unverified in this session**. The implementation supports the following schema-discovered sources; this is not a claim that every listed column exists in the live database:

| Purpose | Supported physical locations/fields |
| --- | --- |
| Scholar profile URL | Existing application field `SCHOLARS.SCHOLAR_PROFILE_URL` |
| Scholar public identifier | Primary GOOGLE_SCHOLAR_ID, or schema-confirmed `SCHOLARS_EXT.GOOGLE_SCHOLAR_ID` correlated by SCHOLAR_ID when the primary column is absent |
| Publication URLs | Schema-confirmed bibliographic URL columns in PUBLICATIONS and PUBLICATIONS_EXT correlated by PUBLICATION_ID |
| DOI | Schema-confirmed DOI column in those publication tables |

Publication fields recognized include SOURCE_URL, PUBLICATION_SOURCE_URL, PUBLICATION_URL, PUBLICATION_LINK, ARTICLE_URL, PAPER_URL, PUB_URL, URL, LINK, GOOGLE_SCHOLAR_URL, GOOGLE_SCHOLAR_PUBLICATION_URL, SCHOLAR_PUBLICATION_URL, SCHOLAR_URL, PUBLISHER_URL and DOI. Unsupported binary/LOB fields are excluded from scalar URL projections. If the live schema uses another source column or relationship, live inspection is still needed to extend the mapping.

The scholar compatibility helper checks metadata before referencing extension columns, preserves query binds/filtering/pagination, caches the selected optional projection, and propagates unrelated Oracle errors. Conflicting extension IDs return null rather than selecting an arbitrary identity. It remains compatible with the local-image identity contract.

## 7. Source-link behavior and security

A valid stored Google Scholar profile URL takes precedence. Otherwise, a valid actual public identifier constructs:

`https://scholar.google.com/citations?user=ENCODED_PUBLIC_ID`

Internal Oracle IDs are never used as public identifiers. Publication sources retain Google Scholar, publisher, generic original-publication and DOI distinctions. DOI URLs are constructed only from a syntactically valid stored DOI. No publication identifier or generic Scholar search URL is generated.

Backend and frontend validate HTTP/HTTPS URLs and reject unsafe schemes, credentials and control characters. Shared source anchors use `target="_blank"` and `rel="noopener noreferrer"`. Genuine missing data shows a meaningful unavailable state. Cards, favourites, detail pages, related publications/scholars and recommendation results use the source information or resolve it through the existing catalogue detail endpoint.

**Live scholar links verified: 0. Live publication links verified: 0.** The number of valid links actually present in Oracle is unknown. The actual identifier and external destination for `/researchers/6` could not be read. Controlled tests verify extraction, construction and safe rendering, but do not establish a real record's destination or successful Google Scholar page loading.

## 8. Profile and edit experience

The profile now contains a breadcrumb, page heading, account hero with a restrained navy/blue cover, initials avatar, actual name/email, a friendly member role, and prominent Edit Profile actions. Registered accounts are not assigned an indexed scholar's identity or fabricated academic statistics.

Activity tiles obtain research-interest and favourite counts from `/users/me/preferences`, and the recommendation-history count from its pagination total. Failed requests display unavailable/retry states. Research interests resolve their actual catalogue names and reuse the shared icons. Account information and functional management rows link to the existing interests, scholar favourites, publication favourites and history routes. Sign out uses the existing session-clearing behavior. Unsupported security settings and photo uploading were not added.

The edit experience is a native accessible modal dialog with focus containment/restoration, Escape/cancel handling, name validation, a read-only email explanation, saving/error/success states and a polished personal-information form. Name is the only editable field, matching the existing DTO and `PATCH /users/me/profile` route. Dialog closure asks before discarding dirty changes; browser unload receives an unsaved-change warning.

A successful server response updates the profile and Redux account state. Header and sidebar already consume that shared state; their name and initials update accordingly. Failed writes retain the form and leave the displayed saved account name unchanged. No optimistic write-success claim is made. Existing memory-only session behavior was retained, so a page refresh can require signing in again.

**Oracle profile persistence, refresh/re-login persistence and an actual authenticated live account remain unverified.** No real account or test-account name/password was changed during this task.

## 9. API coverage

Existing routes remain in place:

- `/catalog/universities`, university details and related scholar/publication/research-area pages.
- `/catalog/research-areas`, details, related records and research-area sorting.
- `/catalog/researchers`, details/search/related responses and optional scholar identities.
- `/catalog/publications`, details/search/related responses and publication sources.
- `/analytics/universities/:id`, `/compare/universities`, university rankings and recommendation results.
- Existing `/auth/me`, `/users/me/preferences`, `/users/me/recommendation-history` and profile PATCH.

The gateway already forwards repository results; no new API route or schema migration was needed. The React application uses JavaScript/JSX rather than frontend TypeScript interfaces. Catalogue mappings and request parameters were updated at their actual implementation points.

## 10. Tests and responsive checks

The final machine-readable unit results are saved under `output/academic-regression-20261205/` as `backend-test-results.json` and `frontend-test-results.json`.

Backend checks include university mapping and independent publication SQL, affiliation filtering, distinct area membership, optional extension identity, bound queries, stored zero growth, publication URL discovery, unsafe URLs, DOI validation, and existing profile/authentication/authorization coverage. All five application builds were run; the Academic build was repeated after the final stored-growth change. Backend ESLint passed. The final full Jest run passed **81 tests**, with **0 failures** and **2 existing skipped cases**, across 15 discovered suites (14 passing, one environment-gated suite skipped). The final run enabled the original local-image byte verification.

Frontend build and ESLint passed. Vitest passed **47 tests** across eight files. Added rendering tests cover real response fields, metric labels, university navigation, normalized/fallback icons, genuine zeros versus unknown values, and secure/missing source links.

**Nine controlled Chrome/Playwright tests passed**: four new profile/area UI tests and five existing scholar-avatar journeys. Profile checks cover successful shared-state updates, failed saves without false success, validation, read-only email, discard protection and the five widths below. The existing avatar fixture was completed with the missing analytics response and its registered-account assertion updated for the requested initials avatar. Image transition waits retry transient element replacement; image-byte, identity and decoded-size assertions were retained.

| Width | Controlled rendered profile result | Live Oracle profile result |
| --- | --- | --- |
| 1440 px | Passed, including dialog and horizontal overflow check | Blocked |
| 1280 px | Passed | Blocked |
| 1024 px | Passed | Blocked |
| 768 px | Passed | Blocked |
| 375 px | Passed | Blocked |

These tests load the actual frontend production bundle, with explicitly controlled API data. They are component-integration evidence, **not substitutes for final live acceptance**. No controlled academic response was used by the separate live acceptance script.

The original local JPG and default SVG passed byte-for-byte Nest/Express adapter checks with the real image directory configured for that test. The directory still contains 44 JPG files. This verifies local media behavior, not gateway reachability in the running stack.

The existing cross-process integration test was attempted and failed before acceptance at `connect EACCES 127.0.0.1:31347`. Its isolated test processes were cleaned up by its own finally block. An existing real-server browser smoke test was attempted and failed at navigation with ERR_NETWORK_ACCESS_DENIED. The remaining dependent live journeys could not execute.

## 11. Live Oracle and browser evidence

`node backend/scripts/verify-academic-regression.cjs` was attempted. It uses the private existing configuration and read-only access. It failed before Oracle metadata retrieval with NJS-503 / EACCES. Gateway readiness and both frontend HTTP probes also returned EACCES before an HTTP response was available.

The prepared audit compares direct Oracle rows with API totals using independent in-memory set aggregation of affiliations and authorship, checks area relationships and discovers actual source columns. It writes real results only after a successful connection. It performs no academic updates.

`node frontend/tests/oracle-academic-regression.cjs` was attempted without request interception. Chrome could not navigate to either actual frontend origin. Both returned ERR_NETWORK_ACCESS_DENIED. This does not establish that Oracle is down, that the application itself is broken, or that Windows firewall settings need changing. The selected execution session is not allowed to reach those ports.

Evidence:

- `output/academic-regression-20261205/live-oracle-verification.json`
- `output/academic-regression-20261205/live-browser-verification.json`
- `output/academic-regression-20261205/screenshots/1-browser-access-blocked.png`
- `output/academic-regression-20261205/screenshots/2-browser-access-blocked.png`

The two screenshots show Chrome's access-denied page. They do not show fixed application screens.

## 12. Requested screenshot acceptance

| Requested screenshot | Actual outcome |
| --- | --- |
| Corrected Universities Directory | Blocked before page load |
| University detail metrics | Blocked |
| Research-area dynamic icons | Blocked live; controlled render tested |
| Research-area detail metrics | Blocked |
| Scholar source link | Blocked; actual record 6 not read |
| Publication source link | Blocked; no actual external publication opened |
| My Profile | Blocked live; controlled UI tested |
| Edit Profile | Blocked live; controlled UI tested |
| Profile validation/success | Blocked live; controlled behavior tested |
| Mobile profile | Blocked live; controlled widths tested |

No synthetic screenshot is presented as an Oracle-backed success screenshot.

## 13. NLP protection

No model, training dataset, classifier algorithm, registry, inference policy, importer, automation configuration or startup script was edited. No retraining, inference run, classification assignment, pipeline activation or pause was requested. Existing application/Oracle processes were not terminated.

An inventory of **42,933 files** under `nlp` and `datasets` showed no size/mtime changes or removals compared with the pre-edit inventory. The method is explicitly recorded in `protected-inventory-comparison.json`; it is not described as a cryptographic model audit. Backed-up classification application source files also remained byte-identical.

The environment-gated real Python worker integration test stayed disabled. A Windows symlink-specific case remains skipped by its existing platform condition. Existing tests were not deleted or relaxed to force a pass.

## 14. Remaining limitations and completion requirements

The task cannot honestly be marked fully complete under the prompt's mandatory live acceptance criteria. A local execution session with permitted access to Oracle 1521, gateway 3000, downstream ports 4001–4004 and frontend 5173 is still required. The running code must be updated without interrupting active NLP work. Both audit scripts can then be rerun.

Live metadata, constraints and source-field names must be confirmed; each university/area API value must be matched to Oracle and the rendered UI; record 6 and additional real source links must be opened; an authorized existing test account must verify persisted profile updates and re-login; and the ten requested application screenshots must be captured. The current browser script supports authenticated profile reads/validation when approved test credentials are supplied privately, but does not itself perform a profile persistence write.

No firewall, antivirus, Oracle authentication, write flag or private credential was changed to bypass the restrictions. No Git commit or push was performed.

## 15. Modified files

The exact source/config/test list is recorded in `output/academic-regression-20261205/modified-files.json`. It is also appended below after the final verification pass.


- `backend/apps/academic-service/src/oracle-catalog.repository.ts`
- `backend/apps/analytics-service/src/oracle-analytics.repository.ts`
- `backend/apps/recommendation-service/src/oracle-recommendation.repository.ts`
- `backend/libs/contracts/src/academic-source.ts`
- `backend/libs/contracts/src/index.ts`
- `backend/libs/database/src/academic-metrics.ts`
- `backend/libs/database/src/index.ts`
- `backend/libs/database/src/scholar-identity-query.ts`
- `backend/test/academic-regression.spec.ts`
- `backend/test/oracle-analytics.spec.ts`
- `backend/test/oracle-catalog.spec.ts`
- `backend/test/scholar-identity-regression.spec.ts`
- `frontend/src/components/cards/PublicationCard.jsx`
- `frontend/src/components/cards/RelatedRecords.jsx`
- `frontend/src/components/cards/ResearchAreaCard.jsx`
- `frontend/src/components/cards/ResearcherCard.jsx`
- `frontend/src/components/cards/UniversityCard.jsx`
- `frontend/src/components/common/AcademicMetrics.jsx`
- `frontend/src/components/common/AcademicSourceLink.jsx`
- `frontend/src/components/common/AppHeader.jsx`
- `frontend/src/components/common/PageController.jsx`
- `frontend/src/components/common/PublicationArea.jsx`
- `frontend/src/components/common/ResearchAreaIcon.jsx`
- `frontend/src/components/common/Sidebar.jsx`
- `frontend/src/components/forms/InterestPicker.jsx`
- `frontend/src/components/ui/Modal.jsx`
- `frontend/src/components/ui/RecordedAreaSeries.jsx`
- `frontend/src/pages/Dashboard/components/DashboardPageExploreResearchAreasSection.jsx`
- `frontend/src/pages/Dashboard/components/SavedInterests.jsx`
- `frontend/src/pages/Profile/profile.css`
- `frontend/src/pages/Profile/ProfilePage.jsx`
- `frontend/src/pages/Publications/components/PublicationDetailsPagePublicationInformationSection.jsx`
- `frontend/src/pages/Publications/components/PublicationDetailsPagePublicationTitleFromDatabaseSection.jsx`
- `frontend/src/pages/Rankings/components/ComparisonPanel.jsx`
- `frontend/src/pages/Recommendations/components/ProvisionalRecommendations.jsx`
- `frontend/src/pages/ResearchAreas/components/ResearchAreasPageSection1Section.jsx`
- `frontend/src/pages/ResearchAreas/ResearchAreaDetailsPage.jsx`
- `frontend/src/pages/ResearchAreas/ResearchAreasPage.jsx`
- `frontend/src/pages/Researchers/components/ResearcherDetailsPageAcademicOverviewSection.jsx`
- `frontend/src/pages/Researchers/components/ResearcherDetailsPageProfDrUmarShahbazKhanSection.jsx`
- `frontend/src/pages/Universities/components/UniversitiesPageExploreUniversityResearchPerformanceSection.jsx`
- `frontend/src/pages/Universities/components/UniversitiesPageSection2Section.jsx`
- `frontend/src/pages/Universities/UniversitiesPage.jsx`
- `frontend/src/pages/Universities/UniversityDetailsPage.jsx`
- `frontend/src/services/catalogQuery.js`
- `frontend/src/utils/academicRegression.test.jsx`
- `frontend/src/utils/academicSource.js`
- `frontend/src/utils/format.js`
- `frontend/src/utils/researchAreaIcon.js`
- `frontend/tests/academic-ui.e2e.cjs`
- `frontend/tests/browser.e2e.cjs`
- `frontend/tests/oracle-academic-regression.cjs`
- `frontend/tests/oracle-browser.cjs`
- `frontend/tests/scholar-avatars.e2e.cjs`
- `frontend/vite.config.js`
- `frontend/playwright.config.cjs`
- `backend/scripts/verify-academic-regression.cjs`
- `backend/docs/ACADEMIC-DATA-REGRESSION-AND-PROFILE-REDESIGN-REPORT.md`

## 16. Final verification summary

| Check | Result |
| --- | --- |
| Backend application builds | All five passed; Academic rebuilt after final change |
| Backend lint | Passed |
| Backend full unit/adapter tests | 81 passed, 0 failed, 2 skipped |
| Frontend production build and lint | Passed |
| Frontend unit/render tests | 47 passed, 0 failed |
| Controlled browser tests | 9 passed |
| Existing cross-process integration | Blocked by EACCES |
| Live Oracle/HTTP acceptance | Blocked by EACCES |
| Actual browser on both origins | Blocked by ERR_NETWORK_ACCESS_DENIED |
| Protected NLP/dataset inventory | 42933 checked; 0 changed; 0 removed |
| Git commit/push | Neither performed |

Existing skipped tests:

- scholar media ignores a link to an image outside the directory
- runs the real Python worker on new registry entries, deduplicates and retains legacy on artifact failure

The final status remains: **implemented and locally regression-tested; live acceptance incomplete because access is blocked**.

## 17. Final live acceptance follow-up — 6 December 2026

No product implementation or redesign was repeated during this follow-up. Only verification tooling and this documentation were updated.

### Fresh observed results

| Check | Observed result |
| --- | --- |
| Existing db-check.cjs --direct | NJS-503 / EACCES before a connection could be established |
| Gateway readiness on 127.0.0.1:3000 | EACCES; no HTTP health response received |
| localhost:5173 | HTTP probe EACCES; Chrome ERR_NETWORK_ACCESS_DENIED |
| 127.0.0.1:5173 | HTTP probe EACCES; Chrome ERR_NETWORK_ACCESS_DENIED |
| Process/port inspection | Access to a CIM resource was not available to the client |
| Supported command-tool escalation | Automatically rejected by session approval policy: sandbox_approval=false, request_permissions=false |
| University/area Oracle → API → UI comparison | Not executed successfully; actual values remain unknown |
| Real scholar/publication destinations, including record 6 | Not verified |
| Actual profile persistence | Not executed; no account credentials supplied and local access denied |
| Stale service restart | None performed; owners, launchers and active NLP work could not be safely inspected |

The rejection happened at the command execution boundary. It was not an Oracle authentication error, an application HTTP 503, or evidence that Oracle is stopped. The supported escalation mechanism was tried once for the existing read-only database diagnostic and was refused automatically; there is no interactive approval prompt available under this session policy. No alternate tool or security-setting change was used to bypass that boundary.

### Actual evidence created in this follow-up

The full no-write Windows runner was exercised without profile credentials. It completed its packaging/error-handling path and recorded the same real access restrictions:

- output/final-live-acceptance-20261206-090849/run-summary.json
- output/final-live-acceptance-20261206-090849/process-and-port-evidence.json
- output/final-live-acceptance-20261206-090849/oracle-connectivity.txt
- output/final-live-acceptance-20261206-090849/live-oracle-verification.json
- output/final-live-acceptance-20261206-090849/live-browser-verification.json
- output/final-live-acceptance-20261206-090849/screenshots/1-browser-access-failed.png
- output/final-live-acceptance-20261206-090849/screenshots/2-browser-access-failed.png
- output/final-live-acceptance-20261206-090849.zip

The screenshots show real Chrome access-denied pages on the requested two origins. They are not screenshots of corrected features. No successful application screenshot or real Oracle metric is claimed.

### Exact commands for the laptop owner

Open a normal Windows PowerShell window outside Codex's restricted execution context:

```powershell
Set-Location 'C:\Users\Computer House\Documents\Research companion FYP\Project'
.\scripts\Run-LiveAcceptance.ps1 -TestProfilePersistence
```

Enter an existing authorized example.test account email and its hidden password when prompted. Do not send the password in chat. The profile check uses the real edit form and a read-only Oracle connection to verify the committed result, refresh/re-login, then restoration of the original account name. The runner does not create users, change passwords or enable writes. It refuses an account linked to academic records. If the original name is already unchanged after a rejected write, cleanup records that fact without attempting another write.

Without approved test-account credentials, omit -TestProfilePersistence to collect all available read-only evidence. Profile acceptance will remain explicitly incomplete.

The command prints the exact output ZIP path under Project/output. Attach that ZIP to this conversation so the direct Oracle results, actual screenshots, runtime health and process freshness can be assessed and this report can be updated with measured results. Passwords, tokens, .env, models and datasets are excluded. The detailed runbook is backend/docs/FINAL-LIVE-ACCEPTANCE-WINDOWS-RUNBOOK.md. If local script execution policy prevents the runner, return the error instead of disabling security; individual read-only commands are provided in the runbook.

The runner deliberately performs no restarts. On the real laptop it collects owners, creation/build timestamps, parent manager hints and Python process IDs. These are needed to distinguish stale application code from a shared launcher that may terminate active NLP work. Generic taskkill or kill-all commands are inappropriate without that evidence.

### Why the two backend tests were skipped

1. **Windows symlink boundary case** — backend/test/scholar-media.spec.ts sets supportsPortableSymlinks to process.platform !== 'win32'. On Windows, it.skip is therefore selected for the test that creates a symbolic link outside the image folder. This is an existing platform guard, not a failed test or a new suppression. The other media cases, including actual JPG/default-SVG bytes, passed in the prior run.
2. **Real Python worker integration** — backend/test/post-training-worker.spec.ts selects it only when RC_POST_TRAINING_INTEGRATION=1; otherwise it.skip is selected. The test launches the real worker with isolated registries/model artifacts. That opt-in flag was not enabled, preserving the instruction not to run or interfere with NLP work. This follow-up does not propose enabling it merely to eliminate the skip.

### Follow-up verification tooling

- scripts/Run-LiveAcceptance.ps1: process/network diagnostics, secure test-account prompting, orchestrated real checks and sanitized evidence archive.
- frontend/tests/final-live-acceptance.cjs: separate live browser checks for both origins, actual metrics and sources, real local image-byte checks, profile persistence/restoration and responsive screenshots. No request interception is present.
- backend/scripts/verify-academic-regression.cjs: existing read-only audit now accepts an explicit output folder and includes direct Oracle evidence for record 6 when connectivity succeeds.

Node syntax validation, ESLint for the new browser verifier and PowerShell parsing were checked. The runner's blocked, no-profile path was exercised against the actual environment. The successful live paths, including the profile write/restoration path, cannot be runtime-validated here because access remains denied. No new product regression totals are claimed in this follow-up.

The 42,933-file NLP/dataset size/mtime inventory was checked again: zero changes and zero removals. No model, dataset, training script, classifier or automation file was edited; no Oracle/application process was stopped; no Git commit or push occurred.

**Current final status: live acceptance remains incomplete. The next required input is the evidence ZIP produced by the commands above in an unrestricted local PowerShell.**

## 18. Laptop evidence review and guarded backend restart

### Archive inspected

The original final-live-acceptance-20261206-092120.zip already present in Project/output was inspected, including every JSON/text file and both PNG screenshots. Archive SHA-256: 127e5ba7b4b5ecc4602c4ea8fc84ae8789fbb3de8eaccdac6dfb770e2936cd9a. The snapshot covers 09:21:20–09:21:30 Pakistan time on 6 December 2026. The delivered attachment reader could not reserve a scratch directory; the existing original local archive was used rather than downloading another version.

Oracle DUAL and owner verification passed (server 23.26.3.0.0); metadata queries succeeded; gateway and all four downstream services reported ready in Oracle mode. Both frontend origins returned HTTP 200. No Python process was listed in that historical snapshot. Profile persistence was intentionally not requested and is not evidence of a profile defect.

| Historical service | Port | Historical PID | Created, 5 December (PKT) | Built, 5 December (PKT) |
| --- | --- | --- | --- | --- |
| Gateway | 3000 | 3064 | 21:48:54 | 22:52:08 |
| Academic | 4001 | 2068 | 21:48:55 | 23:02:29 |
| Analytics | 4002 | 20220 | 21:48:54 | 22:53:13 |
| Recommendation | 4003 | 2752 | 21:48:54 | 22:53:42 |
| User | 4004 | 16520 | 21:48:54 | 22:54:09 |

All five started before the current bundle writes, strongly supporting stale in-memory backend code. This is not fresh PID/ownership verification. The immediate-parent manager flag was false, but that does not rule out a higher concurrently or startup-manager ancestor. Current local CIM access from Codex remains denied, so no historical PID was acted upon.

Both screenshot files show the frontend loading screen captured after audit precondition failure. They do not establish successful feature rendering, nor do these early snapshots prove that the page remains stuck indefinitely.

### Exact assertion: not recoverable from the old archive

The archive contains AssertionError with empty diagnostic codes and universities: []. That array is initialized only after both complete university and area catalogue reads succeed. Its first row is appended only after all comparisons for one university. Therefore the failure is within the **first university catalogue/detail/analytics verification block**, which also contains HTTP-status assertions for those detail/analytics reads. The exact field, endpoint within that block, entity ID, expected value and actual value were discarded. They cannot be reconstructed reliably from this ZIP.

The first candidate assertion in source order is strict equality of u.scholars and the direct affiliated-scholar count. Missing metrics in an older response would explain it, but this remains a hypothesis, not an identified assertion. No number or failed field is invented.

### Diagnostics corrected without weakening assertions

backend/scripts/lib/acceptance-diagnostics.cjs now records each assertion checkpoint: endpoint, entity ID, field, expected, actual and operator. The audit stores universityUnderTest before comparing it, and retains assertionMessage and ERR_ASSERTION. Undefined, null and zero remain distinct. Numeric h-index checks retain the existing absolute difference < 1e-9 threshold. Configured secrets and credential-bearing URLs are redacted; raw private Oracle error messages are omitted. Four diagnostic unit tests passed, including redaction, strict failures and serialization. These tests are not live academic acceptance.

### Startup ownership and NLP risk

The actual package scripts are start:academic, start:analytics, start:recommendation, start:user and start:gateway, with a start:dev aggregate using concurrently --kill-others. start-product.cjs also starts the frontend and stops tracked siblings when a child exits. Blindly stopping a child or wrapper may therefore affect unrelated service lifetime or frontend availability.

The Academic source defaults automatic classification to enabled when CLASSIFICATION_AUTO_ENABLED is absent. onApplicationBootstrap starts a 10-second timer; processPending can queue inference/bootstrap work. onApplicationShutdown can terminate its worker. No paused marker exists locally; effective local settings are automaticEnabled=true, autoApplyEnabled=false. Read-only run metadata presently lists no QUEUED/RUNNING/APPLYING jobs. These files and the old no-Python snapshot do not prove that a currently running worker is idle.

The new scripts/Safe-RestartBackend.ps1 checks fresh process identities, absolute entries, all manager ancestors, child processes, Oracle/frontend listener overlap, Python/importer commands and run states before stopping anything. Academic additionally requires authenticated GET /admin/classification/status. No pause/start/pending/retry/apply classification endpoint is called. If automation is enabled/unpaused, it requires a fresh UP_TO_DATE status and zero reported pending records; otherwise it refuses to guarantee an idle restart. This is deliberately conservative and may refuse a shadow-mode backlog. It does not alter the existing scheduling policy or disable automation.

### Exact commands outside Codex

Keep imports/new training and website writes idle during the maintenance window. If work is already running, the helper refuses. First collect the new exact assertion, then inspect and apply the guarded plan:

```powershell
Set-Location 'C:\Users\Computer House\Documents\Research companion FYP\Project'
.\scripts\Run-LiveAcceptance.ps1
.\scripts\Safe-RestartBackend.ps1 -IncludeAcademic
.\scripts\Safe-RestartBackend.ps1 -IncludeAcademic -Apply
.\scripts\Run-LiveAcceptance.ps1
```

The restart uses the exact compiled Node entries already launched by start-product.cjs, with backend as working directory and the existing .env. Only selected processes older than their built bundle are replaced; current processes are retained. Academic is first and gateway last. No historical PID, all-Node kill, Oracle restart, frontend restart, process-local classification disable, schema write or academic update is used. A manager/active-work refusal must be reviewed rather than bypassed. The actual restart has NOT been executed by this session.

After the read-only data audit passes, separately run:

```powershell
.\scripts\Run-LiveAcceptance.ps1 -TestProfilePersistence
```

The runner now blocks the profile phase if the read-only audit fails. The default browser scope records profile as not-requested and can pass read-only acceptance without claiming fullAcceptance. An approved profile run still requires successful persistence, re-login and restoration; fullAcceptance is not set by a read-only run.

Return the newly generated acceptance ZIP and output/backend-restart-<timestamp>/restart-summary.json. Detailed commands and refusal behavior are in backend/docs/SAFE-BACKEND-RESTART-PROCEDURE.md.

### What was checked in this session

Node syntax and four diagnostic tests passed; the browser verifier passed ESLint; both PowerShell scripts parsed. A non-Apply restart plan was attempted and safely refused because CIM is denied, recording selected=[], stopped=[], started=[] in output/backend-restart-20261206-093621/restart-summary.json. The successful restart path remains unexecuted and must be run on the laptop. The current application feature implementations, models, datasets, training/classification code and automation were not edited. No commit or push occurred.

**Current state: live infrastructure is verified by the laptop evidence; live academic consistency is failed with the old assertion details lost; fresh diagnostic output and a safely gated service refresh are required. Profile acceptance remains pending separately.**

Follow-up files: backend/scripts/verify-academic-regression.cjs; backend/scripts/lib/acceptance-diagnostics.cjs; backend/scripts/inspect-restart-settings.cjs; backend/test/acceptance-diagnostics.test.cjs; frontend/tests/final-live-acceptance.cjs; scripts/Safe-RestartBackend.ps1; scripts/Run-LiveAcceptance.ps1; backend/docs/SAFE-BACKEND-RESTART-PROCEDURE.md; this report. Archive-entry checks are saved in output/stale-backend-review-20261206/archive-inventory.json.

## 19. Confirmed shared launcher and guarded CMD wrapper recognition

### Evidence inspected directly from the project

The complete output/coordinated-restart-20261206-103207/preview/managed-application.json was inspected. It confirms the actual launcher identity as backend/package.json start:dev -> installed concurrently --kill-others, with exactly five configured backend services. Historical root PID 17536, manager PID 22160 and original console PID 5812 are evidence only, never hardcoded action targets. Scope is backend-only; Vite PID 13664/port 5173 and Oracle listener PID 8632/port 1521 were outside the managed group. There were 33 managed descendants, no additional original-console workload, no reported Python/importer operation, no raw active classification run, and five fresh compiled bundles. Effective settings were Oracle mode, automation enabled, automatic apply disabled, paused=false. The preview made no process or automation change.

The five rejected CMD nodes have the following exact parent/child relationships in that snapshot:

| Historical CMD PID | Verified Nest parent PID | Same-service compiled child PID | Service |
| --- | --- | --- | --- |
| 16232 | 9036 | 3064 | API Gateway |
| 16440 | 25088 | 2752 | Recommendation |
| 7492 | 24928 | 16520 | User |
| 10152 | 16996 | 2068 | Academic |
| 12176 | 6592 | 20220 | Analytics |

Each CMD has exactly one compiled Node child and its parent is the verified Nest launcher for that same service. The previous helper recognized only a bare Node command with a relative dist/apps/<service>/main path. Installed Nest CLI start.action.js constructs an output path, quotes it when it contains spaces, prepends --enable-source-maps, and uses a CMD wrapper when shell mode is selected. Quoted absolute/extensionless output paths were not recognized by the previous narrow regex. The saved evidence intentionally excludes raw CMD command lines, so the exact current payload must still pass the new native/CIM checks on the laptop; topology alone is not treated as executable identity proof.

### Necessary correction, with stronger contextual verification

scripts/lib/ManagedApplication.ps1 now recognizes a separate nest-compiled-wrapper role only when all of these are established from a fresh process snapshot: actual System32 cmd.exe image agrees with CIM; native command line agrees byte-for-byte with CIM; shell flags are exactly the reviewed /d /s /c form; payload is one Node --enable-source-maps entry with no shell chaining, expansion, redirection, preload or extra arguments; actual CMD cwd is the canonical backend directory; the resolved JavaScript entry is the exact project service file; exactly one child exists; verified Nest parent and compiled child agree on service; child runtime flags agree; and parent/CMD/child PIDs and creation times form the expected chain. Relative and quoted absolute paths are supported without guessing cwd. Unknown CMD processes remain blocked.

The inspector records the verified Nest parent ID, compiled child ID, canonical entry and verification mode for each accepted wrapper. Raw command lines, environment blocks, passwords and tokens are excluded. No historical PID allowlist was added. Safe-RestartBackend.ps1 and its shared-manager refusal are unchanged. The coordinator still contains no process stop/start or classifier-run command.

Timestamp identity comparisons in the coordinated journal were also corrected to compare DateTimeOffset instants, preserving exact PID-reuse checks across local/UTC serialization and PowerShell JSON date handling. This prevents a legitimate preserved process from failing only because its saved timestamp uses another timezone representation.

### Existing lifecycle, temporary pause approval and limits

The verified restart command is npm run start:dev from backend. It starts five Nest service launchers concurrently, with no guaranteed bind order. It does not manage the separately running frontend. The original-console Ctrl+C is the existing coordinated stop mechanism; no child kill command is appropriate. Installed concurrently uses tree-kill, which uses forced descendant termination on Windows. Therefore it is not a guaranteed graceful drain and must not be used while any worker or transaction is active.

The user explicitly approved temporary use of the existing authenticated automation pause API and restoration of the original state. No pause has been executed by this session. The existing pause flag survives restart and blocks future timer scans, but does not cancel/drain an in-flight scan or block explicit admin job requests. There is no atomic maintenance/drain endpoint. Models, datasets, training/classification implementations, registries, previews, embeddings and Oracle academic records were not changed. Collaborators must keep imports, training/admin triggers and website writes idle during maintenance; active or unverifiable work remains a blocker.

### Actual fresh Oracle/API verification and additional blocker

The read-only academic regression audit was rerun against the actual running gateway, both frontend origins and Oracle. Gateway and all four downstreams were ready in Oracle mode; localhost:5173 and 127.0.0.1:5173 returned HTTP 200. The academic assertion still fails exactly at /catalog/universities, entity 3, scholars: actual undefined, expected 8. Air University's direct Oracle metrics remain scholars=8, unique linked publications=1,967, citations=70,250, mean scholar h-index=28.75. These are observed evidence, not hardcoded test values. Audit output: output/cmd-wrapper-review-20261206/live-audit/live-oracle-verification.json.

Read-only Oracle idle inspection successfully reached Oracle but failed specifically while selecting active schema sessions/transactions from V$SESSION with ORA-00942. It did not establish that no transaction is active. The helper now records the exact query stage and checks Oracle visibility **before** requesting the approved pause, so this blocker causes no automation mutation. No grants, schema changes, database restart or empty-result substitution were attempted. Evidence: output/cmd-wrapper-review-20261206/oracle-idle-current.json. An existing authorized Oracle monitoring/database-operator connection must establish the required read visibility; do not bypass the gate or invent an idle report.

CIM inspection remains denied inside Codex. The updated live recognition must therefore be rerun in normal local PowerShell. The successful coordinated stop/start, pause/restore, live academic pass, profile persistence and new feature screenshots remain unverified. No screenshot of corrected features is claimed from the still-failing academic precondition.

### Validation and exact next commands

All **46 managed-lifecycle tests passed**. They cover all five quoted absolute wrapper entries, relative/extensionless entries, quoted Node paths, exact service-chain matching, extra-child refusal, PID reuse, native/CIM mismatch, wrong executables/cwd, extra flags, malformed quotes, shell chaining/expansion/redirection and timestamp equivalence. Results are saved in output/cmd-wrapper-review-20261206/guard-tests.json. Node syntax and PowerShell parsing passed. These guard unit fixtures are not substituted academic acceptance responses. A fresh non-mutating coordinated Preview was also exercised inside Codex and safely refused at CIM enumeration, before inspecting native backend memory or changing any setting. Its journal records restoreRequired=false and no process action.

Run in normal 64-bit PowerShell from the existing project:

```powershell
Set-Location 'C:\Users\Computer House\Documents\Research companion FYP\Project'
.\scripts\tests\ManagedApplication.Tests.ps1
.\scripts\Coordinated-Restart.ps1 -Phase Preview
node .\backend\scripts\inspect-maintenance-idle.cjs
```

Use a new Preview evidence directory; do not reuse the refused 10:32 session. Return the new preview/managed-application.json and Oracle idle result. Do not run Prepare or press Ctrl+C while either check is blocked. If both pass, the previously approved Prepare -> original-console Ctrl+C -> VerifyStopped -> original npm run start:dev -> VerifyStarted -> Restore sequence is documented in backend/docs/COORDINATED-MANAGED-RESTART.md. No replacement launcher was introduced. After successful ownership/readiness/automation restoration, run scripts/Run-LiveAcceptance.ps1; only after the academic audit passes, separately use -TestProfilePersistence for the authorized existing account.

**Current result: launcher identity and historical same-service wrapper topology are confirmed; strict contextual recognition is implemented; live metric mismatch remains reproduced; Oracle transaction visibility and fresh local process verification still block shutdown. Zero processes were stopped/started and no automation settings were changed. No commit or push occurred.**

## 20. Full university pipeline investigation and measured source/runtime discrepancy

See UNIVERSITY-METRICS-ROOT-CAUSE-AND-CODE-WALKTHROUGH.md for the complete file-by-file explanation, original/corrected snippets, physical schema, SQL/API/frontend flow, measured table for all 15 current universities, and exact deployment limitations.

A new read-only audit executed the current production aggregate SQL and an independent Oracle CTE, then compared direct Academic TCP, direct Analytics TCP, Gateway JSON and the real frontend. All 60 source-SQL metric comparisons passed. The running Academic catalogue/detail omitted all four metric fields for every university before the Gateway; Analytics returned correct counts/citations but omitted the mean. There were 551 API/Oracle layer checks, with 270 failures retained. Air University freshly returned 8 scholars, 1,967 unique publications, 70,250 known citations and mean h-index 28.75 from Oracle. Its 1,968 authorship links demonstrate why deduplication matters.

The source aggregate and compiled implementation were already present. They were not rewritten as a supposed new fix. A necessary secondary correction exposes invalid university metric responses through bounded console diagnostics and a visible load-error notice in both cards and details, while preserving genuine zero/null values, existing bindings/design and working relationship lists. No paginated-array fallback or fabricated metric was introduced.

Actual Chrome covered all 15 directory cards and details, publication/scholar tabs, switching and refresh on each frontend origin, capturing 36 PNGs. The metric displays still fail against the old service responses; the screenshots document this real remaining failure and the corrected error reporting, not a fabricated passing acceptance. Existing builds and lint passed for both projects. Current test totals: backend 83 passed/6 existing guarded skips; frontend 51 passed. Separate read-only Oracle SQL edge cases passed 13 assertions without persisted records.

The current fresh maintenance inventory remains blocked by CIM access, and Oracle idle visibility remains blocked by ORA-00942 on V$SESSION. No shared manager, Oracle, frontend or NLP process was stopped/restarted; no automation setting or academic record/schema was changed. Only the verifier's own Chrome sessions and connections were closed. Evidence is under output/university-metrics-20261206. Deployment and final live metric acceptance remain incomplete pending the existing guarded coordinated restart; a build alone did not reload the running service.
