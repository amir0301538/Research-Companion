import DiscoverTheRightResearchFindYourAcademicSection from "./components/HomePageDiscoverTheRightResearchFindYourAcademicSection";
import WhatWouldYouLikeToExploreSection from "./components/HomePageWhatWouldYouLikeToExploreSection";
import AGrowingAcademicResearchDatasetSection from "./components/HomePageAGrowingAcademicResearchDatasetSection";
import YourResearchJourneyInFourSimpleStepsSection from "./components/HomePageYourResearchJourneyInFourSimpleStepsSection";
import BuiltForTheNextGenerationOfResearchersSection from "./components/HomePageBuiltForTheNextGenerationOfResearchersSection";
import Section6Section from "./components/HomePageSection6Section";
import Icon from "../../components/common/Icon";
import FeaturesCarousel from "../../pages/Home/components/FeaturesCarousel";
import ResearchTicker from "../../pages/Home/components/ResearchTicker";

export default function HomePage() {
  return (
    <main className="w-full pt-16 bg-surface">
      <div className="flex flex-col w-full">
        <DiscoverTheRightResearchFindYourAcademicSection />
        <WhatWouldYouLikeToExploreSection />
        <ResearchTicker />
        <FeaturesCarousel />
        <AGrowingAcademicResearchDatasetSection />
        <YourResearchJourneyInFourSimpleStepsSection />
        <BuiltForTheNextGenerationOfResearchersSection />
        <section className="max-w-[1440px] mx-auto px-margin-desktop py-space-md w-full">
          <div className="bg-surface-container p-space-lg rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-space-md">
            <div className="flex items-center gap-space-md">
              <div className="w-12 h-12 rounded-xl bg-surface-container-lowest text-secondary flex items-center justify-center flex-shrink-0 shadow-sm">
                <Icon
                  name="database"
                  className="material-symbols-outlined text-[24px]"
                />
              </div>
              <div>
                <h3 className="font-title-md text-title-md text-primary font-semibold">
                  {"Built on Publicly Available Academic Information"}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {
                    "All faculty citations, metrics, and paper registries are parsed from transparent Google Scholar citations."
                  }
                </p>
              </div>
            </div>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container-high transition-colors font-label-md text-label-md font-semibold whitespace-nowrap shadow-sm"
            >
              <span>{"Learn About Our Data"}</span>
              <Icon
                name="chevron_right"
                className="material-symbols-outlined text-[16px]"
              />
            </a>
          </div>
        </section>
        <Section6Section />
      </div>
    </main>
  );
}
