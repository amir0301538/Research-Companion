import SystemExecutionReadinessAuditSection from "./components/ProcessingPageSystemExecutionReadinessAuditSection";
import Section2Section from "./components/ProcessingPageSection2Section";
import AcademicDataFlowProcessingLifecycleSection from "./components/ProcessingPageAcademicDataFlowProcessingLifecycleSection";
import CalculationScopeSimulationParametersSection from "./components/ProcessingPageCalculationScopeSimulationParametersSection";
import CoreProcessingModulesCalculationPipelinesSection from "./components/ProcessingPageCoreProcessingModulesCalculationPipelinesSection";
import RelationalExecutionMatrixSection from "./components/ProcessingPageRelationalExecutionMatrixSection";
import Icon from "../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../hooks/PageContext";

export default function ProcessingPage() {
  const page = usePage();
  return (
    <main className="relative pt-[72px] min-h-screen bg-surface-container-low">
      <div className="w-full max-w-[1440px] mx-auto p-space-lg lg:p-space-xl">
        <div className="flex flex-col w-full">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md mb-space-lg">
            <div className="flex flex-col">
              <div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm mb-1">
                <span>{"Admin Dashboard"}</span>
                <Icon
                  name="chevron_right"
                  className="material-symbols-outlined text-[14px]"
                />
                <span className="text-secondary font-medium">
                  {"Analytics & Recommendation Management"}
                </span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                {"Analytics and Recommendation Management"}
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1 max-w-3xl">
                {
                  " Monitor research-processing readiness, manage approved academic calculations, and inspect generated analytics, rankings, and recommendations. "
                }
              </p>
            </div>
            <div className="flex items-center gap-space-sm flex-wrap">
              <Link
                to="/analytics"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface font-label-md text-label-md shadow-sm hover:bg-surface-container-high transition-all"
              >
                <Icon
                  name="monitoring"
                  className="material-symbols-outlined text-[18px] text-secondary"
                />
                {" View Public Analytics "}
              </Link>
              <Link
                to="/recommendations"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary-container text-on-primary font-label-md text-label-md shadow-sm hover:opacity-95 transition-all"
              >
                <Icon
                  name="recommend"
                  className="material-symbols-outlined text-[18px]"
                />
                {" View Recommendations "}
              </Link>
            </div>
          </div>
          <SystemExecutionReadinessAuditSection />
          <Section2Section />
          <AcademicDataFlowProcessingLifecycleSection />
          <div className="flex items-center gap-2 border-b-0 overflow-x-auto pb-space-sm mb-space-lg">
            <button
              className="px-4 py-2 rounded-lg bg-primary-container text-on-primary font-label-md text-label-md shadow-sm whitespace-nowrap"
              type="button"
              onClick={() =>
                page.act("demo", { label: "Overview & Modules (8)" })
              }
            >
              {" Overview & Modules (8) "}
            </button>
            <button
              className="px-4 py-2 rounded-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors font-label-md text-label-md whitespace-nowrap"
              type="button"
              onClick={() => page.go("/analytics")}
            >
              {" Research Analytics Engine "}
            </button>
            <button
              className="px-4 py-2 rounded-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors font-label-md text-label-md whitespace-nowrap"
              type="button"
              onClick={() =>
                page.act("demo", { label: "Influence Ranking Models" })
              }
            >
              {" Influence Ranking Models "}
            </button>
            <button
              className="px-4 py-2 rounded-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors font-label-md text-label-md whitespace-nowrap"
              type="button"
              onClick={() =>
                page.act("demo", { label: "Recommendation Pipelines" })
              }
            >
              {" Recommendation Pipelines "}
            </button>
            <button
              className="px-4 py-2 rounded-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors font-label-md text-label-md whitespace-nowrap"
              type="button"
              onClick={() =>
                page.act("demo", { label: "Generated Result Store" })
              }
            >
              {" Generated Result Store "}
            </button>
          </div>
          <CalculationScopeSimulationParametersSection />
          <CoreProcessingModulesCalculationPipelinesSection />
          <RelationalExecutionMatrixSection />
          <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm mb-space-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm mb-space-lg">
              <div>
                <h3 className="font-title-md text-title-md text-primary">
                  {"Generated Result Store"}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {
                    "Direct inspect interface for synthesized database aggregates"
                  }
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  {"Inspect Store:"}
                </span>
                <select
                  className="h-9 px-3 rounded-lg bg-surface text-on-surface font-body-sm text-body-sm focus:outline-none"
                  value={
                    page.values["field-5"] ?? "HEIS_RANKING (Institutions)"
                  }
                  onChange={(event) =>
                    page.setField("field-5", event.target.value)
                  }
                  aria-label="Field 5"
                  name="field-5"
                >
                  <option value="HEIS_RANKING (Institutions)">
                    {"HEIS_RANKING (Institutions)"}
                  </option>
                  <option value="RESEARCH_TREND (Domain Velocity)">
                    {"RESEARCH_TREND (Domain Velocity)"}
                  </option>
                  <option value="AREA_PUBLICATION_COUNT (Totals)">
                    {"AREA_PUBLICATION_COUNT (Totals)"}
                  </option>
                  <option value="RECOMMENDED_SCHOLARS (Matches)">
                    {"RECOMMENDED_SCHOLARS (Matches)"}
                  </option>
                  <option value="RECOMMENDED_PUBLICATIONS (Papers)">
                    {"RECOMMENDED_PUBLICATIONS (Papers)"}
                  </option>
                </select>
              </div>
            </div>
            <div className="rounded-xl bg-surface-container-low p-space-xl flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center text-secondary mb-space-sm shadow-sm">
                <Icon
                  name="database"
                  className="material-symbols-outlined text-[32px]"
                />
              </div>
              <h4 className="font-headline-sm text-headline-sm text-primary mb-1">
                {"No Calculated Research Results Available Yet"}
              </h4>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mb-space-lg">
                {" Research intelligence tables ("}
                <code>{"HEIS_RANKING"}</code>
                {", "}
                <code>{"RESEARCH_TREND"}</code>
                {", "}
                <code>{"AREA_PUBLICATION_COUNT"}</code>
                {
                  ", etc.) will populate automatically upon execution of approved calculation pipelines. "
                }
              </p>
              <div className="flex items-center gap-space-sm">
                <Link
                  to="/admin/assignments"
                  className="px-4 py-2 rounded-lg bg-primary text-on-primary font-label-md text-label-md shadow-sm hover:opacity-95 transition-opacity inline-flex items-center gap-2"
                >
                  <Icon
                    name="hub"
                    className="material-symbols-outlined text-[18px]"
                  />
                  {" Resolve Area Assignments First "}
                </Link>
                <button
                  className="px-4 py-2 rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container-high font-label-md text-label-md transition-colors shadow-sm inline-flex items-center gap-2"
                  type="button"
                  onClick={() =>
                    page.act("demo", { label: "refresh Check Pipeline Sync" })
                  }
                >
                  <Icon
                    name="refresh"
                    className="material-symbols-outlined text-[18px]"
                  />
                  {" Check Pipeline Sync "}
                </button>
              </div>
            </div>
          </div>
          <div className="mb-space-lg">
            <div className="flex items-center gap-2 mb-space-md">
              <Icon
                name="gavel"
                className="material-symbols-outlined text-[20px] text-[#0D9488]"
              />
              <h3 className="font-title-md text-title-md text-primary">
                {"Academic Integrity & Computational Governance"}
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
              <div className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col">
                <div className="flex items-center gap-2 mb-space-xs text-[#0D9488]">
                  <Icon
                    name="psychology_alt"
                    className="material-symbols-outlined text-[20px]"
                  />
                  <span className="font-label-md text-label-md font-semibold">
                    {"Explainability & Determinism"}
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">
                  {
                    " Zero opaque black-box LLM hallucinations. All rank and recommendation scores are computed using reproducible linear algebraic models and validated citation vectors. "
                  }
                </p>
              </div>
              <div className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col">
                <div className="flex items-center gap-2 mb-space-xs text-[#0D9488]">
                  <Icon
                    name="join_inner"
                    className="material-symbols-outlined text-[20px]"
                  />
                  <span className="font-label-md text-label-md font-semibold">
                    {"Deduplicated Citation Metrics"}
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">
                  {
                    " Author citation velocity is normalized by institutional affiliation and verified unique publication DOIs to eliminate citation stacking or self-referential skew. "
                  }
                </p>
              </div>
              <div className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col">
                <div className="flex items-center gap-2 mb-space-xs text-[#0D9488]">
                  <Icon
                    name="category"
                    className="material-symbols-outlined text-[20px]"
                  />
                  <span className="font-label-md text-label-md font-semibold">
                    {"Research Area Primacy"}
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">
                  {
                    " Metrics are evaluated strictly within disciplinary baselines. Cross-domain comparisons are disallowed to avoid biasing high-velocity fields against specialized theoretical niches. "
                  }
                </p>
              </div>
              <div className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col">
                <div className="flex items-center gap-2 mb-space-xs text-[#0D9488]">
                  <Icon
                    name="visibility"
                    className="material-symbols-outlined text-[20px]"
                  />
                  <span className="font-label-md text-label-md font-semibold">
                    {"Ingestion Scope Transparency"}
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">
                  {
                    " Public outputs clearly label the exact bibliographic corpus bounds, collection date, and unresolved sample limitations directly to research scholars. "
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
