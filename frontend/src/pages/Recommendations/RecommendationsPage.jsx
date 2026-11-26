import CustomizeYourRecommendationsSection from "./components/RecommendationsPageCustomizeYourRecommendationsSection";
import RecommendedScholarsInArtificialIntelligenceSection from "./components/RecommendationsPageRecommendedScholarsInArtificialIntelligenceSection";
import The4StepExplainabilityFrameworkSection from "./components/RecommendationsPageThe4StepExplainabilityFrameworkSection";
import Icon from "../../components/common/Icon";
import { usePage } from "../../hooks/PageContext";

export default function RecommendationsPage() {
  const page = usePage();
  return (
    <main className="flex-1 pt-[72px] bg-background w-full px-margin-desktop py-space-xl">
      <div className="flex flex-col w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
          <div>
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant mb-space-xs"
            >
              <button
                type="button"
                className="hover:text-secondary transition-colors"
                onClick={() => page.act("demo", { label: "Dashboard" })}
              >
                {"Dashboard"}
              </button>
              <Icon
                name="chevron_right"
                className="material-symbols-outlined text-[16px] text-outline"
              />
              <span className="text-on-surface-variant">
                {"Personalization"}
              </span>
              <Icon
                name="chevron_right"
                className="material-symbols-outlined text-[16px] text-outline"
              />
              <span className="text-primary font-semibold">
                {"Recommendations"}
              </span>
            </nav>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-on-primary shadow-sm">
                <Icon
                  name="target"
                  className="material-symbols-outlined text-[24px]"
                />
              </div>
              <div>
                <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                  {"Research Recommendations"}
                </h1>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {
                    "Discover relevant scholars, publications, and universities to support your academic research journey."
                  }
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-space-sm flex-shrink-0">
            <button
              id="btn-how-it-works"
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container-low shadow-sm transition-all font-title-md text-title-md"
              type="button"
              onClick={() => page.go("/recommendations")}
            >
              <Icon
                name="info"
                className="material-symbols-outlined text-[20px] text-secondary"
              />
              <span>{"How Recommendations Work"}</span>
            </button>
          </div>
        </div>
        <div className="relative overflow-hidden bg-surface-container-low rounded-xl p-space-lg mb-space-lg shadow-sm">
          <div className="absolute right-0 top-0 -mt-6 -mr-6 w-56 h-56 rounded-full bg-secondary/5 blur-2xl pointer-events-none"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md">
            <div className="max-w-3xl space-y-2">
              <div className="flex flex-wrap items-center gap-space-sm">
                <h2 className="font-headline-sm text-headline-sm text-primary tracking-tight">
                  {"Find the Right Resources for Your Research"}
                </h2>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container text-secondary font-label-sm text-label-sm uppercase tracking-wider font-semibold">
                  <Icon
                    name="auto_awesome"
                    className="material-symbols-outlined text-[14px]"
                  />
                  {" Research-Area-Based Recommendations "}
                </span>
              </div>
              <p className="font-body-md text-body-md text-on-surface">
                {
                  " Choose a research area to explore relevant academic scholars, research publications, and universities based on available research activity and approved performance indicators. "
                }
              </p>
              <div className="flex items-center gap-2 text-on-tertiary-container font-label-md text-label-md">
                <Icon
                  name="verified"
                  className="material-symbols-outlined text-[18px]"
                />
                <span>
                  {
                    "Recommendations prioritize research-area relevance before evaluating performance indicators. Transparent and explainable."
                  }
                </span>
              </div>
            </div>
            <div className="flex-shrink-0 hidden lg:flex items-center gap-4 bg-surface-container-lowest/80 backdrop-blur-sm p-3.5 rounded-xl shadow-sm">
              <div className="text-right">
                <span className="block font-label-sm text-label-sm text-outline uppercase tracking-wider">
                  {"Corpus Baseline"}
                </span>
                <span className="font-headline-sm text-headline-sm text-primary font-bold">
                  {"178 Pubs · 4 HEIs"}
                </span>
              </div>
              <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                <Icon
                  name="database"
                  className="material-symbols-outlined text-[22px]"
                />
              </div>
            </div>
          </div>
        </div>
        <CustomizeYourRecommendationsSection />
        <div className="bg-surface-container rounded-xl p-space-md mb-space-lg flex flex-col md:flex-row md:items-center justify-between gap-space-md">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-md flex-1">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-surface-container-lowest flex items-center justify-center text-primary shadow-sm flex-shrink-0">
                <Icon
                  name="category"
                  className="material-symbols-outlined text-[20px]"
                />
              </div>
              <div>
                <span className="block font-label-sm text-label-sm text-outline uppercase tracking-wider">
                  {"Selected Area"}
                </span>
                <span className="font-title-md text-title-md text-primary">
                  {"Artificial Intelligence "}
                  <span className="font-mono text-outline font-normal text-body-sm">
                    {"(RA-0883)"}
                  </span>
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-surface-container-lowest flex items-center justify-center text-secondary shadow-sm flex-shrink-0">
                <Icon
                  name="history_toggle_off"
                  className="material-symbols-outlined text-[20px]"
                />
              </div>
              <div>
                <span className="block font-label-sm text-label-sm text-outline uppercase tracking-wider">
                  {"Last Calculated"}
                </span>
                <span className="font-title-md text-title-md text-on-surface">
                  {"Not yet generated (Pending algorithm)"}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-surface-container-lowest flex items-center justify-center text-on-tertiary-container shadow-sm flex-shrink-0">
                <Icon
                  name="rule"
                  className="material-symbols-outlined text-[20px]"
                />
              </div>
              <div>
                <span className="block font-label-sm text-label-sm text-outline uppercase tracking-wider">
                  {"Scope"}
                </span>
                <span className="font-title-md text-title-md text-on-surface">
                  {"Domain-specific verified corpus"}
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-container-lowest hover:bg-surface-container-low text-primary font-title-md text-title-md shadow-sm transition-colors flex-shrink-0"
            onClick={() =>
              page.act("demo", { label: "Explore Research Area open_in_new" })
            }
          >
            <span>{"Explore Research Area"}</span>
            <Icon
              name="open_in_new"
              className="material-symbols-outlined text-[18px]"
            />
          </button>
        </div>
        <RecommendedScholarsInArtificialIntelligenceSection />
        <The4StepExplainabilityFrameworkSection />
      </div>
    </main>
  );
}
