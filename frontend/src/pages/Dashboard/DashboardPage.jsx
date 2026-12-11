import ResearchDashboardSection from "./components/DashboardPageResearchDashboardSection";
import WhatWouldYouLikeToExploreTodaySection from "./components/DashboardPageWhatWouldYouLikeToExploreTodaySection";
import ResearchAtAGlanceSection from "./components/DashboardPageResearchAtAGlanceSection";
import MyResearchInterestsSection from "./components/DashboardPageMyResearchInterestsSection";
import ResearchAnalyticsOverviewSection from "./components/DashboardPageResearchAnalyticsOverviewSection";
import ExploreResearchAreasSection from "./components/DashboardPageExploreResearchAreasSection";
import DiscoverAcademicScholarsSection from "./components/DashboardPageDiscoverAcademicScholarsSection";
import ResearchRecommendationsPreviewSection from "./components/DashboardPageResearchRecommendationsPreviewSection";
import Icon from "../../components/common/Icon";

export default function DashboardPage() {
  return (
    <main className="flex-1 pt-[72px] bg-background w-full px-margin-desktop py-space-xl">
      <div className="flex flex-col w-full space-y-space-xl">
        <ResearchDashboardSection />
        <WhatWouldYouLikeToExploreTodaySection />
        <ResearchAtAGlanceSection />
        <MyResearchInterestsSection />
        <ResearchAnalyticsOverviewSection />
        <ExploreResearchAreasSection />
        <DiscoverAcademicScholarsSection />
        <ResearchRecommendationsPreviewSection />
        <footer className="pt-space-xl pb-space-lg mt-space-lg flex flex-col sm:flex-row items-center justify-between gap-space-sm text-outline">
          <div className="flex items-center gap-2">
            <Icon
              name="verified"
              className="material-symbols-outlined text-[18px]"
            />
            <span className="font-label-sm text-label-sm font-semibold text-on-surface">
              {"Research Companion"}
            </span>
            <span className="text-outline-variant">{"•"}</span>
            <span className="font-body-sm text-body-sm">
              {"Academic Research Discovery Platform"}
            </span>
          </div>
          <div className="font-body-sm text-body-sm text-center sm:text-right">
            {
              " Research metadata is collected from publicly available Google Scholar profiles. "
            }
          </div>
        </footer>
      </div>
    </main>
  );
}
