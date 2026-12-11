import DetailReturn from "../../components/common/DetailReturn";
import ProfDrUmarShahbazKhanSection from "./components/ResearcherDetailsPageProfDrUmarShahbazKhanSection";
import Section2Section from "./components/ResearcherDetailsPageSection2Section";
import AcademicOverviewSection from "./components/ResearcherDetailsPageAcademicOverviewSection";
import { usePage } from "../../hooks/PageContext";
import DetailTabPanel from "../../components/cards/DetailTabPanel";

export default function ResearcherDetailsPage() {
  const page = usePage();
  return (
    <main className="rc-detail-main flex-1 bg-background w-full px-margin-desktop pb-space-xl">
      <div className="flex flex-col w-full">
        <DetailReturn to="/researchers" label="Back to Scholars" />
        <ProfDrUmarShahbazKhanSection />
        <Section2Section />
        <div className="flex items-center gap-space-xs mb-space-lg overflow-x-auto pb-1">
          <button
            className="px-5 py-2.5 rounded-lg bg-primary text-on-primary font-title-md text-title-md font-semibold shadow-sm flex-shrink-0 cursor-pointer"
            type="button"
            onClick={() => page.setTab("overview")}
            aria-pressed={page.tab === "overview"}
            data-page-tab="true"
          >
            {page.entityText(" Overview ")}
          </button>
          <button
            className="px-5 py-2.5 rounded-lg bg-surface-container-lowest hover:bg-surface-container text-on-surface-variant hover:text-on-surface font-title-md text-title-md font-semibold transition-colors flex-shrink-0 cursor-pointer"
            type="button"
            onClick={() => page.setTab("publications")}
            aria-pressed={page.tab === "publications"}
            data-page-tab="true"
          >
            {page.entityText(" Publications (145) ")}
          </button>
          <button
            className="px-5 py-2.5 rounded-lg bg-surface-container-lowest hover:bg-surface-container text-on-surface-variant hover:text-on-surface font-title-md text-title-md font-semibold transition-colors flex-shrink-0 cursor-pointer"
            type="button"
            onClick={() => page.setTab("areas")}
            aria-pressed={page.tab === "areas"}
            data-page-tab="true"
          >
            {page.entityText(" Research Areas (5) ")}
          </button>
          <button
            className="px-5 py-2.5 rounded-lg bg-surface-container-lowest hover:bg-surface-container text-on-surface-variant hover:text-on-surface font-title-md text-title-md font-semibold transition-colors flex-shrink-0 cursor-pointer"
            type="button"
            onClick={() => page.setTab("analytics")}
            aria-pressed={page.tab === "analytics"}
            data-page-tab="true"
          >
            {page.entityText(" Research Analytics ")}
          </button>
        </div>
        <DetailTabPanel>
          <AcademicOverviewSection />
        </DetailTabPanel>
      </div>
    </main>
  );
}
