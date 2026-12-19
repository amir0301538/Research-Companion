# Implementation report

Verification completed: 26 November 2026 (Asia/Karachi).

## 1–3. Source and implementation inventory

Found **65 HTML files**: **32 current screens**, **32 historical backup variants**, and **1 root redirect**. Implemented **32 source-mapped React page modules**, four shared layouts, plus search/directory/404 helpers. Backups were compared and recorded rather than duplicated as extra application routes. No source screen was omitted.

## 4. Shared components

`AnalyticsCharts`, `AppHeader`, `Button`, `CatalogCollection`, `DemoBadge`, `DetailTabPanel`, `EmptyState`, `ErrorBoundary`, `FavouriteButton`, `FeedbackProvider`, `Footer`, `Icon`, `InterestPicker`, `LoadingSpinner`, `ManagementTable`, `Modal`, `Navbar`, `PageController`, `Pagination`, `PublicFooter`, `PublicationCard`, `RecordEditor`, `RelatedRecords`, `ResearchAreaCard`, `ResearcherCard`, `Sidebar`, `SourceDialog`, `UniversityCard`.

Feature-owned components additionally implement the hero sections, source-specific page sections, six-card carousel, ticker, dashboard records, saved interests, comparisons, CSV ingestion, simulated acquisition, assignment workbench and quality correction table.

## 5–6. Layouts and routes

`MainLayout`, `DashboardLayout`, `AuthLayout`, `AdminLayout`, all using Outlet. The complete route list is in `route-map.md`; the source mapping appears below.

## 7. Redux slices

`auth`, `preferences`, `ui`, `comparison`, `records`. Saved state is limited to non-sensitive demo identity/preferences/local record overlays. Passwords and CSV files are not persisted.

## 8. Installed runtime dependencies

| Package | Resolved version |
|---|---|
| @fontsource-variable/inter | 5.3.0 |
| @fontsource-variable/material-symbols-outlined | 5.3.9 |
| @reduxjs/toolkit | 2.15.0 |
| axios | 1.21.1 |
| papaparse | 5.7.1 |
| react | 19.3.1 |
| react-dom | 19.3.1 |
| react-redux | 9.3.1 |
| react-router-dom | 7.18.7 |

Development tools include Vite, the React and Tailwind Vite plugins, Tailwind CSS, ESLint with React Hooks/Fast Refresh rules, Vitest, Prettier and browser globals. `package-lock.json` retains all resolved versions.

## 9. Mock data files

`researchers.js`, `publications.js`, `universities.js`, `researchAreas.js`, `dashboard.js`, `users.js` under `src/data/mock/`. The detailed preview includes four researchers, four universities, four publications and 12 selectable disciplines. Source totals such as 178 publications are retained as illustrative corpus coverage.

## 10. Frontend interactions

Implemented URL search/filter/sort/pagination, range and checkbox filters, real listing/detail relationships, global search, saved favourites, draft/saved interests, dashboard preference updates, demo login/logout/registration validation, password visibility, profile changes, role-based demo access, sidebar collapse/mobile navigation, menus, keyboard-accessible modal dialogs, six-card responsive carousel/arrows/dots/swipe, pausable headline ticker, chart metric controls/tooltips, comparison selection/removal, local CRUD with relationship guards, quoted CSV parsing/preview/validation/export, simulated acquisition, manual publication-area assignment, and local metadata correction. Missing sources and backend-only controls provide honest unavailable/demo feedback.

## 11. Preserved design

Used current export colors, Inter typography and Material Symbols, original section ordering, gradients, cards, table structures, forms, icons, chart SVGs, 72px dashboard headers, and 256px/288px sidebar variants. Latest landing ticker text and six feature cards are preserved. All 137 source files remain byte-identical.

## 12–15. Verification

See `testing-report.md` for executed commands, browser journeys, all-screen route checks and the responsive matrix. Lint and production builds succeed; 31 automated tests pass. Browser checks cover all 32 screens, with additional representative flows and viewport measurements. Direct visual comparison is a manual spot check, not a pixel-diff certification of every screen.

## 16. Backend functionality intentionally unavailable

Production authentication/registration/password recovery, secure authorization, Oracle persistence, live scraping, citation ingestion, classification/recommendation/influence/trend algorithms, server-side audits and real imports are not implemented. These are outside the requested frontend scope. Some original governance/pipeline panels remain labelled visual specimens; their calculations are not represented as live services.

## 17. Differences from the exports

- Replaced unavailable remote logo with a local book icon; fonts/icons no longer depend on a CDN.
- Shared headers/navigation/footers replace repeated prototype chrome, preserving their primary geometry and design tokens.
- Normalized inconsistent publication illustrations into one sample catalog for editable views and relationships.
- Added clear sample-count, demo and unavailable-source states; replaced false database-success copy with frontend/future-integration wording.
- Replaced decorative static pagination with pagination over actual sample records, and source-only ingestion controls with real browser-local CSV interactions.
- Added mobile wrapping, bounded table scrolling, focus management and accessible icon labels.
- Twelve interest options preserve the directory’s ten disciplines plus two meaningful onboarding variants.
- Ticker order is deterministic; message text and pause/animation behavior are retained.

## 18. Reversible implementation decisions

