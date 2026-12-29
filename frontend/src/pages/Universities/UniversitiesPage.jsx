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
            <h1>Explore HEIs</h1>
            <p>Discover higher education institutions, explore their academic researchers, and understand available research activity.</p>
          </div>
          <div className="rc-university-action">
            <button type="button" className="inline-flex items-center gap-2 px-4 py-3 rounded-lg font-semibold" onClick={() => page.go("/rankings/universities")}>
              <Icon name="emoji_events" /> View Influential HEIs <Icon name="arrow_forward" />
            </button>
          </div>
        </section>
        <Section1Section />
        <Section2Section />
        <CatalogCollection
          type="universities" hideSummary
          className="grid grid-cols-1 lg:grid-cols-2 gap-gutter mb-space-xl"
        />

        <ExploreUniversityResearchPerformanceSection />
      </div>
    </main>
  );
}
