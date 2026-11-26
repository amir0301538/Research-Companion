import Icon from "../../../components/common/Icon";
import SourceDialog from "../../../components/ui/SourceDialog";
import { usePage } from "../../../hooks/PageContext";

export default function AlgorithmicIntegrityRankingMethodologySection() {
  const page = usePage();
  return (
    <SourceDialog
      id="methodologyModal"
      title="Algorithmic Integrity & Ranking Methodology"
    >
      <div
        id="methodologyModal"
        className="flex items-center justify-center bg-primary/40 backdrop-blur-sm transition-all duration-300"
      >
        <div className="bg-surface-container-lowest max-w-2xl w-full mx-6 rounded-xl shadow-2xl p-space-lg flex flex-col gap-space-md max-h-[870px] overflow-y-auto">
          <div className="flex items-center justify-between pb-space-xs">
            <div className="flex items-center gap-space-sm">
              <div className="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center text-secondary">
                <Icon
                  name="science"
                  className="material-symbols-outlined text-[20px]"
                />
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-primary">
                  {"Algorithmic Integrity & Ranking Methodology"}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {"How domain-specific scholastic influence is derived"}
                </p>
              </div>
            </div>
            <button
              aria-label="Close"
              className="w-8 h-8 rounded-lg hover:bg-surface-container flex items-center justify-center text-on-surface-variant transition-colors"
              type="button"
              onClick={() => page.closeDialog()}
            >
              <Icon
                name="close"
                className="material-symbols-outlined text-[20px]"
              />
            </button>
          </div>
          <div className="space-y-space-md font-body-md text-body-md text-on-surface">
            <div className="p-space-md rounded-lg bg-surface-container-low flex gap-space-sm">
              <Icon
                name="verified_user"
                className="material-symbols-outlined text-secondary text-[20px] flex-shrink-0 mt-0.5"
              />
              <p className="text-on-surface-variant font-body-sm text-body-sm leading-relaxed">
                {
                  " Research Companion adheres to strict anti-hallucination standards. Global h-indices and lifetime citations are strictly excluded from domain ranking to avoid prestige bias. "
                }
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
              <div className="p-space-md rounded-lg bg-surface-container-lowest shadow-sm flex flex-col gap-1">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">
                  {"01. Area Specificity"}
                </span>
                <span className="font-title-md text-title-md text-primary">
                  {"Domain Isolation"}
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {
                    "Scholars are evaluated exclusively against publications classified within the designated taxonomy node."
                  }
                </p>
              </div>
              <div className="p-space-md rounded-lg bg-surface-container-lowest shadow-sm flex flex-col gap-1">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">
                  {"02. Velocity & Citations"}
                </span>
                <span className="font-title-md text-title-md text-primary">
                  {"Contextual Impact"}
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {
                    "We measure weighted 3-year publication velocity alongside area-specific incoming citation counts."
                  }
                </p>
              </div>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              {
                " The mathematical model executes when the underlying publication graph hits 90%+ taxonomic classification confidence. Incomplete pipelines display transparent pending notices rather than simulated rankings. "
              }
            </p>
          </div>
          <div className="pt-space-sm flex justify-end">
            <button
              className="px-5 py-2 rounded-lg bg-primary text-on-primary font-title-md text-title-md hover:bg-primary-container transition-colors shadow-sm"
              type="button"
              onClick={() => page.closeDialog()}
            >
              {" Understood "}
            </button>
          </div>
        </div>
      </div>
    </SourceDialog>
  );
}
