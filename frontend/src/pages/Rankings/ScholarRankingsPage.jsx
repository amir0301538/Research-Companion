import AlgorithmicIntegrityRankingMethodologySection from "./components/ScholarRankingsPageAlgorithmicIntegrityRankingMethodologySection";
import CategoryChooseAResearchAreaSection from "./components/ScholarRankingsPageCategoryChooseAResearchAreaSection";
import Section3Section from "./components/ScholarRankingsPageSection3Section";
import LeadingScholarsInArtificialIntelligenceSection from "./components/ScholarRankingsPageLeadingScholarsInArtificialIntelligenceSection";
import AreaSpecificScholarRankingsSection from "./components/ScholarRankingsPageAreaSpecificScholarRankingsSection";
import CompareScholarInfluenceSection from "./components/ScholarRankingsPageCompareScholarInfluenceSection";
import Icon from "../../components/common/Icon";
import { usePage } from "../../hooks/PageContext";

export default function ScholarRankingsPage() {
  const page = usePage();
  return (
    <main className="flex-1 pt-[72px] bg-background w-full px-margin-desktop py-space-xl">
      <div className="flex flex-col w-full">
        <AlgorithmicIntegrityRankingMethodologySection />
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
          <div className="flex flex-col max-w-3xl">
            <div className="flex items-center gap-space-xs font-label-sm text-label-sm text-secondary uppercase tracking-widest font-semibold mb-1">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              {" Research Intelligence "}
            </div>
            <h1 className="font-headline-xl text-headline-xl text-primary tracking-tight">
              {"Influential Scholars"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-1">
              {
                " Discover leading academic researchers based on verified research performance within a selected academic field. "
              }
            </p>
          </div>
          <button
            className="flex items-center gap-space-xs px-4 py-2.5 rounded-lg bg-surface-container-lowest hover:bg-surface-container-low text-on-surface shadow-sm transition-all self-start md:self-auto cursor-pointer flex-shrink-0 group"
            type="button"
            onClick={() => page.openDialog("methodologyModal")}
          >
            <Icon
              name="info"
              className="material-symbols-outlined text-[18px] text-secondary group-hover:rotate-12 transition-transform"
            />
            <span className="font-title-md text-title-md">
              {"How Rankings Work"}
            </span>
          </button>
        </div>
        <CategoryChooseAResearchAreaSection />
        <div className="rounded-xl bg-surface-container-low p-space-md mb-space-lg flex flex-col md:flex-row md:items-center justify-between gap-space-sm">
          <div className="flex items-center gap-space-sm min-w-0">
            <div className="w-8 h-8 rounded-lg bg-primary-container text-on-primary flex items-center justify-center flex-shrink-0">
              <Icon
                name="hub"
                className="material-symbols-outlined text-[18px]"
              />
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-body-sm text-body-sm">
              <span className="font-semibold text-on-surface">
                {"Selected Area:"}
              </span>
              <span className="text-primary font-title-md text-title-md">
                {"Artificial Intelligence"}
              </span>
              <span className="text-outline-variant">{"•"}</span>
              <span className="text-on-surface-variant font-mono">
                {"Taxonomy ID: RA-0883"}
              </span>
              <span className="text-outline-variant">{"•"}</span>
              <span className="px-2 py-0.5 rounded-full bg-surface-container-highest text-secondary font-label-sm text-label-sm">
                {"0 Classified Publications"}
              </span>
              <span className="text-outline-variant">{"•"}</span>
              <span className="text-on-surface-variant">
                {"4 Dataset Scholars"}
              </span>
              <span className="text-outline-variant">{"•"}</span>
              <span className="text-error font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
                {" Classification & Scoring Pending "}
              </span>
            </div>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-1 font-title-md text-title-md text-secondary hover:underline flex-shrink-0"
            onClick={() =>
              page.act("demo", {
                label: "Explore This Research Area arrow_forward",
              })
            }
          >
            <span>{"Explore This Research Area"}</span>
            <Icon
              name="arrow_forward"
              className="material-symbols-outlined text-[16px]"
            />
          </button>
        </div>
        <Section3Section />
        <LeadingScholarsInArtificialIntelligenceSection />
        <AreaSpecificScholarRankingsSection />
        <CompareScholarInfluenceSection />
      </div>
    </main>
  );
}
