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
        <section className="rc-page-banner rc-university-banner">
          <div className="rc-university-copy">
            <div className="rc-university-tags">
              <span className="rc-banner-pill rounded-full px-3 py-1 text-sm font-semibold">Higher Education Institutions (HEIs)</span>
            </div>
            <h1>Explore Universities</h1>
            <p>Discover higher education institutions, explore their academic researchers, and understand available research activity.</p>
          </div>
          <div className="rc-university-action">
            <button type="button" className="inline-flex items-center gap-2 px-4 py-3 rounded-lg font-semibold" onClick={() => page.go("/rankings/universities")}>
              <Icon name="emoji_events" /> View Influential Universities <Icon name="arrow_forward" />
            </button>
          </div>
        </section>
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
                " These statistics represent the current Research Companion dataset. They do not represent the complete academic research output of the listed universities. Metrics reflect current Oracle affiliation and publication relationships. "
              }
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2 self-center text-outline">
            <span className="font-label-sm text-label-sm font-semibold">
              {"Current indexed records"}
            </span>
          </div>
        </div>
        <Section2Section />
        <div className="flex items-center justify-between mb-space-md px-1 flex-wrap gap-2">
          <div className="flex items-baseline gap-space-sm">
            <h2 className="font-headline-sm text-headline-sm text-primary">
              {"Available Universities"}
            </h2>
            <span className="font-label-md text-label-md text-on-surface-variant font-medium"></span>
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
