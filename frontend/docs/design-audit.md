# Design audit

Source directory: `C:\Users\Muhammad Aamir\Desktop\FYP\stitch_research_companion_web_platform`. Read-only inspection of every file, including backups and shared scripts.

Found 65 HTML files: **32 current application screens**, **32 original backup screens**, and **1 root redirect**. The redirect is represented by `/`; backup exports are historical variants, not extra routes. No original HTML has a document title; names below follow screen headings and SCREEN_MAPPING.md.

## Screen inventory

| Original HTML file | Screen | React component | Route | Layout | Reusable components | Status |
|---|---|---|---|---|---|---|
| `research_companion_landing_page/code.html` | Landing Page | `Home/HomePage.jsx` | `/` | Main | Icon, Button, native labelled forms, DemoBadge | Implemented in React |
| `research_companion_scholar_login/code.html` | Scholar Login | `Auth/LoginPage.jsx` | `/login` | Auth | Icon, Button, native labelled forms, DemoBadge | Implemented in React |
| `research_companion_scholar_signup/code.html` | Scholar Signup | `Auth/RegisterPage.jsx` | `/register` | Auth | Icon, Button, native labelled forms, DemoBadge | Implemented in React |
| `research_companion_research_interest_onboarding/code.html` | Research Interest Onboarding | `Auth/OnboardingPage.jsx` | `/onboarding` | Auth | Icon, Button, native labelled forms, DemoBadge | Implemented in React |
| `research_companion_research_dashboard/code.html` | Research Dashboard | `Dashboard/DashboardPage.jsx` | `/dashboard` | Dashboard | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_explore_research_areas/code.html` | Explore Research Areas | `ResearchAreas/ResearchAreasPage.jsx` | `/research-areas` | Dashboard | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_research_area_details/code.html` | Research Area Details | `ResearchAreas/ResearchAreaDetailsPage.jsx` | `/research-areas/:areaId` | Dashboard | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_scholar_search/code.html` | Scholar Search | `Researchers/ResearchersPage.jsx` | `/researchers` | Dashboard | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_scholar_profile_details/code.html` | Scholar Profile Details | `Researchers/ResearcherDetailsPage.jsx` | `/researchers/:researcherId` | Dashboard | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_publication_search/code.html` | Publication Search | `Publications/PublicationsPage.jsx` | `/publications` | Dashboard | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_publication_details/code.html` | Publication Details | `Publications/PublicationDetailsPage.jsx` | `/publications/:publicationId` | Dashboard | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_universities_directory/code.html` | Universities Directory | `Universities/UniversitiesPage.jsx` | `/universities` | Dashboard | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_university_profile_details/code.html` | University Profile Details | `Universities/UniversityDetailsPage.jsx` | `/universities/:universityId` | Dashboard | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_influential_scholars/code.html` | Influential Scholars | `Rankings/ScholarRankingsPage.jsx` | `/rankings/researchers` | Dashboard | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_influential_universities/code.html` | Influential Universities | `Rankings/UniversityRankingsPage.jsx` | `/rankings/universities` | Dashboard | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_research_analytics/code.html` | Research Analytics | `Analytics/AnalyticsPage.jsx` | `/analytics` | Dashboard | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_trending_research_areas/code.html` | Trending Research Areas | `ResearchAreas/TrendingAreasPage.jsx` | `/trends` | Dashboard | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_research_recommendations/code.html` | Research Recommendations | `Recommendations/RecommendationsPage.jsx` | `/recommendations` | Dashboard | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_my_favourites/code.html` | My Favourites | `Favourites/FavouritesPage.jsx` | `/favourites` | Dashboard | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_my_research_interests/code.html` | My Research Interests | `Profile/ResearchInterestsPage.jsx` | `/interests` | Dashboard | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_my_profile_and_account_settings/code.html` | My Profile And Account Settings | `Profile/ProfilePage.jsx` | `/profile` | Dashboard | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_admin_login/code.html` | Admin Login | `Auth/AdminLoginPage.jsx` | `/admin/login` | Auth | Icon, Button, native labelled forms, DemoBadge | Implemented in React |
| `research_companion_admin_dashboard/code.html` | Admin Dashboard | `Admin/AdminDashboardPage.jsx` | `/admin` | Admin | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_manage_scholars/code.html` | Manage Scholars | `Admin/ManageResearchersPage.jsx` | `/admin/researchers` | Admin | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_manage_publications/code.html` | Manage Publications | `Admin/ManagePublicationsPage.jsx` | `/admin/publications` | Admin | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_manage_universities/code.html` | Manage Universities | `Admin/ManageUniversitiesPage.jsx` | `/admin/universities` | Admin | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_manage_research_areas/code.html` | Manage Research Areas | `Admin/ManageResearchAreasPage.jsx` | `/admin/research-areas` | Admin | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_google_scholar_data_acquisition/code.html` | Google Scholar Data Acquisition | `Admin/DataAcquisitionPage.jsx` | `/admin/acquisition` | Admin | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_dataset_import_and_validation/code.html` | Dataset Import And Validation | `Admin/DatasetImportPage.jsx` | `/admin/import` | Admin | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_data_quality_review/code.html` | Data Quality Review | `Admin/DataQualityPage.jsx` | `/admin/quality` | Admin | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_publication_research_area_review/code.html` | Publication Research Area Review | `Admin/PublicationAssignmentPage.jsx` | `/admin/assignments` | Admin | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |
| `research_companion_analytics_and_recommendation_management/code.html` | Analytics And Recommendation Management | `Admin/ProcessingPage.jsx` | `/admin/processing` | Admin | Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge | Implemented in React |

## Visual system

The current exports take precedence over the brief’s expected colors. They use Material 3 Academic Intellect tokens: primary `#000a24`, primary-container `#14213d`, secondary `#0051d5`, secondary-container `#316bf3`, surface `#faf8ff`, surface-container-low `#f2f3ff`, teal/on-tertiary-container `#1a998d`. Inter is the body and heading font. Preserve the supplied 11–40px type scale, 24px gutters, 40px desktop margins, 256px scholar sidebar, and 256/288px administrator sidebar variants.

