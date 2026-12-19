import { usePage } from "../../../hooks/PageContext";

export default function CoreProcessingModulesCalculationPipelinesSection() {
  const page = usePage();
  return (
    <div className="mb-space-xl">
      <div className="flex items-center justify-between mb-space-md">
        <h3 className="font-title-md text-title-md text-primary">
          {"Core Processing Modules & Calculation Pipelines"}
        </h3>
        <span className="font-label-sm text-label-sm text-on-surface-variant">
          {"8 Canonical Relational Procedures"}
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
        <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="flex items-start justify-between gap-2 mb-space-xs">
              <span className="font-label-sm text-[10px] font-mono text-on-surface-variant">
                {"MOD-01"}
              </span>
              <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-sm text-[10px]">
                {"Awaiting Classification"}
              </span>
            </div>
            <h4 className="font-title-md text-title-md text-primary leading-snug">
              {"Area Publication Counts"}
            </h4>
            <span className="font-label-sm text-[11px] font-mono text-secondary mt-0.5 block">
              {"AREA_PUBLICATION_COUNT"}
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
              {
                " Aggregates verified publication volume partitioned by research discipline and primary classification schema. "
              }
            </p>
          </div>
          <div className="mt-space-md pt-space-xs flex items-center justify-between">
            <span className="font-label-sm text-[10px] text-on-surface-variant">
              {"Dep: STAGE 3"}
            </span>
            <button
              className="px-2.5 py-1 rounded bg-surface-container-high text-primary hover:bg-surface-container font-label-sm text-label-sm transition-colors"
              type="button"
              onClick={() => page.act("explain", { label: "Configure & Spec" })}
            >
              {" Configure & Spec "}
            </button>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="flex items-start justify-between gap-2 mb-space-xs">
              <span className="font-label-sm text-[10px] font-mono text-on-surface-variant">
                {"MOD-02"}
              </span>
              <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-sm text-[10px]">
                {"Awaiting Classification"}
              </span>
            </div>
            <h4 className="font-title-md text-title-md text-primary leading-snug">
              {"Research Trends"}
            </h4>
            <span className="font-label-sm text-[11px] font-mono text-secondary mt-0.5 block">
              {"RESEARCH_TREND"}
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
              {
                " Measures YoY volume shifts, acceleration velocity, and thematic divergence across cataloged domains. "
              }
            </p>
          </div>
          <div className="mt-space-md pt-space-xs flex items-center justify-between">
            <span className="font-label-sm text-[10px] text-on-surface-variant">
              {"Dep: AREA_PUB"}
            </span>
            <button
              className="px-2.5 py-1 rounded bg-surface-container-high text-primary hover:bg-surface-container font-label-sm text-label-sm transition-colors"
              type="button"
              onClick={() => page.act("explain", { label: "View Methodology" })}
            >
              {" View Methodology "}
            </button>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="flex items-start justify-between gap-2 mb-space-xs">
              <span className="font-label-sm text-[10px] font-mono text-on-surface-variant">
                {"MOD-03"}
              </span>
              <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-sm text-[10px]">
                {"Awaiting Classification"}
              </span>
            </div>
            <h4 className="font-title-md text-title-md text-primary leading-snug">
              {"Scholar Research Focus"}
            </h4>
            <span className="font-label-sm text-[11px] font-mono text-secondary mt-0.5 block">
              {"NOT CONFIGURED"}
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
              {
                " Intended research-focus workflow pending an approved methodology and verified classified publication data. "
              }
            </p>
          </div>
          <div className="mt-space-md pt-space-xs flex items-center justify-between">
            <span className="font-label-sm text-[10px] text-on-surface-variant">
              {"Dep: STAGE 3"}
            </span>
            <button
              className="px-2.5 py-1 rounded bg-surface-container-high text-primary hover:bg-surface-container font-label-sm text-label-sm transition-colors"
              type="button"
              onClick={() => page.act("explain", { label: "View Focus Spec" })}
            >
              {" View Focus Spec "}
            </button>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="flex items-start justify-between gap-2 mb-space-xs">
              <span className="font-label-sm text-[10px] font-mono text-on-surface-variant">
                {"MOD-04"}
              </span>
              <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-sm text-[10px]">
                {"Pending Methodology"}
              </span>
            </div>
            <h4 className="font-title-md text-title-md text-primary leading-snug">
              {"Influential Scholars"}
            </h4>
            <span className="font-label-sm text-[11px] font-mono text-secondary mt-0.5 block">
              {"SCHOLAR_RESEARCH_AREAS"}
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
              {
                " Multi-factor citation authority and citation velocity model attributing impact strictly per discipline. "
              }
            </p>
          </div>
          <div className="mt-space-md pt-space-xs flex items-center justify-between">
            <span className="font-label-sm text-[10px] text-on-surface-variant">
              {"Dep: MOD-01, 03"}
            </span>
            <button
              className="px-2.5 py-1 rounded bg-surface-container-high text-primary hover:bg-surface-container font-label-sm text-label-sm transition-colors"
              type="button"
              onClick={() => page.act("explain", { label: "Review Algorithm" })}
            >
              {" Review Algorithm "}
            </button>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="flex items-start justify-between gap-2 mb-space-xs">
              <span className="font-label-sm text-[10px] font-mono text-on-surface-variant">
                {"MOD-05"}
              </span>
              <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-sm text-[10px]">
                {"Pending Methodology"}
              </span>
            </div>
            <h4 className="font-title-md text-title-md text-primary leading-snug">
              {"Influential Universities"}
            </h4>
            <span className="font-label-sm text-[11px] font-mono text-secondary mt-0.5 block">
              {"HEIS_RANKING"}
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
              {
                " Disciplinary institutional impact index measuring faculty concentration, output quality, and institutional velocity. "
              }
            </p>
          </div>
          <div className="mt-space-md pt-space-xs flex items-center justify-between">
            <span className="font-label-sm text-[10px] text-on-surface-variant">
              {"Dep: MOD-04"}
            </span>
            <button
              className="px-2.5 py-1 rounded bg-surface-container-high text-primary hover:bg-surface-container font-label-sm text-label-sm transition-colors"
              type="button"
              onClick={() => page.act("demo", { label: "Review HEI Model" })}
            >
              {" Review HEI Model "}
            </button>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="flex items-start justify-between gap-2 mb-space-xs">
              <span className="font-label-sm text-[10px] font-mono text-on-surface-variant">
                {"MOD-06"}
              </span>
              <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-sm text-[10px]">
                {"Not Configured"}
              </span>
            </div>
            <h4 className="font-title-md text-title-md text-primary leading-snug">
              {"Recommended Scholars"}
            </h4>
            <span className="font-label-sm text-[11px] font-mono text-secondary mt-0.5 block">
              {"RECOMMENDED_SCHOLARS"}
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
              {
                " Personalized research-area scholar matching for early-stage investigators seeking mentorship or co-authorship. "
              }
            </p>
          </div>
          <div className="mt-space-md pt-space-xs flex items-center justify-between">
            <span className="font-label-sm text-[10px] text-on-surface-variant">
              {"Dep: MOD-04"}
            </span>
            <button
              className="px-2.5 py-1 rounded bg-surface-container-high text-primary hover:bg-surface-container font-label-sm text-label-sm transition-colors"
              type="button"
              onClick={() => page.act("demo", { label: "Configure Pipeline" })}
            >
              {" Configure Pipeline "}
            </button>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="flex items-start justify-between gap-2 mb-space-xs">
              <span className="font-label-sm text-[10px] font-mono text-on-surface-variant">
                {"MOD-07"}
              </span>
              <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-sm text-[10px]">
                {"Not Configured"}
              </span>
            </div>
            <h4 className="font-title-md text-title-md text-primary leading-snug">
              {"Recommended Publications"}
            </h4>
            <span className="font-label-sm text-[11px] font-mono text-secondary mt-0.5 block">
              {"RECOMMENDED_PUBLICATIONS"}
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
              {
                " Foundational vs. landmark paper scoring delivering calibrated essential reading lists by research specialization. "
              }
            </p>
          </div>
          <div className="mt-space-md pt-space-xs flex items-center justify-between">
            <span className="font-label-sm text-[10px] text-on-surface-variant">
              {"Dep: MOD-01, 02"}
            </span>
            <button
              className="px-2.5 py-1 rounded bg-surface-container-high text-primary hover:bg-surface-container font-label-sm text-label-sm transition-colors"
              type="button"
              onClick={() => page.act("demo", { label: "Configure Pipeline" })}
            >
              {" Configure Pipeline "}
            </button>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="flex items-start justify-between gap-2 mb-space-xs">
              <span className="font-label-sm text-[10px] font-mono text-on-surface-variant">
                {"MOD-08"}
              </span>
              <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-sm text-[10px]">
                {"Not Configured"}
              </span>
            </div>
            <h4 className="font-title-md text-title-md text-primary leading-snug">
              {"Recommended Universities"}
            </h4>
            <span className="font-label-sm text-[11px] font-mono text-secondary mt-0.5 block">
              {"RECOMMENDED_HEIS"}
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
              {
                " Institutional laboratory and graduate program advisory matching based on granular disciplinary concentration. "
              }
            </p>
          </div>
          <div className="mt-space-md pt-space-xs flex items-center justify-between">
            <span className="font-label-sm text-[10px] text-on-surface-variant">
              {"Dep: MOD-05"}
            </span>
            <button
              className="px-2.5 py-1 rounded bg-surface-container-high text-primary hover:bg-surface-container font-label-sm text-label-sm transition-colors"
              type="button"
              onClick={() => page.act("demo", { label: "Configure Pipeline" })}
            >
              {" Configure Pipeline "}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
