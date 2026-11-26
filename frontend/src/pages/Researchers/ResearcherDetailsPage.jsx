import ProfDrUmarShahbazKhanSection from "./components/ResearcherDetailsPageProfDrUmarShahbazKhanSection";
import Section2Section from "./components/ResearcherDetailsPageSection2Section";
import AcademicOverviewSection from "./components/ResearcherDetailsPageAcademicOverviewSection";
import Icon from "../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../hooks/PageContext";
import DetailTabPanel from "../../components/cards/DetailTabPanel";

export default function ResearcherDetailsPage() {
  const page = usePage();
  return (
    <main className="flex-1 pt-[72px] bg-background w-full px-margin-desktop py-space-xl">
      <div className="flex flex-col w-full">
        <div className="flex flex-wrap items-center justify-between gap-space-md mb-space-lg">
          <div className="flex items-center gap-space-sm font-body-sm text-body-sm text-on-surface-variant">
            <Link
              to="/researchers"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container hover:text-on-surface text-secondary font-label-md text-label-md transition-colors shadow-sm"
            >
              <Icon
                name="arrow_back"
                className="material-symbols-outlined text-[16px]"
              />
              {page.entityText(" Back to Scholars ")}
            </Link>
            <span className="text-outline-variant font-label-md">
              {page.entityText("/")}
            </span>
            <span className="text-on-surface-variant font-body-sm">
              {page.entityText("Dashboard")}
            </span>
            <span className="text-outline-variant font-label-md">
              {page.entityText("/")}
            </span>
            <span className="text-on-surface-variant font-body-sm">
              {page.entityText("Scholars")}
            </span>
            <span className="text-outline-variant font-label-md">
              {page.entityText("/")}
            </span>
            <span className="font-label-md text-label-md text-on-surface font-semibold truncate max-w-xs md:max-w-md">
              {page.entity?.name}
            </span>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-container"></span>
            {page.entityText(" Metadata Synced with Google Scholar Archive ")}
          </div>
        </div>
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