## Layouts and reusable patterns

Public landing: fixed top navigation, hero, discovery search, ticker, feature carousel, coverage, methodology, network and footer. Auth: two-column illustration/form, with separate admin presentation. Scholar: fixed sidebar and 72px header, discovery content, cards/tables, footer. Admin: management sidebar, header, filters, tables, drawers and governance dialogs. Preserve the 288px sidebar on the two wider admin exports.

## Behaviors and states

The shared legacy script is an imperative prototype using localStorage and DOM mutation. It must be replaced, not loaded into React. Inline handlers include forms, show/hide password, drawers, dialogs, table metrics, tabs, profile editing and interests. Source searches and pagination often only decorate static content; the React implementation must filter actual centralized records.

Landing has a **six-card carousel, three visible on desktop**, two at tablet and one at mobile, arrows, dots, touch gestures, and animated headline text derived from the six feature descriptions. Latest landing HTML/CSS/JS differs meaningfully from its backup. Keep the actual headline text, controls, and reduced-motion behavior. Shared prototype scripts add admin navigation and honest unavailable-source feedback at runtime.

Empty analytics/recommendation/classification states are intentional: publication areas, yearly citation timelines, rankings and recommendation results have not been computed. Keep these states and explain any additional sample visualizations. Do not imply algorithms have run. Original screens contain no comprehensive API error/loading state; add reusable loading/error/empty treatment at the service boundary.

Source includes responsive grids and hidden mobile navigation, but several fixed widths and sidebars need mobile corrections. Wide tables must have bounded horizontal scrolling. Original dialogs lack full focus management; implement keyboard focus trapping and Escape in React.

## Assets

64 screen PNGs are reference screenshots (32 current, 32 backup), not application illustrations. Application image URLs are remote Google-hosted exports; localize available images and document fallbacks for failed downloads. Inter and Material Symbols must be bundled from npm, with no runtime font/Tailwind CDN dependency. No canvas charting dependency is necessary: existing chart SVGs and honest unavailable states can be preserved.

## Backup comparison

