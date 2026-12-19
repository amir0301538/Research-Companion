import PublicationResultsSection from "./components/PublicationsPagePublicationResultsSection";
import Icon from "../../components/common/Icon";
import { usePage } from "../../hooks/PageContext";
import { useDatasetOverview } from "../../hooks/useDatasetOverview";
import { Link } from "react-router-dom";

export default function PublicationsPage() {
  const page = usePage();
  const overview = useDatasetOverview();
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md mb-space-lg">
          <div className="bg-surface-container-lowest rounded-2xl p-space-md shadow-sm flex items-center justify-between">
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">
                {"Available Publications"}
              </span>
              <span className="font-headline-lg text-headline-lg text-primary font-bold mt-1 tracking-tight">
                {overview?.publications ?? "—"}
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1 mt-0.5">
                <Icon
                  name="auto_stories"
                  className="material-symbols-outlined text-[14px] text-secondary"
                />
                {" Primary harvested records "}
              </span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-primary">
              <Icon
                name="library_books"
                className="material-symbols-outlined text-[26px]"
              />
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-2xl p-space-md shadow-sm flex items-center justify-between">
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">
                {"Associated Scholars"}
              </span>
              <span className="font-headline-lg text-headline-lg text-primary font-bold mt-1 tracking-tight">
                {overview?.researchers ?? "—"}
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1 mt-0.5">
                <Icon
                  name="verified"
                  className="material-symbols-outlined text-[14px] text-secondary"
                />
                {" Institutional mentors "}
              </span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-primary">
              <Icon
                name="school"
                className="material-symbols-outlined text-[26px]"
              />
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-2xl p-space-md shadow-sm flex items-center justify-between">
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">
                {"Classification"}
              </span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="font-headline-lg text-headline-lg text-error font-bold tracking-tight">
                  <Link className="text-secondary text-title-md" to="/research-areas">Explore research areas</Link>
                </span>
                <span className="font-title-md text-title-md text-on-surface-variant">
                </span>
              </div>
              <span className="font-body-sm text-body-sm text-outline flex items-center gap-1 mt-0.5">
                <span className="inline-block w-2 h-2 rounded-full bg-error animate-pulse"></span>
                {" Filter the catalogue by recorded research area "}
              </span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-on-surface-variant">
              <Icon
                name="category"
                className="material-symbols-outlined text-[26px]"
              />
            </div>
          </div>
        </div>
        <div className="bg-surface-container-low rounded-xl p-4 mb-space-lg flex items-start gap-space-md shadow-sm">
          <div className="p-2 rounded-lg bg-surface-container-high text-secondary flex-shrink-0">
            <Icon
              name="pending_actions"
              className="material-symbols-outlined text-[22px]"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-title-md text-title-md text-primary font-semibold">
              {"Research area assignments"}
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
              {
                "Publications with no research area assignment can still be explored by title, scholar, year, venue, and citations."
              }
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-primary font-label-sm text-label-sm font-semibold flex-shrink-0 self-center">
            {" Phase 1 Discovery "}
          </span>
        </div>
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
