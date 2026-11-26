import CustomizeYourResearchAnalysisSection from "./components/AnalyticsPageCustomizeYourResearchAnalysisSection";
import Section2Section from "./components/AnalyticsPageSection2Section";
import PublicationResearchAreaCoverageSection from "./components/AnalyticsPagePublicationResearchAreaCoverageSection";
import UniversityResearchActivitySection from "./components/AnalyticsPageUniversityResearchActivitySection";
import PublicationTrendsOverTimeSection from "./components/AnalyticsPagePublicationTrendsOverTimeSection";
import ScholarCitationComparisonSection from "./components/AnalyticsPageScholarCitationComparisonSection";
import ExploreResearchDataSection from "./components/AnalyticsPageExploreResearchDataSection";
import Icon from "../../components/common/Icon";
import SourceDialog from "../../components/ui/SourceDialog";
import { usePage } from "../../hooks/PageContext";

export default function AnalyticsPage() {
  const page = usePage();
  return (
    <main className="flex-1 pt-[72px] bg-background w-full px-margin-desktop py-space-xl">
      <div className="flex flex-col w-full">
        <section className="flex flex-col md:flex-row md:items-start md:justify-between gap-space-lg mb-space-xl">
          <div className="space-y-space-xs max-w-3xl">
            <div className="flex items-center gap-space-xs">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container-high text-secondary font-label-sm text-label-sm uppercase tracking-wider">
                <Icon
                  name="query_stats"
                  className="material-symbols-outlined text-[14px]"
                />
                {" Quantitative Intelligence "}
              </span>
              <span className="text-outline text-label-sm font-label-sm">
                {"•"}
              </span>
              <span className="text-on-surface-variant font-label-sm text-label-sm">
                {"Live System Snapshot"}
              </span>
            </div>
            <h1 className="font-headline-xl text-headline-xl text-primary tracking-tight">
              {"Research Analytics"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              {
                " Explore academic research activity through publication statistics, citation analysis, research-area insights, and institutional comparisons across linked author networks. "
              }
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-space-sm flex-shrink-0">
            <button
              type="button"
              className="inline-flex items-center gap-space-xs px-space-md py-2.5 rounded-xl bg-surface-container-lowest text-on-surface hover:bg-surface-container shadow-sm transition-all font-title-md text-title-md"
              onClick={() =>
                page.act("demo", {
                  label: "trending_up Explore Trending Areas",
                })
              }
            >
              <Icon
                name="trending_up"
                className="material-symbols-outlined text-secondary text-[20px]"
              />
              <span>{"Explore Trending Areas"}</span>
            </button>
            <button
              className="inline-flex items-center gap-space-xs px-space-md py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container shadow-sm transition-all font-title-md text-title-md"
              type="button"
              onClick={() =>
                page.act("demo", { label: "info Understanding Analytics" })
              }
            >
              <Icon
                name="info"
                className="material-symbols-outlined text-[20px]"
              />
              <span>{"Understanding Analytics"}</span>
            </button>
          </div>
        </section>
        <CustomizeYourResearchAnalysisSection />
        <Section2Section />
        <PublicationResearchAreaCoverageSection />
        <UniversityResearchActivitySection />
        <PublicationTrendsOverTimeSection />
        <ScholarCitationComparisonSection />
        <section className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm mb-space-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md mb-space-lg">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Icon
                  name="target"
                  className="material-symbols-outlined text-secondary text-[22px]"
                />
                <h3 className="font-headline-sm text-headline-sm text-primary">
                  {"Current Research Focus"}
                </h3>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {
                  " Algorithmic detection of active experimental pathways over the last 36 months. "
                }
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-space-sm">
              <div className="relative min-w-[260px]">
                <select
                  className="w-full h-10 px-3 pr-8 bg-surface-container-low text-on-surface font-body-md text-body-md rounded-xl outline-none focus:ring-2 focus:ring-secondary/20 cursor-pointer"
                  value={
                    page.values["field-4"] ?? "Prof. Dr. Umar Shahbaz Khan"
                  }
                  onChange={(event) =>
                    page.setField("field-4", event.target.value)
                  }
                  aria-label="Field 4"
                  name="field-4"
                >
                  <option value="Prof. Dr. Umar Shahbaz Khan">
                    {"Prof. Dr. Umar Shahbaz Khan"}
                  </option>
                  <option value="Takreem Haider">{"Takreem Haider"}</option>
                  <option value="Dr Mansoor Ahmed Khan">
                    {"Dr Mansoor Ahmed Khan"}
                  </option>
                  <option value="Dr. Muhammad Sajid Qureshi">
                    {"Dr. Muhammad Sajid Qureshi"}
                  </option>
                </select>
                <Icon
                  name="expand_more"
                  className="material-symbols-outlined absolute right-2.5 top-2.5 pointer-events-none text-outline text-[18px]"
                />
              </div>
              <button
                className="px-space-md py-2 rounded-xl bg-surface-container text-on-surface hover:bg-surface-container-high font-title-md text-title-md transition-colors"
                type="button"
                onClick={() =>
                  page.act("demo", { label: "View Research Focus" })
                }
              >
                {" View Research Focus "}
              </button>
            </div>
          </div>
          <div className="p-space-lg rounded-xl bg-surface-container-low flex flex-col sm:flex-row items-start sm:items-center gap-space-md">
            <div className="w-12 h-12 rounded-xl bg-surface-container-highest text-secondary flex items-center justify-center flex-shrink-0">
              <Icon
                name="psychology"
                className="material-symbols-outlined text-[26px]"
              />
            </div>
            <div className="space-y-1">
              <h4 className="font-title-md text-title-md text-primary font-semibold">
                {" Current Research Focus Has Not Been Calculated Yet "}
              </h4>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-4xl leading-relaxed">
                {
                  " Research Companion will analyze recent publications and their assigned research areas to identify current research activity, separate from lifetime research interests. This distinguishes foundational graduate works from active laboratory trajectory. "
                }
              </p>
            </div>
          </div>
        </section>
        <ExploreResearchDataSection />
        <footer className="bg-surface-container-low rounded-2xl p-space-lg mb-space-md">
          <div className="flex items-center gap-space-sm mb-space-md">
            <Icon
              name="school"
              className="material-symbols-outlined text-secondary text-[24px]"
            />
            <h3 className="font-headline-sm text-headline-sm text-primary">
              {"Understanding Research Companion Analytics"}
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-lg">
            <div className="space-y-1">
              <h4 className="font-title-md text-title-md text-primary font-semibold">
                {"Publication Deduplication"}
              </h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                {
                  " Publication counts reflect deduplicated unique bibliographic records linked directly to verified scholar profiles, avoiding double counting in multi-authored papers. "
                }
              </p>
            </div>
            <div className="space-y-1">
              <h4 className="font-title-md text-title-md text-primary font-semibold">
                {"Citation Integrity"}
              </h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                {
                  " Missing citation records remain marked as unavailable instead of imputed to zero, ensuring mathematical integrity across institutional percentile metrics. "
                }
              </p>
            </div>
            <div className="space-y-1">
              <h4 className="font-title-md text-title-md text-primary font-semibold">
                {"Area Taxonomy Dependencies"}
              </h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                {
                  " Research-area distributions require granular publication tagging. Once taxonomy inference routines execute, multi-disciplinary distributions activate automatically. "
                }
              </p>
            </div>
            <div className="space-y-1">
              <h4 className="font-title-md text-title-md text-primary font-semibold">
                {"Google Scholar Telemetry"}
              </h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                {
                  " Author profiles and citation trajectories are refreshed via Google Scholar data crawlers, maintaining alignment with external global indexing standards. "
                }
              </p>
            </div>
          </div>
        </footer>
        <SourceDialog id="analyticsInfoModal" title="Analytical Methodology">
          <div
            id="analyticsInfoModal"
            className="items-center justify-center bg-primary/40 backdrop-blur-sm p-4"
          >
            <div className="bg-surface-container-lowest max-w-2xl w-full rounded-2xl p-space-xl shadow-xl space-y-space-md relative">
              <div className="flex items-center justify-between pb-space-sm border-b border-surface-container">
                <div className="flex items-center gap-space-sm">
                  <div className="w-10 h-10 rounded-xl bg-surface-container-high text-secondary flex items-center justify-center">
                    <Icon
                      name="menu_book"
                      className="material-symbols-outlined text-[24px]"
                    />
                  </div>
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-primary">
                      {"Analytical Methodology"}
                    </h3>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      {"Companion Intelligence Framework v2.4"}
                    </span>
                  </div>
                </div>
                <button
                  aria-label="Close"
                  className="text-outline hover:text-on-surface p-1 rounded-lg hover:bg-surface-container transition-colors"
                  type="button"
                  onClick={() => page.closeDialog()}
                >
                  <Icon
                    name="close"
                    className="material-symbols-outlined text-[22px]"
                  />
                </button>
              </div>
              <div className="space-y-space-sm text-on-surface-variant font-body-md text-body-md leading-relaxed">
                <p>
                  {" The "}
                  <strong className="text-primary">
                    {"Research Companion Analytics Engine"}
                  </strong>
                  {
                    " provides quantitative intelligence synthesized from multiple indexing corpora. "
                  }
                </p>
                <ul className="list-disc pl-5 space-y-2 text-on-surface-variant">
                  <li>
                    <strong>{"Deduplication Pipeline:"}</strong>
                    {
                      " Disambiguates co-authored papers across represented scholars."
                    }
                  </li>
                  <li>
                    <strong>{"Citation Completeness:"}</strong>
                    {
                      " Preserves raw telemetry states without biasing medians by coercing null counts to zeroes."
                    }
                  </li>
                  <li>
                    <strong>{"Temporal Normalization:"}</strong>
                    {
                      " Filters out future pre-prints and non-standard conference year notations from historical curves."
                    }
                  </li>
                </ul>
              </div>
              <div className="pt-space-sm flex justify-end">
                <button
                  className="px-space-md py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container font-title-md text-title-md transition-all"
                  type="button"
                  onClick={() => page.act("demo", { label: "Close Window" })}
                >
                  {" Close Window "}
                </button>
              </div>
            </div>
          </div>
        </SourceDialog>
      </div>
    </main>
  );
}