| Current screen | Backup path | Bytes changed | Body text changed | Resolution |
|---|---|---|---|---|
| landing_page | `_original_export_backup/research_companion_landing_page/code.html` | True | True | Use current export; preserve latest interactions |
| scholar_login | `_original_export_backup/research_companion_scholar_login/code.html` | True | False | Use current export; preserve latest interactions |
| scholar_signup | `_original_export_backup/research_companion_scholar_signup/code.html` | True | False | Use current export; preserve latest interactions |
| research_interest_onboarding | `_original_export_backup/research_companion_research_interest_onboarding/code.html` | True | False | Use current export; preserve latest interactions |
| research_dashboard | `_original_export_backup/research_companion_research_dashboard/code.html` | True | False | Use current export; preserve latest interactions |
| explore_research_areas | `_original_export_backup/research_companion_explore_research_areas/code.html` | True | False | Use current export; preserve latest interactions |
| research_area_details | `_original_export_backup/research_companion_research_area_details/code.html` | True | False | Use current export; preserve latest interactions |
| scholar_search | `_original_export_backup/research_companion_scholar_search/code.html` | True | False | Use current export; preserve latest interactions |
| scholar_profile_details | `_original_export_backup/research_companion_scholar_profile_details/code.html` | True | False | Use current export; preserve latest interactions |
| publication_search | `_original_export_backup/research_companion_publication_search/code.html` | True | False | Use current export; preserve latest interactions |
| publication_details | `_original_export_backup/research_companion_publication_details/code.html` | True | False | Use current export; preserve latest interactions |
| universities_directory | `_original_export_backup/research_companion_universities_directory/code.html` | True | False | Use current export; preserve latest interactions |
| university_profile_details | `_original_export_backup/research_companion_university_profile_details/code.html` | True | False | Use current export; preserve latest interactions |
| influential_scholars | `_original_export_backup/research_companion_influential_scholars/code.html` | True | False | Use current export; preserve latest interactions |
| influential_universities | `_original_export_backup/research_companion_influential_universities/code.html` | True | False | Use current export; preserve latest interactions |
| research_analytics | `_original_export_backup/research_companion_research_analytics/code.html` | True | False | Use current export; preserve latest interactions |
| trending_research_areas | `_original_export_backup/research_companion_trending_research_areas/code.html` | True | False | Use current export; preserve latest interactions |
| research_recommendations | `_original_export_backup/research_companion_research_recommendations/code.html` | True | False | Use current export; preserve latest interactions |
| my_favourites | `_original_export_backup/research_companion_my_favourites/code.html` | True | True | Use current export; preserve latest interactions |
| my_research_interests | `_original_export_backup/research_companion_my_research_interests/code.html` | True | False | Use current export; preserve latest interactions |
| my_profile_and_account_settings | `_original_export_backup/research_companion_my_profile_and_account_settings/code.html` | True | False | Use current export; preserve latest interactions |
| admin_login | `_original_export_backup/research_companion_admin_login/code.html` | True | False | Use current export; preserve latest interactions |
| admin_dashboard | `_original_export_backup/research_companion_admin_dashboard/code.html` | True | False | Use current export; preserve latest interactions |
| manage_scholars | `_original_export_backup/research_companion_manage_scholars/code.html` | True | False | Use current export; preserve latest interactions |
| manage_publications | `_original_export_backup/research_companion_manage_publications/code.html` | True | False | Use current export; preserve latest interactions |
| manage_universities | `_original_export_backup/research_companion_manage_universities/code.html` | True | False | Use current export; preserve latest interactions |
| manage_research_areas | `_original_export_backup/research_companion_manage_research_areas/code.html` | True | False | Use current export; preserve latest interactions |
| google_scholar_data_acquisition | `_original_export_backup/research_companion_google_scholar_data_acquisition/code.html` | True | False | Use current export; preserve latest interactions |
| dataset_import_and_validation | `_original_export_backup/research_companion_dataset_import_and_validation/code.html` | True | False | Use current export; preserve latest interactions |
| data_quality_review | `_original_export_backup/research_companion_data_quality_review/code.html` | True | False | Use current export; preserve latest interactions |
| publication_research_area_review | `_original_export_backup/research_companion_publication_research_area_review/code.html` | True | False | Use current export; preserve latest interactions |
| analytics_and_recommendation_management | `_original_export_backup/research_companion_analytics_and_recommendation_management/code.html` | True | True | Use current export; preserve latest interactions |

## Detailed inspection

See `source-inspection.json` for per-screen headings, every link, button, form field, inline handler, external script, embedded style, image URL, and visualization/layout counts. `source-hashes.json` captures SHA-256 for every original file, so final verification can prove the design directory remains unchanged.

## Final source integrity

SHA-256 verification: all 137 original files are unchanged; no files were added to the original directory. See `source-integrity.json`. All 32 current screen entries have corresponding JSX modules and routes.
