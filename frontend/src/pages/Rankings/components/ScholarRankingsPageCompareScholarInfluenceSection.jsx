import MetricRanking from "./MetricRanking";
import Icon from "../../../components/common/Icon";
import ComparisonPanel from "../../../pages/Rankings/components/ComparisonPanel";
import { usePage } from "../../../hooks/PageContext";

export default function CompareScholarInfluenceSection() {
  const page = usePage();
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg mb-space-xl">
      <div className="lg:col-span-6 bg-surface-container-lowest rounded-xl shadow-sm p-space-lg flex flex-col justify-between">
        <div>
          <MetricRanking type="researchers" /><ComparisonPanel type="researchers" />
          <div className="relative my-space-lg h-56 bg-surface-container-low rounded-xl flex flex-col items-center justify-center overflow-hidden p-6">
            <div className="absolute inset-0 flex items-end justify-between px-10 pb-4 opacity-15 pointer-events-none">
              <div className="w-12 h-32 bg-secondary rounded-t"></div>
              <div className="w-12 h-44 bg-secondary rounded-t"></div>
              <div className="w-12 h-20 bg-secondary rounded-t"></div>
              <div className="w-12 h-36 bg-secondary rounded-t"></div>
            </div>
            <div className="relative z-10 flex flex-col items-center text-center max-w-sm">
              <span className="px-3 py-1 rounded-full bg-surface-container-highest text-secondary font-label-sm text-label-sm font-semibold mb-2">
                {
                  " Influence comparisons will appear when area-specific ranking data is available. "
                }
              </span>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {
                  " Visualization awaits algorithm execution to plot true domain velocity vectors. "
                }
              </p>
            </div>
          </div>
        </div>
        <div className="p-space-sm bg-surface-container-low rounded-lg flex items-start gap-2 text-on-surface-variant">
          <Icon
            name="policy"
            className="material-symbols-outlined text-[16px] text-outline mt-0.5"
          />
          <p className="font-body-sm text-body-sm">
            <strong className="font-semibold text-on-surface">
              {"Strict Model Rule:"}
            </strong>
            {
              " Overall citations and lifetime publication counts are not substituted for domain-specific influence. "
            }
          </p>
        </div>
      </div>
      <div className="lg:col-span-6 bg-surface-container-lowest rounded-xl shadow-sm p-space-lg flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-space-xs text-secondary font-label-sm text-label-sm uppercase tracking-wider font-semibold mb-1">
            <Icon
              name="menu_book"
              className="material-symbols-outlined text-[16px]"
            />
            {" Scientific Transparency "}
          </div>
          <h2 className="font-headline-sm text-headline-sm text-primary mb-1">
            {"How Scholar Influence Is Calculated"}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
            {
              " Understanding the 5 foundational criteria powering the Research Companion intelligence matrix. "
            }
          </p>
          <div className="space-y-3">
            <div className="flex items-start gap-space-sm p-2 rounded-lg hover:bg-surface-container-low transition-colors">
              <span className="w-6 h-6 rounded bg-surface-container flex items-center justify-center font-label-sm text-label-sm font-bold text-secondary flex-shrink-0 mt-0.5">
                {"1"}
              </span>
              <div>
                <h3 className="font-title-md text-title-md text-primary leading-tight">
                  {"Area-Specific Influence"}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  {
                    "Scholars are evaluated strictly within their sub-discipline, preventing generalist popularity from skewing narrow domain rankings."
                  }
                </p>
              </div>
            </div>
            <div className="flex items-start gap-space-sm p-2 rounded-lg hover:bg-surface-container-low transition-colors">
              <span className="w-6 h-6 rounded bg-surface-container flex items-center justify-center font-label-sm text-label-sm font-bold text-secondary flex-shrink-0 mt-0.5">
                {"2"}
              </span>
              <div>
                <h3 className="font-title-md text-title-md text-primary leading-tight">
                  {"Relevant Publications Only"}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  {
                    "Only manuscripts verified and assigned to the selected taxonomy node contribute toward the composite authority metric."
                  }
                </p>
              </div>
            </div>
            <div className="flex items-start gap-space-sm p-2 rounded-lg hover:bg-surface-container-low transition-colors">
              <span className="w-6 h-6 rounded bg-surface-container flex items-center justify-center font-label-sm text-label-sm font-bold text-secondary flex-shrink-0 mt-0.5">
                {"3"}
              </span>
              <div>
                <h3 className="font-title-md text-title-md text-primary leading-tight">
                  {"Dual Performance Indicators"}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  {
                    "The pipeline combines domain publication velocity (recent momentum) with verifiable area-specific citation impact."
                  }
                </p>
              </div>
            </div>
            <div className="flex items-start gap-space-sm p-2 rounded-lg hover:bg-surface-container-low transition-colors">
              <span className="w-6 h-6 rounded bg-surface-container flex items-center justify-center font-label-sm text-label-sm font-bold text-secondary flex-shrink-0 mt-0.5">
                {"4"}
              </span>
              <div>
                <h3 className="font-title-md text-title-md text-primary leading-tight">
                  {"Scholar Status vs. Influence"}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  {
                    "Categorization as Novice, Senior, or Expert reflects volume of work, not rank, ensuring high-impact junior authors retain visibility."
                  }
                </p>
              </div>
            </div>
            <div className="flex items-start gap-space-sm p-2 rounded-lg hover:bg-surface-container-low transition-colors">
              <span className="w-6 h-6 rounded bg-surface-container flex items-center justify-center font-label-sm text-label-sm font-bold text-secondary flex-shrink-0 mt-0.5">
                {"5"}
              </span>
              <div>
                <h3 className="font-title-md text-title-md text-primary leading-tight">
                  {"Dataset Corpus Coverage"}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  {
                    "Rankings represent the verified ingested institutional corpus, avoiding unwarranted international extrapolations."
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="pt-space-md border-t border-outline-variant/30 flex items-center justify-between">
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {"Version 2.4 Algorithmic Specification"}
          </span>
          <button
            className="font-title-md text-title-md text-secondary hover:underline inline-flex items-center gap-1 cursor-pointer"
            type="button"
            onClick={() => page.openDialog("methodologyModal")}
          >
            <span>{"Read Full Whitepaper"}</span>
            <Icon
              name="open_in_new"
              className="material-symbols-outlined text-[16px]"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
