import MetricRanking from "./components/MetricRanking";
import ComparisonPanel from "./components/ComparisonPanel";
import AlgorithmicIntegrityRankingMethodologySection from "./components/ScholarRankingsPageAlgorithmicIntegrityRankingMethodologySection";
import Icon from "../../components/common/Icon";
import { usePage } from "../../hooks/PageContext";

export default function ScholarRankingsPage() {
  const page = usePage();
  return (
    <main className="flex-1 pt-[72px] bg-background w-full px-margin-desktop py-space-xl">
      <div className="flex flex-col w-full">
        <AlgorithmicIntegrityRankingMethodologySection />
        <div className="rc-page-banner flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
          <div className="flex flex-col max-w-3xl">
            <div className="flex items-center gap-space-xs font-label-sm text-label-sm text-secondary uppercase tracking-widest font-semibold mb-1">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              {" Research Intelligence "}
            </div>
            <h1 className="font-headline-xl text-headline-xl text-primary tracking-tight">
              {"Influential Scholars"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-1">
              {
                " Browse overall metrics or choose a research area to rank scholars by citations and publications of classified papers. "
              }
            </p>
          </div>
          <button
            className="flex items-center gap-space-xs px-4 py-2.5 rounded-lg bg-surface-container-lowest hover:bg-surface-container-low text-on-surface shadow-sm transition-all self-start md:self-auto cursor-pointer flex-shrink-0 group"
            type="button"
            onClick={() => page.openDialog("methodologyModal")}
          >
            <Icon
              name="info"
              className="material-symbols-outlined text-[18px] text-secondary group-hover:rotate-12 transition-transform"
            />
            <span className="font-title-md text-title-md">
              {"How Rankings Work"}
            </span>
          </button>
        </div>
        <MetricRanking type="researchers" />
        <ComparisonPanel type="researchers" />
      </div>
    </main>
  );
}
