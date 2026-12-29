import AcademicMetrics from "../../components/common/AcademicMetrics";
import PublicationResultsSection from "./components/PublicationsPagePublicationResultsSection";
import Icon from "../../components/common/Icon";
import { usePage } from "../../hooks/PageContext";
import { usePublicationCount } from "../../hooks/usePublicationCount";
import { useDatasetOverview } from "../../hooks/useDatasetOverview";
import { Link } from "react-router-dom";

export default function PublicationsPage() {
  const page = usePage();
  const overview = useDatasetOverview();
  const classified = usePublicationCount({classified:true});
  return (
    <main className="flex-1 pt-[72px] bg-background w-full px-margin-desktop py-space-xl">
      <div className="flex flex-col w-full">
        <div className="rc-page-banner flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest font-semibold">
                {"Scholarly Index"}
              </span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-secondary"></span>
              <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">
                {"Publication catalogue"}
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
              {"Impactful Publications"}
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1 max-w-3xl">
              {
                " Discover scholarly publications, explore academic contributions, and find research resources relevant to your interests. "
              }
            </p>
          </div>
          <div className="flex-shrink-0">
            <Link
              to="/favourites?tab=publications"
              className="inline-flex items-center gap-space-xs px-4 py-2.5 bg-surface-container-lowest text-primary hover:bg-surface-container-high rounded-xl shadow-sm transition-all duration-200 group"
            >
              <Icon
                name="bookmark"
                className="material-symbols-outlined text-[20px] text-secondary group-hover:scale-110 transition-transform"
              />
              <span className="font-label-md text-label-md font-semibold">
                {"My Favourite Publications"}
              </span>
              <span className="ml-1 px-1.5 py-0.5 rounded-full bg-surface-container text-secondary font-label-sm text-label-sm">
                {page.favouriteCounts.publications}
              </span>
            </Link>
          </div>
        </div>
        <AcademicMetrics items={[
          ["Available Publications",overview?.publications,"library_books","Indexed publication records."],
          ["Classified Publications",classified,"category","Publications assigned to a research area."],
          ["Associated Scholars",overview?.researchers,"school","Scholar profiles in the dataset."]
        ]}/>
        <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm mb-space-lg">
          <div className="relative flex flex-col md:flex-row items-center gap-space-sm">
            <div className="relative flex-1 w-full flex items-center">
              <div className="absolute left-4 pointer-events-none text-on-surface-variant flex items-center">
                <Icon
                  name="search"
                  className="material-symbols-outlined text-[24px]"
                />
              </div>
              <input
                id="scholarly-search-input"
                placeholder="Search publication titles, authors, or research keywords..."
                type="text"
                className="w-full pl-12 pr-4 py-3.5 bg-surface-container-low rounded-xl font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:shadow-md transition-all duration-150"
                value={page.values["q"] ?? ""}
                onChange={(event) => page.setField("q", event.target.value)}
                name="q"
              />
            </div>
            <button
              className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary hover:bg-primary-container text-on-primary rounded-xl font-title-md text-title-md transition-colors shadow-sm"
              type="button"
              onClick={() => page.act("search")}
            >
              <span>{"Search Metadata"}</span>
              <Icon
                name="arrow_forward"
                className="material-symbols-outlined text-[18px]"
              />
            </button>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-xs mt-3 pt-3">
            <div className="flex items-center gap-1.5 text-on-surface-variant">
              <Icon
                name="info"
                className="material-symbols-outlined text-[16px] text-secondary"
              />
              <span className="font-body-sm text-body-sm">
                {
                  "Search through available publication metadata collected from Google Scholar."
                }
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-label-sm text-label-sm text-outline">
                {"Quick Filters:"}
              </span>
              <button
                className="px-2.5 py-1 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-sm text-label-sm transition-colors"
                type="button"
                onClick={() => page.setField("yearMin", "2023")}
              >
                {"Recent (2023+)"}
              </button>
              <button
                className="px-2.5 py-1 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-sm text-label-sm transition-colors"
                type="button"
                onClick={() => page.setField("hasCitations", true)}
              >
                {"Has Citations"}
              </button>
            </div>
          </div>
        </div>
        <PublicationResultsSection />
      </div>
    </main>
  );
}
