import { lazy, Suspense, useEffect } from "react";
import { Navigate, Routes, Route, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { WorkflowPage, ScraperPage } from "../pages/Home/components/LandingExperience";
import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import AuthLayout from "../layouts/AuthLayout";
import AdminLayout from "../layouts/AdminLayout";
import PageController from "../components/common/PageController";
import LoadingSpinner from "../components/common/LoadingSpinner";
import ScreenDirectoryPage from "../pages/Help/ScreenDirectoryPage";
import SearchPage from "../pages/Search/SearchPage";
import NotFoundPage from "../pages/Errors/NotFoundPage";
const HomePage = lazy(() => import("../pages/Home/HomePage"));
const LoginPage = lazy(() => import("../pages/Auth/LoginPage"));
const RegisterPage = lazy(() => import("../pages/Auth/RegisterPage"));
const OnboardingPage = lazy(() => import("../pages/Auth/OnboardingPage"));
const DashboardPage = lazy(() => import("../pages/Dashboard/DashboardPage"));
const ResearchAreasPage = lazy(
  () => import("../pages/ResearchAreas/ResearchAreasPage"),
);
const ResearchAreaDetailsPage = lazy(
  () => import("../pages/ResearchAreas/ResearchAreaDetailsPage"),
);
const ResearchersPage = lazy(
  () => import("../pages/Researchers/ResearchersPage"),
);
const ResearcherDetailsPage = lazy(
  () => import("../pages/Researchers/ResearcherDetailsPage"),
);
const PublicationsPage = lazy(
  () => import("../pages/Publications/PublicationsPage"),
);
const PublicationDetailsPage = lazy(
  () => import("../pages/Publications/PublicationDetailsPage"),
);
const UniversitiesPage = lazy(
  () => import("../pages/Universities/UniversitiesPage"),
);
const UniversityDetailsPage = lazy(
  () => import("../pages/Universities/UniversityDetailsPage"),
);
const ScholarRankingsPage = lazy(
  () => import("../pages/Rankings/ScholarRankingsPage"),
);
const UniversityRankingsPage = lazy(
  () => import("../pages/Rankings/UniversityRankingsPage"),
);
const AnalyticsPage = lazy(() => import("../pages/Analytics/AnalyticsPage"));
const TrendingAreasPage = lazy(
  () => import("../pages/ResearchAreas/TrendingAreasPage"),
);
const RecommendationsPage = lazy(
  () => import("../pages/Recommendations/RecommendationsPage"),
);
const FavouritesPage = lazy(() => import("../pages/Favourites/FavouritesPage"));
const ResearchInterestsPage = lazy(
  () => import("../pages/Profile/ResearchInterestsPage"),
);
const ProfilePage = lazy(() => import("../pages/Profile/ProfilePage"));
const RecommendationHistoryPage = lazy(() => import("../pages/Recommendations/RecommendationHistoryPage"));
const AdminLoginPage = lazy(() => import("../pages/Auth/AdminLoginPage"));
function Screen({ name, bodyClass, children }) {
  const role = useSelector(state => state.auth.user?.role);
  const {pathname, search} = useLocation();
  if (["my_favourites", "my_research_interests", "my_profile_and_account_settings", "research_interest_onboarding", "recommendation_history"].includes(name) && role !== "USER") {
    return <Navigate to={role === "ADMIN" ? "/admin" : "/login"} state={{ from: pathname + search }} replace />;
  }
  return (
    <PageController name={name}>
      <div className={"screen-" + name + " " + bodyClass}>{children}</div>
    </PageController>
  );
}
function RouteEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title =
      "Research Companion · " +
      (pathname === "/"
        ? "Academic Discovery"
        : pathname.split("/").filter(Boolean).join(" · "));
    if (!hash) window.scrollTo(0, 0);
    else document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [pathname, hash]);
  return null;
}
export default function AppRoutes() {
  return (
    <>
      <RouteEffects />
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/workflow" element={<WorkflowPage />} />
            <Route path="/scraper" element={<ScraperPage />} />
            <Route
              path="/"
              element={
                <div className="screen-landing_page bg-surface font-body-md text-body-md text-on-surface antialiased">
                  <HomePage />
                </div>
              }
            />
          </Route>
          <Route element={<AuthLayout />}>
            <Route
              path="/login"
              element={
                <Screen
                  key="scholar_login"
                  name="scholar_login"
                  bodyClass="bg-surface font-body-md text-body-md text-on-surface antialiased min-h-screen flex items-center justify-center p-gutter"
                >
                  <LoginPage />
                </Screen>
              }
            />
            <Route
              path="/register"
              element={
                <Screen
                  key="scholar_signup"
                  name="scholar_signup"
                  bodyClass="bg-surface font-body-md text-body-md text-on-surface antialiased min-h-screen flex items-center justify-center p-gutter"
                >
                  <RegisterPage />
                </Screen>
              }
            />
            <Route
              path="/onboarding"
              element={
                <Screen
                  key="research_interest_onboarding"
                  name="research_interest_onboarding"
                  bodyClass="bg-surface font-body-md text-body-md text-on-surface antialiased min-h-screen flex items-center justify-center p-gutter"
                >
                  <OnboardingPage />
                </Screen>
              }
            />
            <Route
              path="/admin/login"
              element={
                <Screen
                  key="admin_login"
                  name="admin_login"
                  bodyClass="bg-surface font-body-md text-on-surface antialiased"
                >
                  <AdminLoginPage />
                </Screen>
              }
            />
          </Route>
          <Route element={<DashboardLayout />}>
            <Route
              path="/dashboard"
              element={
                <Screen
                  key="research_dashboard"
                  name="research_dashboard"
                  bodyClass="bg-surface font-body-md text-on-surface antialiased"
                >
                  <DashboardPage />
                </Screen>
              }
            />
            <Route
              path="/research-areas"
              element={
                <Screen
                  key="explore_research_areas"
                  name="explore_research_areas"
                  bodyClass="bg-surface font-body-md text-on-surface antialiased"
                >
                  <ResearchAreasPage />
                </Screen>
              }
            />
            <Route
              path="/research-areas/:areaId"
              element={
                <Screen
                  key="research_area_details"
                  name="research_area_details"
                  bodyClass="bg-surface font-body-md text-on-surface antialiased"
                >
                  <ResearchAreaDetailsPage />
                </Screen>
              }
            />
            <Route
              path="/researchers"
              element={
                <Screen
                  key="scholar_search"
                  name="scholar_search"
                  bodyClass="bg-surface font-body-md text-on-surface antialiased"
                >
                  <ResearchersPage />
                </Screen>
              }
            />
            <Route
              path="/researchers/:researcherId"
              element={
                <Screen
                  key="scholar_profile_details"
                  name="scholar_profile_details"
                  bodyClass="bg-surface font-body-md text-on-surface antialiased"
                >
                  <ResearcherDetailsPage />
                </Screen>
              }
            />
            <Route
              path="/publications"
              element={
                <Screen
                  key="publication_search"
                  name="publication_search"
                  bodyClass="bg-surface font-body-md text-on-surface antialiased"
                >
                  <PublicationsPage />
                </Screen>
              }
            />
            <Route
              path="/publications/:publicationId"
              element={
                <Screen
                  key="publication_details"
                  name="publication_details"
                  bodyClass="bg-surface font-body-md text-on-surface antialiased"
                >
                  <PublicationDetailsPage />
                </Screen>
              }
            />
            <Route
              path="/universities"
              element={
                <Screen
                  key="universities_directory"
                  name="universities_directory"
                  bodyClass="bg-surface font-body-md text-on-surface antialiased"
                >
                  <UniversitiesPage />
                </Screen>
              }
            />
            <Route
              path="/universities/:universityId"
              element={
                <Screen
                  key="university_profile_details"
                  name="university_profile_details"
                  bodyClass="bg-surface font-body-md text-on-surface antialiased"
                >
                  <UniversityDetailsPage />
                </Screen>
              }
            />
            <Route
              path="/rankings/researchers"
              element={
                <Screen
                  key="influential_scholars"
                  name="influential_scholars"
                  bodyClass="bg-surface font-body-md text-on-surface antialiased"
                >
                  <ScholarRankingsPage />
                </Screen>
              }
            />
            <Route
              path="/rankings/universities"
              element={
                <Screen
                  key="influential_universities"
                  name="influential_universities"
                  bodyClass="bg-surface font-body-md text-on-surface antialiased"
                >
                  <UniversityRankingsPage />
                </Screen>
              }
            />
            <Route
              path="/analytics"
              element={
                <Screen
                  key="research_analytics"
                  name="research_analytics"
                  bodyClass="bg-surface font-body-md text-on-surface antialiased"
                >
                  <AnalyticsPage />
                </Screen>
              }
            />
            <Route
              path="/trends"
              element={
                <Screen
                  key="trending_research_areas"
                  name="trending_research_areas"
                  bodyClass="bg-surface font-body-md text-on-surface antialiased"
                >
                  <TrendingAreasPage />
                </Screen>
              }
            />
            <Route
              path="/recommendations"
              element={
                <Screen
                  key="research_recommendations"
                  name="research_recommendations"
                  bodyClass="bg-surface font-body-md text-on-surface antialiased"
                >
                  <RecommendationsPage />
                </Screen>
              }
            />
            <Route
              path="/favourites"
              element={
                <Screen
                  key="my_favourites"
                  name="my_favourites"
                  bodyClass="bg-surface font-body-md text-on-surface antialiased"
                >
                  <FavouritesPage />
                </Screen>
              }
            />
            <Route
              path="/interests"
              element={
                <Screen
                  key="my_research_interests"
                  name="my_research_interests"
                  bodyClass="bg-surface font-body-md text-on-surface antialiased"
                >
                  <ResearchInterestsPage />
                </Screen>
              }
            />
            <Route
              path="/profile"
              element={
                <Screen
                  key="my_profile_and_account_settings"
                  name="my_profile_and_account_settings"
                  bodyClass="bg-surface font-body-md text-on-surface antialiased"
                >
                  <ProfilePage />
                </Screen>
              }
            />
            <Route path="/recommendations/history" element={<Screen name="recommendation_history" bodyClass="bg-surface"><RecommendationHistoryPage /></Screen>} />
            <Route path="/search" element={<SearchPage />} />
          </Route>
          <Route path="/admin/*" element={<AdminLayout />} />
          <Route path="/screens" element={<ScreenDirectoryPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  );
}
