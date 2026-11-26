import Section1Section from "./components/UniversitiesPageSection1Section";
import Section2Section from "./components/UniversitiesPageSection2Section";
import ExploreUniversityResearchPerformanceSection from "./components/UniversitiesPageExploreUniversityResearchPerformanceSection";
import Icon from "../../components/common/Icon";
import CatalogCollection from "../../components/cards/CatalogCollection";
import { usePage } from "../../hooks/PageContext";

export default function UniversitiesPage() {
  const page = usePage();
  return (
    <main className="flex-1 pt-[72px] bg-background w-full px-margin-desktop py-space-xl">
      <div className="flex flex-col w-full">
        <div className="flex flex-col gap-space-lg w-full mb-space-xl">
          <div className="flex items-center justify-between gap-space-md flex-wrap">
            <div className="flex items-center gap-space-sm">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full font-label-sm text-label-sm font-semibold bg-surface-container-high text-secondary tracking-wide uppercase">
                {" Higher Education Institutions (HEIs) "}
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label-sm text-label-sm bg-surface-container text-on-surface-variant font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-container animate-pulse"></span>
                {" Academic Corpus v2.4 "}
              </span>
            </div>
            <button
              aria-label="Emoji Events"
              type="button"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-container-lowest text-primary font-title-md text-title-md hover:bg-surface-container transition-all shadow-sm group"
              onClick={() =>
                page.act("demo", {
                  label:
                    "emoji_events View Influential Universities arrow_forward",
                })
              }
            >
              <Icon
                name="emoji_events"
                className="material-symbols-outlined text-[20px] text-secondary group-hover:scale-110 transition-transform"
              />
              <span>{"View Influential Universities"}</span>
              <Icon
                name="arrow_forward"
                className="material-symbols-outlined text-[16px] text-on-surface-variant"
              />
            </button>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div className="space-y-1.5 max-w-3xl">
              <div className="flex items-center gap-2 font-label-sm text-label-sm uppercase tracking-wider text-outline">
                <span>{"Institutional Directory"}</span>
                <span>{"/"}</span>
                <span>{"Indexed Repositories"}</span>
              </div>
              <h1 className="font-headline-xl text-headline-xl text-primary tracking-tight">
                {"Explore Universities"}
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                {
                  " Discover higher education institutions, explore their academic researchers, and understand available research activity. "
                }
              </p>
            </div>
            <div className="hidden lg:flex items-center gap-3 self-end text-right">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">
                  {"Index Status"}
                </span>
                <span className="font-label-md text-label-md text-on-surface font-semibold">
                  {"Synchronized"}
                </span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-primary">
                <Icon
                  name="verified"
                  className="material-symbols-outlined text-[22px]"
                />
              </div>
            </div>
          </div>
        </div>
        <Section1Section />
        <div className="w-full p-space-md mb-space-xl rounded-xl bg-surface-container-low flex items-start gap-space-md shadow-sm">
          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-secondary flex-shrink-0 mt-0.5">
            <Icon
              name="info"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-label-md text-label-md text-primary font-semibold">
              {"Dataset Boundary & Integrity Policy"}
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
              {
                " These statistics represent the current Research Companion dataset. They do not represent the complete academic research output of the listed universities. Metrics reflect linked primary author accounts and verified OpenAlex bibliographic ingestion. "
              }
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2 self-center text-outline">
            <span className="font-label-sm text-label-sm font-semibold">
              {"Coverage: 100% indexed subset"}
            </span>
          </div>
        </div>
        <Section2Section />
        <div className="flex items-center justify-between mb-space-md px-1 flex-wrap gap-2">
          <div className="flex items-baseline gap-space-sm">
            <h2 className="font-headline-sm text-headline-sm text-primary">
              {"Available Universities"}
            </h2>
            <span className="font-label-md text-label-md text-on-surface-variant font-medium">
              {"(4 universities found)"}
            </span>
          </div>
          <div className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm">
            <Icon
              name="tune"
              className="material-symbols-outlined text-[16px] text-outline"
            />
            <span>
              {"Active sort: "}
              <strong className="text-on-surface font-semibold">
                {"University Name A–Z"}
              </strong>
            </span>
          </div>
        </div>
        <CatalogCollection
          type="universities"
          className="grid grid-cols-1 lg:grid-cols-2 gap-gutter mb-space-xl"
        />

        <ExploreUniversityResearchPerformanceSection />
      </div>
    </main>
  );
}
