import HamdardUniversitySection from "./components/UniversityDetailsPageHamdardUniversitySection";
import Section2Section from "./components/UniversityDetailsPageSection2Section";
import UniversityResearchOverviewSection from "./components/UniversityDetailsPageUniversityResearchOverviewSection";
import Icon from "../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../hooks/PageContext";
import DetailTabPanel from "../../components/cards/DetailTabPanel";

export default function UniversityDetailsPage() {
  const page = usePage();
  return (
    <main className="flex-1 pt-[72px] bg-background w-full px-margin-desktop py-space-xl">
      <div className="flex flex-col w-full">
        <div className="flex items-center justify-between mb-space-lg">
          <Link
            to="/universities"
            className="inline-flex items-center gap-space-xs font-label-md text-label-md text-secondary hover:text-primary transition-colors group"
          >
            <Icon
              name="arrow_back"
              className="material-symbols-outlined text-[18px] transition-transform group-hover:-translate-x-1"
            />
            <span>{page.entityText("Back to Universities Directory")}</span>
          </Link>
          <div className="flex items-center gap-space-sm text-on-surface-variant font-label-sm text-label-sm">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-high text-on-primary-fixed-variant">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
              {page.entityText(" Dataset Status: Verified Node ")}
            </span>
            <span className="text-outline-variant">{page.entityText("•")}</span>
            <span>
              {page.entityText("Last Synced: Google Scholar Archive (Q1 2025)")}
            </span>
          </div>
        </div>
        <HamdardUniversitySection />
        <Section2Section />
        <div className="bg-surface-container rounded-xl p-space-md shadow-sm mb-space-lg flex items-start sm:items-center justify-between gap-space-md">
          <div className="flex items-start sm:items-center gap-space-md min-w-0">
            <div className="w-9 h-9 rounded-lg bg-secondary-fixed flex items-center justify-center text-secondary flex-shrink-0">
              <Icon
                name="info"
                className="material-symbols-outlined text-[20px]"
              />
            </div>
            <div className="flex flex-col">
              <p className="font-body-md text-body-md text-on-surface font-medium">
                {page.entityText(
                  " These statistics represent the current Research Companion dataset and do not reflect the complete academic research output of Hamdard University. ",
                )}
              </p>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                {page.entityText(
                  " Note: Individual scholar metrics (such as Prof. Dr. Umar Shahbaz Khan's H-index of 28) reflect personal scholarly impact and are not treated as institutional totals. ",
                )}
              </span>
            </div>
          </div>
          <span className="hidden md:inline-flex items-center px-3 py-1 rounded-full bg-surface-container-lowest font-label-sm text-label-sm text-secondary font-semibold flex-shrink-0">
            {page.entityText(" Dataset Scope: 1 Author Profile ")}
          </span>
        </div>
        <div className="flex items-center gap-space-xs bg-surface-container-lowest p-1.5 rounded-xl shadow-sm mb-space-lg overflow-x-auto">
          <button
            className="tab-btn relative px-space-md py-2.5 rounded-lg font-title-md text-title-md text-secondary bg-surface-container-low font-semibold transition-all flex items-center gap-2 whitespace-nowrap"
            type="button"
            onClick={() => page.setTab("tab-overview")}
            aria-pressed={page.tab === "tab-overview"}
            data-page-tab="true"
          >
            <Icon
              name="dashboard"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{page.entityText("Overview")}</span>
            <div className="tab-indicator absolute bottom-0 left-3 right-3 h-0.5 bg-secondary rounded-full"></div>
          </button>
          <button
            className="tab-btn relative px-space-md py-2.5 rounded-lg font-title-md text-title-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all flex items-center gap-2 whitespace-nowrap"
            type="button"
            onClick={() => page.setTab("tab-scholars")}
            aria-pressed={page.tab === "tab-scholars"}
            data-page-tab="true"
          >
            <Icon
              name="people"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{page.entityText("Scholars (1)")}</span>
            <div className="tab-indicator absolute bottom-0 left-3 right-3 h-0.5 bg-secondary rounded-full opacity-0"></div>
          </button>
          <button
            className="tab-btn relative px-space-md py-2.5 rounded-lg font-title-md text-title-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all flex items-center gap-2 whitespace-nowrap"
            type="button"
            onClick={() => page.setTab("tab-publications")}
            aria-pressed={page.tab === "tab-publications"}
            data-page-tab="true"
          >
            <Icon
              name="description"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{page.entityText("Publications (145)")}</span>
            <div className="tab-indicator absolute bottom-0 left-3 right-3 h-0.5 bg-secondary rounded-full opacity-0"></div>
          </button>
          <button
            className="tab-btn relative px-space-md py-2.5 rounded-lg font-title-md text-title-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all flex items-center gap-2 whitespace-nowrap"
            type="button"
            onClick={() => page.setTab("tab-areas")}
            aria-pressed={page.tab === "tab-areas"}
            data-page-tab="true"
          >
            <Icon
              name="account_tree"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{page.entityText("Research Areas (5)")}</span>
            <div className="tab-indicator absolute bottom-0 left-3 right-3 h-0.5 bg-secondary rounded-full opacity-0"></div>
          </button>
          <button
            className="tab-btn relative px-space-md py-2.5 rounded-lg font-title-md text-title-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all flex items-center gap-2 whitespace-nowrap"
            type="button"
            onClick={() => page.setTab("tab-rankings")}
            aria-pressed={page.tab === "tab-rankings"}
            data-page-tab="true"
          >
            <Icon
              name="leaderboard"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{page.entityText("Research Rankings")}</span>
            <div className="tab-indicator absolute bottom-0 left-3 right-3 h-0.5 bg-secondary rounded-full opacity-0"></div>
          </button>
        </div>
        <DetailTabPanel>
          <UniversityResearchOverviewSection />
        </DetailTabPanel>
      </div>
    </main>
  );
}
