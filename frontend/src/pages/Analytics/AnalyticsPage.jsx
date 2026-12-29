import ResearchToolBanner from "../../components/common/ResearchToolBanner";
import CustomizeYourResearchAnalysisSection from "./components/AnalyticsPageCustomizeYourResearchAnalysisSection";
import Section2Section from "./components/AnalyticsPageSection2Section";
import PublicationResearchAreaCoverageSection from "./components/AnalyticsPagePublicationResearchAreaCoverageSection";
import UniversityResearchActivitySection from "./components/AnalyticsPageUniversityResearchActivitySection";
import PublicationTrendsOverTimeSection from "./components/AnalyticsPagePublicationTrendsOverTimeSection";
import Icon from "../../components/common/Icon";
import SourceDialog from "../../components/ui/SourceDialog";
import { usePage } from "../../hooks/PageContext";

export default function AnalyticsPage() {
  const page = usePage();
  return (
    <main className="rc-tool-page flex-1 bg-background w-full">
      <div className="flex flex-col w-full">
        <ResearchToolBanner icon="query_stats" label="Quantitative intelligence · Live system snapshot" title="Research Analytics" description="Explore academic research activity through publication statistics, citation analysis, research-area insights, and institutional comparisons across linked author networks.">
            <button
              type="button"
              className="inline-flex items-center gap-space-xs px-space-md py-2.5 rounded-xl bg-surface-container-lowest text-on-surface hover:bg-surface-container shadow-sm transition-all font-title-md text-title-md"
              onClick={() => page.go("/trends")}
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
              onClick={() => page.openDialog("analyticsInfoModal")}
            >
              <Icon
                name="info"
                className="material-symbols-outlined text-[20px]"
              />
              <span>{"Understanding Analytics"}</span>
            </button>
        </ResearchToolBanner>
        <CustomizeYourResearchAnalysisSection />
        <Section2Section />
        <PublicationResearchAreaCoverageSection />
        <UniversityResearchActivitySection />
        <PublicationTrendsOverTimeSection />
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
                  onClick={() => page.closeDialog()}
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
