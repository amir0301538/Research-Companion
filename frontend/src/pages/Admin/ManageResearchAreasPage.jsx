import Section1Section from "./components/ManageResearchAreasPageSection1Section";
import Section2Section from "./components/ManageResearchAreasPageSection2Section";
import Section3Section from "./components/ManageResearchAreasPageSection3Section";
import AnomalyResolutionNodeRa0315ScopeInspectionSection from "./components/ManageResearchAreasPageAnomalyResolutionNodeRa0315ScopeInspectionSection";
import Icon from "../../components/common/Icon";
import { usePage } from "../../hooks/PageContext";

export default function ManageResearchAreasPage() {
  const page = usePage();
  return (
    <main className="relative pt-16 bg-surface min-h-screen px-space-lg pb-space-xl">
      <div className="flex flex-col w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-lg mb-space-xl">
          <div className="space-y-space-xs">
            <div className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
              <span>{"Admin Dashboard"}</span>
              <Icon
                name="chevron_right"
                className="material-symbols-outlined text-[14px]"
              />
              <span className="text-secondary font-semibold">
                {"Manage Research Areas"}
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
              {"Manage Research Areas"}
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl">
              {
                " Maintain academic research fields, review taxonomy node designations, and manage the empirical foundation of cross-disciplinary analytics and scholar recommendation graphs. "
              }
            </p>
          </div>
          <div className="flex items-center gap-space-sm shrink-0">
            <button
              className="inline-flex items-center gap-space-xs px-space-md py-2.5 rounded-lg bg-surface-container-lowest text-on-surface font-title-md text-title-md shadow-sm hover:bg-surface-container transition-all"
              type="button"
              onClick={() =>
                page.act("demo", {
                  label: "rate_review Review Publication Assignments",
                })
              }
            >
              <Icon
                name="rate_review"
                className="material-symbols-outlined text-[18px] text-secondary"
              />
              <span>{"Review Publication Assignments"}</span>
            </button>
            <button
              className="inline-flex items-center gap-space-xs px-space-md py-2.5 rounded-lg bg-secondary text-on-secondary font-title-md text-title-md shadow-sm hover:bg-secondary/90 transition-all"
              type="button"
              onClick={() => page.act("create", { type: "researchAreas" })}
            >
              <Icon
                name="add_box"
                className="material-symbols-outlined text-[18px]"
              />
              <span>{"+ Add Research Area"}</span>
            </button>
          </div>
        </div>
        <Section1Section />
        <div className="bg-amber-50/90 rounded-xl p-space-lg mb-space-xl shadow-sm relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-space-lg">
          <div className="flex items-start gap-space-md max-w-4xl">
            <div className="w-10 h-10 rounded-lg bg-amber-200/60 flex items-center justify-center shrink-0 mt-0.5 text-amber-900">
              <Icon
                name="flag"
                className="material-symbols-outlined text-[24px]"
              />
            </div>
            <div>
              <div className="flex items-center gap-space-xs mb-1">
                <span className="font-title-md text-title-md text-amber-950 font-bold">
                  {
                    "Research Area Naming Requires Review — 1 Identified Anomaly"
                  }
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-amber-200/80 text-amber-900">
                  {"High Integrity Notice"}
                </span>
              </div>
              <p className="font-body-md text-body-md text-amber-900/90 leading-relaxed mb-1.5">
                {
                  " One research-area record contains multiple academic topics combined in a single string ("
                }
                <span className="font-semibold text-amber-950">
                  {"“Signal Processing & Embedded Systems”"}
                </span>
                {
                  "). Review the available source information and existing relationships before modifying or normalizing the taxonomy node. "
                }
              </p>
              <p className="font-body-sm text-body-sm text-amber-800/80 flex items-center gap-1">
                <Icon
                  name="lock"
                  className="material-symbols-outlined text-[14px]"
                />
                <span>
                  {
                    "Automatic splitting or merging is disabled to preserve foreign-key integrity across "
                  }
                  <code className="font-mono text-[11px] bg-amber-100/80 px-1 py-0.5 rounded text-amber-950">
                    {"SCHOLAR_RESEARCH_AREAS"}
                  </code>
                  {" and recommendation histories."}
                </span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-space-sm shrink-0 w-full md:w-auto">
            <button
              className="w-full md:w-auto px-space-md py-2.5 rounded-lg bg-amber-900 text-amber-50 font-title-md text-title-md hover:bg-amber-950 shadow-sm transition-colors text-center whitespace-nowrap"
              type="button"
              onClick={() => page.act("demo", { label: "Review Naming Issue" })}
            >
              {" Review Naming Issue "}
            </button>
          </div>
        </div>
        <Section2Section />
        <Section3Section />
        <AnomalyResolutionNodeRa0315ScopeInspectionSection />
      </div>
    </main>
  );
}
