import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function The4StepExplainabilityFrameworkSection() {
  const page = usePage();
  return (
    <div
      id="methodology-section"
      className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm pb-space-md mb-space-md">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Icon
              name="psychology"
              className="material-symbols-outlined text-[20px] text-secondary"
            />
            <h3 className="font-headline-sm text-headline-sm text-primary">
              {"The 4-Step Explainability Framework"}
            </h3>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {
              "How Research Companion generates transparent, rigorous scholarly recommendations without opaque heuristics."
            }
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-container-low text-on-surface font-label-sm text-label-sm">
          <Icon
            name="verified_user"
            className="material-symbols-outlined text-[16px] text-secondary"
          />
          <span>{"Deterministic Scoring v2.4"}</span>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md mb-space-lg">
        <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col justify-between">
          <div>
            <div className="w-8 h-8 rounded-lg bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm font-bold mb-3 shadow-xs">
              {" 1 "}
            </div>
            <h4 className="font-title-md text-title-md text-primary mb-1">
              {"Research Area Alignment"}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {
                " Strict domain assignment ensures scholars and works only qualify if their published abstracts and subject terms explicitly intersect with the chosen discipline. "
              }
            </p>
          </div>
          <div className="mt-4 pt-2 font-label-sm text-label-sm text-outline uppercase tracking-wider">
            {"Zero False Affinity"}
          </div>
        </div>
        <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col justify-between">
          <div>
            <div className="w-8 h-8 rounded-lg bg-secondary text-on-secondary flex items-center justify-center font-headline-sm text-headline-sm font-bold mb-3 shadow-xs">
              {" 2 "}
            </div>
            <h4 className="font-title-md text-title-md text-primary mb-1">
              {"Performance Metric Ingestion"}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {
                " Domain citations, area publication counts, and citation velocity across recent years are verified against canonical bibliographic metadata indexes. "
              }
            </p>
          </div>
          <div className="mt-4 pt-2 font-label-sm text-label-sm text-outline uppercase tracking-wider">
            {"Empirical Velocity"}
          </div>
        </div>
        <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col justify-between">
          <div>
            <div className="w-8 h-8 rounded-lg bg-surface-container text-primary flex items-center justify-center font-headline-sm text-headline-sm font-bold mb-3 shadow-xs">
              {" 3 "}
            </div>
            <h4 className="font-title-md text-title-md text-primary mb-1">
              {"Algorithmic Normalization"}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {
                " Seniority bias is mitigated by normalizing citation impact against publication age, ensuring early-career high-velocity work is surfaced alongside landmark authorities. "
              }
            </p>
          </div>
          <div className="mt-4 pt-2 font-label-sm text-label-sm text-outline uppercase tracking-wider">
            {"Anti-Seniority Tilt"}
          </div>
        </div>
        <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col justify-between">
          <div>
            <div className="w-8 h-8 rounded-lg bg-tertiary-container text-tertiary-fixed flex items-center justify-center font-headline-sm text-headline-sm font-bold mb-3 shadow-xs">
              {" 4 "}
            </div>
            <h4 className="font-title-md text-title-md text-primary mb-1">
              {"Explainable Synthesis"}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {
                " Every recommended entity carries an auditable breakdown detailing the exact weighting of volume, domain citations, and topical alignment. "
              }
            </p>
          </div>
          <div className="mt-4 pt-2 font-label-sm text-label-sm text-outline uppercase tracking-wider">
            {"Transparent Weights"}
          </div>
        </div>
      </div>
      <div className="rounded-xl bg-surface-container p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Icon
            name="gavel"
            className="material-symbols-outlined text-[24px] text-primary flex-shrink-0"
          />
          <p className="font-body-sm text-body-sm text-on-surface">
            <strong>{"Scholarly Transparency Guarantee:"}</strong>
            {
              " Research Companion does not use unapproved black-box LLMs or generative chatbots for scholarly rankings. All scores originate from deterministic, reproducible formulaic models. "
            }
          </p>
        </div>
        <button
          type="button"
          className="font-label-md text-label-md text-secondary hover:text-primary whitespace-nowrap font-semibold transition-colors"
          onClick={() =>
            page.act("demo", { label: "Read Scientific Whitepaper →" })
          }
        >
          {" Read Scientific Whitepaper → "}
        </button>
      </div>
    </div>
  );
}