Kept the source’s actual `#0051d5` blue and `#faf8ff` surface instead of the brief’s expected fallback values. Used Tailwind v4’s CSS theme and npm-bundled original icon font. Retained existing SVGs with a small CSS chart component instead of installing a chart framework. Used URL state for discovery, Redux for genuinely shared state, and local state for drafts/forms/dialogs. Added `/screens` for review and `/search` for the existing shared header. No publication or Git-history changes were made.

## 19. Known limits

The bundled publications are four detailed preview records, not a complete 178-record corpus. Existing illustrative source totals, year snapshots and governance diagrams remain demo content. CSV checks are structural and browser-local (5 MB cap, 20-row preview), not a substitute for server validation or academic verification. Visual comparison was representative rather than exhaustive at every pixel/viewport; cross-browser and assistive-technology certification were not performed. Native modal keyboard behavior was exercised in the available Chromium-based browser.

## 20. Recommended next step

Review the implementation and documented mock record IDs, agree on API DTOs/pagination/error shapes with the backend collaborator, then replace the catalog/auth service boundary. Add real authorization and server-side validation before using any production data.

## Screen-by-screen mapping

Original paths are relative to `C:\Users\Muhammad Aamir\Desktop\FYP\stitch_research_companion_web_platform`. React paths are relative to `frontend/src/pages/`.

| Original HTML file | React component | Route | Implementation status | Verification status |
|---|---|---|---|---|
| `research_companion_landing_page/code.html` | `Home/HomePage.jsx` | `/` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_scholar_login/code.html` | `Auth/LoginPage.jsx` | `/login` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_scholar_signup/code.html` | `Auth/RegisterPage.jsx` | `/register` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_research_interest_onboarding/code.html` | `Auth/OnboardingPage.jsx` | `/onboarding` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_research_dashboard/code.html` | `Dashboard/DashboardPage.jsx` | `/dashboard` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_explore_research_areas/code.html` | `ResearchAreas/ResearchAreasPage.jsx` | `/research-areas` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_research_area_details/code.html` | `ResearchAreas/ResearchAreaDetailsPage.jsx` | `/research-areas/:areaId` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_scholar_search/code.html` | `Researchers/ResearchersPage.jsx` | `/researchers` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_scholar_profile_details/code.html` | `Researchers/ResearcherDetailsPage.jsx` | `/researchers/:researcherId` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_publication_search/code.html` | `Publications/PublicationsPage.jsx` | `/publications` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_publication_details/code.html` | `Publications/PublicationDetailsPage.jsx` | `/publications/:publicationId` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_universities_directory/code.html` | `Universities/UniversitiesPage.jsx` | `/universities` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_university_profile_details/code.html` | `Universities/UniversityDetailsPage.jsx` | `/universities/:universityId` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_influential_scholars/code.html` | `Rankings/ScholarRankingsPage.jsx` | `/rankings/researchers` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_influential_universities/code.html` | `Rankings/UniversityRankingsPage.jsx` | `/rankings/universities` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_research_analytics/code.html` | `Analytics/AnalyticsPage.jsx` | `/analytics` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_trending_research_areas/code.html` | `ResearchAreas/TrendingAreasPage.jsx` | `/trends` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_research_recommendations/code.html` | `Recommendations/RecommendationsPage.jsx` | `/recommendations` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_my_favourites/code.html` | `Favourites/FavouritesPage.jsx` | `/favourites` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_my_research_interests/code.html` | `Profile/ResearchInterestsPage.jsx` | `/interests` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_my_profile_and_account_settings/code.html` | `Profile/ProfilePage.jsx` | `/profile` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_admin_login/code.html` | `Auth/AdminLoginPage.jsx` | `/admin/login` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_admin_dashboard/code.html` | `Admin/AdminDashboardPage.jsx` | `/admin` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_manage_scholars/code.html` | `Admin/ManageResearchersPage.jsx` | `/admin/researchers` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_manage_publications/code.html` | `Admin/ManagePublicationsPage.jsx` | `/admin/publications` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_manage_universities/code.html` | `Admin/ManageUniversitiesPage.jsx` | `/admin/universities` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_manage_research_areas/code.html` | `Admin/ManageResearchAreasPage.jsx` | `/admin/research-areas` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_google_scholar_data_acquisition/code.html` | `Admin/DataAcquisitionPage.jsx` | `/admin/acquisition` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_dataset_import_and_validation/code.html` | `Admin/DatasetImportPage.jsx` | `/admin/import` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_data_quality_review/code.html` | `Admin/DataQualityPage.jsx` | `/admin/quality` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_publication_research_area_review/code.html` | `Admin/PublicationAssignmentPage.jsx` | `/admin/assignments` | Implemented, demo services | Browser mount; mobile width/asset check |
| `research_companion_analytics_and_recommendation_management/code.html` | `Admin/ProcessingPage.jsx` | `/admin/processing` | Implemented, demo services | Browser mount; mobile width/asset check |

The root `index.html` redirect is represented by `/`. Every corresponding `_original_export_backup/<screen>/code.html` is documented as a historical variant in `design-audit.md`.

## Implementation references

The installed integration follows [Tailwind’s Vite installation](https://tailwindcss.com/docs/installation/using-vite), [Redux Toolkit store configuration](https://redux.js.org/toolkit/api/configurestore/) and [React Router search parameters](https://api.reactrouter.com/v7/functions/react-router.useSearchParams.html). Application behavior and verification claims above come from the local code and executed checks.
