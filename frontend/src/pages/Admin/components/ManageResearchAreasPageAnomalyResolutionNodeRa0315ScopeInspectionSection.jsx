import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function AnomalyResolutionNodeRa0315ScopeInspectionSection() {
  const page = usePage();
  return (
    <div
      id="blueprint-preview"
      className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg bg-surface-container-lowest rounded-xl p-space-xl shadow-sm mb-space-xl relative overflow-hidden"
    >
      <div className="lg:col-span-12 flex flex-col md:flex-row items-start md:items-center justify-between pb-space-md border-b-0">
        <div className="space-y-1">
          <div className="flex items-center gap-space-xs text-amber-800 font-label-sm text-label-sm uppercase tracking-wider font-semibold">
            <Icon
              name="architecture"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{"Taxonomy Normalization Workspace"}</span>
          </div>
          <h2 className="font-headline-md text-headline-md text-primary tracking-tight">
            {" Anomaly Resolution: Node RA-0315 Scope Inspection "}
          </h2>
        </div>
        <div className="mt-space-sm md:mt-0 flex items-center gap-2">
          <span className="font-mono text-body-sm text-on-surface-variant bg-surface-container px-2 py-1 rounded">
            {"ENTITY_ID: RA-0315"}
          </span>
          <span className="px-2 py-1 rounded bg-amber-100 text-amber-900 font-label-sm text-label-sm font-semibold">
            {"Concatenation Flagged"}
          </span>
        </div>
      </div>
      <div className="lg:col-span-7 space-y-space-md">
        <div className="bg-surface-container-low rounded-xl p-space-lg">
          <div className="font-title-md text-title-md text-primary font-semibold mb-space-sm flex items-center justify-between">
            <span>{"Identified Issue: Concatenated Academic Concepts"}</span>
            <span className="font-mono text-body-sm text-amber-800 bg-amber-100 px-2 py-0.5 rounded font-bold">
              {"2 Subjects in 1 Node"}
            </span>
          </div>
          <p className="font-body-md text-body-md text-on-surface mb-space-md leading-relaxed">
            {" The node string "}
            <span className="font-semibold text-primary">
              {"“Signal Processing & Embedded Systems”"}
            </span>
            {
              " amalgamates two autonomous disciplines. In standard higher education taxonomy, these function as distinct branches under Electrical & Computer Engineering with non-identical citation velocity and venue clusters. "
            }
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm mb-space-md">
            <div className="p-space-md rounded-lg bg-surface-container-lowest">
              <div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-1">
                {"Target Autonomous Sub-Node A"}
              </div>
              <div className="font-title-md text-title-md text-primary font-semibold">
                {"Signal Processing"}
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                {
                  "Filtering, wavelet transforms, audio/speech processing, biosignals."
                }
              </p>
            </div>
            <div className="p-space-md rounded-lg bg-surface-container-lowest">
              <div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-1">
                {"Target Autonomous Sub-Node B"}
              </div>
              <div className="font-title-md text-title-md text-primary font-semibold">
                {"Embedded Systems"}
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                {
                  "Microcontrollers, RTOS, firmware validation, edge sensing nodes."
                }
              </p>
            </div>
          </div>
          <div className="space-y-space-xs font-body-sm text-body-sm text-on-surface-variant">
            <div className="flex items-center gap-2">
              <Icon
                name="person_search"
                className="material-symbols-outlined text-[16px] text-secondary"
              />
              <span>
                <strong>{"Affected Scholar:"}</strong>
                {
                  " Dr Mansoor Ahmed Khan (Department of Electrical Engineering)"
                }
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Icon
                name="bookmark_border"
                className="material-symbols-outlined text-[16px] text-secondary"
              />
              <span>
                <strong>{"Saved by Researchers:"}</strong>
                {" 1 Graduate Student profile watchlist"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Icon
                name="assignment_late"
                className="material-symbols-outlined text-[16px] text-secondary"
              />
              <span>
                <strong>{"Classified Publications:"}</strong>
                {" 0 associated articles (Low migration friction)"}
              </span>
            </div>
          </div>
        </div>
        <div className="p-space-md rounded-xl bg-surface-container-low flex items-start gap-space-md">
          <Icon
            name="policy"
            className="material-symbols-outlined text-secondary text-[22px] shrink-0 mt-0.5"
          />
          <div className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
            <strong className="text-on-surface font-title-md block text-label-md mb-0.5">
              {"Disciplinary Governance Guideline:"}
            </strong>
            {
              " Simple label corrections (e.g. typographical fixes) take effect immediately across all linked researcher profiles. Transforming this into two separate nodes requires triggering the multi-node migration utility to re-bind scholar affinity metrics without data loss. "
            }
          </div>
        </div>
      </div>
      <div className="lg:col-span-5 bg-surface-container-low rounded-xl p-space-lg flex flex-col justify-between">
        <div className="space-y-space-md">
          <div className="flex items-center justify-between">
            <span className="font-title-md text-title-md text-primary font-semibold">
              {"Recommended Correction"}
            </span>
            <Icon
              name="verified_user"
              className="material-symbols-outlined text-on-surface-variant text-[18px]"
            />
          </div>
          <div>
            <label className="block font-label-md text-label-md text-on-surface font-semibold mb-1">
              {" Standardized Primary Label "}
            </label>
            <input
              type="text"
              className="w-full h-10 px-space-md rounded-lg bg-surface-container-lowest text-on-surface font-body-md text-body-md outline-none focus:ring-2 focus:ring-secondary/20"
              value={
                page.values["field-2"] ?? "Signal Processing & Embedded Systems"
              }
              onChange={(event) => page.setField("field-2", event.target.value)}
              aria-label="Field 2"
              name="field-2"
            />
            <span className="font-body-sm text-body-sm text-on-surface-variant mt-1 block">
              {" Suggested standard: "}
              <code className="text-secondary font-semibold font-mono">
                {"Signal Processing"}
              </code>
              {" or "}
              <code className="text-secondary font-semibold font-mono">
                {"Embedded Systems Architecture"}
              </code>
            </span>
          </div>
          <div>
            <label className="block font-label-md text-label-md text-on-surface font-semibold mb-1">
              {" Taxonomy Action Choice "}
            </label>
            <div className="space-y-space-xs">
              <label className="flex items-start gap-2.5 p-2 rounded-lg bg-surface-container-lowest cursor-pointer hover:bg-surface-container/50 transition-colors">
                <input
                  name="tax_action"
                  type="radio"
                  className="mt-1 text-secondary focus:ring-0"
                  checked={Boolean(page.values["field-3"])}
                  onChange={(event) =>
                    page.setField("field-3", event.target.checked)
                  }
                  aria-label="Field 3"
                  name="field-3"
                />
                <div className="font-body-sm text-body-sm">
                  <span className="font-semibold text-primary block">
                    {"Approve Combined Designation as Specialization"}
                  </span>
                  <span className="text-on-surface-variant">
                    {
                      "Keep RA-0315 intact as a specialized hybrid interdisciplinary domain."
                    }
                  </span>
                </div>
              </label>
              <label className="flex items-start gap-2.5 p-2 rounded-lg bg-surface-container-lowest cursor-pointer hover:bg-surface-container/50 transition-colors">
                <input
                  name="tax_action"
                  type="radio"
                  className="mt-1 text-secondary focus:ring-0"
                  checked={Boolean(page.values["field-4"])}
                  onChange={(event) =>
                    page.setField("field-4", event.target.checked)
                  }
                  aria-label="Field 4"
                  name="field-4"
                />
                <div className="font-body-sm text-body-sm">
                  <span className="font-semibold text-primary block">
                    {"Fork into Two Autonomous Taxonomy Nodes"}
                  </span>
                  <span className="text-on-surface-variant">
                    {
                      "Generates RA-0315-A and RA-0315-B with scholar re-mapping prompt."
                    }
                  </span>
                </div>
              </label>
            </div>
          </div>
        </div>
        <div className="pt-space-md space-y-space-xs">
          <div className="p-space-sm bg-surface-container-lowest rounded-lg mb-space-sm flex items-center gap-2 text-on-surface-variant font-label-sm text-label-sm">
            <Icon
              name="lock_clock"
              className="material-symbols-outlined text-[16px] text-amber-700"
            />
            <span>{"Foreign-key cascade safeguard active"}</span>
          </div>
          <button
            className="w-full py-2.5 px-space-md rounded-lg bg-primary text-on-primary font-title-md text-title-md hover:bg-primary/90 shadow-sm transition-all flex items-center justify-center gap-space-xs"
            type="button"
            onClick={() => page.act("search")}
          >
            <Icon
              name="published_with_changes"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{"Apply Taxonomy Correction"}</span>
          </button>
          <button
            className="w-full py-2 px-space-md rounded-lg text-on-surface-variant hover:bg-surface-container font-label-md text-label-md transition-colors text-center"
            type="button"
            onClick={() => page.closeDialog()}
          >
            {" Dismiss for Current Ingestion Cycle "}
          </button>
        </div>
      </div>
    </div>
  );
}
