# Route map

All audited routes use BrowserRouter and lazy-loaded JSX pages. Dynamic IDs select centralized sample records. Administrator routes use a clearly labelled demo-role gate.

| Route | Component | Layout |
|---|---|---|
| `/` | `Home/HomePage` | Main |
| `/login` | `Auth/LoginPage` | Auth |
| `/register` | `Auth/RegisterPage` | Auth |
| `/onboarding` | `Auth/OnboardingPage` | Auth |
| `/dashboard` | `Dashboard/DashboardPage` | Dashboard |
| `/research-areas` | `ResearchAreas/ResearchAreasPage` | Dashboard |
| `/research-areas/:areaId` | `ResearchAreas/ResearchAreaDetailsPage` | Dashboard |
| `/researchers` | `Researchers/ResearchersPage` | Dashboard |
| `/researchers/:researcherId` | `Researchers/ResearcherDetailsPage` | Dashboard |
| `/publications` | `Publications/PublicationsPage` | Dashboard |
| `/publications/:publicationId` | `Publications/PublicationDetailsPage` | Dashboard |
| `/universities` | `Universities/UniversitiesPage` | Dashboard |
| `/universities/:universityId` | `Universities/UniversityDetailsPage` | Dashboard |
| `/rankings/researchers` | `Rankings/ScholarRankingsPage` | Dashboard |
| `/rankings/universities` | `Rankings/UniversityRankingsPage` | Dashboard |
| `/analytics` | `Analytics/AnalyticsPage` | Dashboard |
| `/trends` | `ResearchAreas/TrendingAreasPage` | Dashboard |
| `/recommendations` | `Recommendations/RecommendationsPage` | Dashboard |
| `/favourites` | `Favourites/FavouritesPage` | Dashboard |
| `/interests` | `Profile/ResearchInterestsPage` | Dashboard |
| `/profile` | `Profile/ProfilePage` | Dashboard |
| `/admin/login` | `Auth/AdminLoginPage` | Auth |
| `/admin` | `Admin/AdminDashboardPage` | Admin |
| `/admin/researchers` | `Admin/ManageResearchersPage` | Admin |
| `/admin/publications` | `Admin/ManagePublicationsPage` | Admin |
| `/admin/universities` | `Admin/ManageUniversitiesPage` | Admin |
| `/admin/research-areas` | `Admin/ManageResearchAreasPage` | Admin |
| `/admin/acquisition` | `Admin/DataAcquisitionPage` | Admin |
| `/admin/import` | `Admin/DatasetImportPage` | Admin |
| `/admin/quality` | `Admin/DataQualityPage` | Admin |
| `/admin/assignments` | `Admin/PublicationAssignmentPage` | Admin |
| `/admin/processing` | `Admin/ProcessingPage` | Admin |
| `/search` | `Search/SearchPage` | Dashboard |
| `/screens` | `Help/ScreenDirectoryPage` | Review helper |
| `*` | `Errors/NotFoundPage` | Error |

Example IDs: researcher `umar-khan`, `sajid-qureshi`, `takreem-haider`, `mansoor-khan`; university `hamdard`, `riphah`, `nust`, `air`; publication `pub-1042`, `pub-0894`, `pub-0315`, `pub-0118`; research area `artificial-intelligence`, `robotics`, `medicine-healthcare`, etc.

Search parameters: `q`, `area`, `university`, `researcher`, `sort`, `page`, `pageSize`, and interest selection mode. Browser back/forward and direct links are supported. Unknown record IDs show an explicit missing-record state.
