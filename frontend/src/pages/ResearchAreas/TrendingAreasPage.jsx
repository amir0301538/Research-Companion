import RecordedAreaSeries from "../../components/ui/RecordedAreaSeries";
import ResearchAnalyticsOverviewSection from "../Dashboard/components/DashboardPageResearchAnalyticsOverviewSection";
import Icon from "../../components/common/Icon";
import SourceDialog from "../../components/ui/SourceDialog";
import { usePage } from "../../hooks/PageContext";

export default function TrendingAreasPage() {
  const page = usePage();
  return (
    <main className="flex-1 pt-[72px] bg-background w-full px-margin-desktop py-space-xl">
      <div className="flex flex-col w-full space-y-space-xl">
        <div className="rc-page-banner flex flex-col md:flex-row md:items-end justify-between gap-space-md">
          <div className="space-y-space-xs">
            <nav className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
              <span className="hover:text-on-surface cursor-pointer transition-colors">
                {"Dashboard"}
              </span>
              <Icon
                name="chevron_right"
                className="material-symbols-outlined text-[14px] text-outline-variant"
              />
              <span className="hover:text-on-surface cursor-pointer transition-colors">
                {"Research Intelligence"}
              </span>
              <Icon
                name="chevron_right"
                className="material-symbols-outlined text-[14px] text-outline-variant"
              />
              <span className="text-secondary font-medium">
                {"Trending Areas"}
              </span>
            </nav>
            <div className="flex items-center gap-3 pt-1">
              <div className="w-10 h-10 rounded-xl bg-secondary-container/10 flex items-center justify-center text-secondary shadow-sm">
                <Icon
                  name="trending_up"
                  className="material-symbols-outlined text-[24px]"
                />
              </div>
              <div>
                <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
                  {"Trending Research Areas"}
                </h1>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {
                    " Discover academic fields experiencing changes in research publication activity and explore emerging research opportunities. "
                  }
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-space-sm self-start md:self-auto">
            <button
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md transition-colors"
              type="button"
              onClick={() => page.openDialog("methodology-dialog")}
            >
              <Icon
                name="help_outline"
                className="material-symbols-outlined text-[18px] text-on-surface-variant"
              />
              <span>{"How Trends Are Calculated"}</span>
            </button>
            <button
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-container-lowest text-on-surface font-title-md text-title-md shadow-sm hover:bg-surface-container-low transition-all"
              type="button"
              onClick={() => page.go("/analytics")}
            >
              <Icon
                name="bar_chart_4_bars"
                className="material-symbols-outlined text-[18px] text-secondary"
              />
              <span>{"View Research Analytics"}</span>
            </button>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-xl bg-surface-container-low p-space-lg shadow-sm">
          <div className="absolute -right-8 -top-8 w-44 h-44 rounded-full bg-secondary-container/10 blur-2xl pointer-events-none"></div>
          <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-space-md">
            <div className="space-y-1.5 max-w-4xl">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container/15 text-secondary font-label-sm text-label-sm">
                <Icon
                  name="trending_up"
                  className="material-symbols-outlined text-[14px]"
                />
                <span>{"Bibliometric Velocity Tracking"}</span>
              </div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                {"Understand What's Changing in Academic Research"}
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {
                  " Research Companion analyzes publication activity across research areas and time periods to help you understand how academic research interests evolve. "
                }
              </p>
            </div>
            <div className="flex items-start gap-2.5 p-3 rounded-lg bg-surface-container-lowest/80 text-on-surface-variant max-w-md shadow-sm">
              <Icon
                name="verified"
                className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5"
              />
              <div className="space-y-0.5">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold">
                  {"Scientific Boundary"}
                </span>
                <p className="font-body-sm text-body-sm leading-snug">
                  {
                    " Publication growth indicates a change in research activity, not necessarily a change in research quality. "
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
        <ResearchAnalyticsOverviewSection />
        <RecordedAreaSeries />
        <SourceDialog
          id="methodology-dialog"
          title="Bibliometric Trend Methodology"
        >
          <div
            id="methodology-dialog"
            className="backdrop:bg-primary/40 rounded-2xl p-0 w-full max-w-2xl bg-surface-container-lowest shadow-xl text-on-surface border-0"
          >
            <div className="p-space-lg space-y-space-md">
              <div className="flex items-center justify-between pb-2 border-b border-outline-variant/30">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-secondary-container/15 text-secondary flex items-center justify-center">
                    <Icon
                      name="biotech"
                      className="material-symbols-outlined text-[18px]"
                    />
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    {"Bibliometric Trend Methodology"}
                  </h3>
                </div>
                <button
                  aria-label="Close"
                  className="p-1 rounded-lg text-outline hover:text-on-surface hover:bg-surface-container transition-colors"
                  type="button"
                  onClick={() => page.closeDialog()}
                >
                  <Icon
                    name="close"
                    className="material-symbols-outlined text-[20px]"
                  />
                </button>
              </div>
              <div className="space-y-space-md font-body-md text-body-md text-on-surface-variant">
                <p>Annual activity counts publications by their recorded year. Stored area trends report the publication count and recorded growth rate for each reporting period.</p>
                <p>The last-calculated timestamp records the refresh time. Area growth is unavailable for periods with no stored trend record.</p>
                <div className="p-3 rounded-lg bg-surface-container-low flex items-start gap-2">
                  <Icon
                    name="info"
                    className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5"
                  />
                  <p className="font-body-sm text-body-sm">
                    {
                      " For academic inquiries regarding methodological parameters or pilot institution expansion, contact the Research Companion editorial team. "
                    }
                  </p>
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <button
                  className="px-4 py-2 rounded-lg bg-primary text-on-primary font-title-md text-title-md hover:bg-primary/90 transition-colors"
                  type="button"
                  onClick={() => page.closeDialog()}
                >
                  {" Understood "}
                </button>
              </div>
            </div>
          </div>
        </SourceDialog>
      </div>
    </main>
  );
}
