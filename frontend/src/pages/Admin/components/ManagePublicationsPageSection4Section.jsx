import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function Section4Section() {
  const page = usePage();
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-space-lg mb-space-xl">
      <div className="lg:col-span-2 bg-surface-container-lowest p-space-lg rounded-xl shadow-sm">
        <div className="flex items-center justify-between mb-space-md">
          <div className="flex items-center gap-space-sm">
            <div className="w-8 h-8 rounded-lg bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center">
              <Icon
                name="schema"
                className="material-symbols-outlined text-[18px]"
              />
            </div>
            <div>
              <h4 className="font-title-md text-title-md text-primary">
                {"Metadata Schema & Mutation Blueprint"}
              </h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {
                  "Live structural schema utilized when adding or updating individual publication entities"
                }
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
            {"Admin Control Spec"}
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
          <div className="space-y-space-sm bg-surface p-space-md rounded-xl">
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">
                {"Publication Title"}
              </label>
              <input
                readOnly
                type="text"
                className="w-full text-[13px] p-2 rounded bg-surface-container-lowest text-primary outline-none"
                value={
                  page.values["field-8"] ??
                  "Deep Architectural Patterns for Anomaly Detection in Low-Power IoT Edge Compute Devices"
                }
                onChange={(event) =>
                  page.setField("field-8", event.target.value)
                }
                aria-label="Field 8"
                name="field-8"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">
                  {"Year"}
                </label>
                <input
                  readOnly
                  type="text"
                  className="w-full text-[13px] p-2 rounded bg-surface-container-lowest text-on-surface-variant italic outline-none"
                  value={page.values["field-9"] ?? "Unavailable (Null)"}
                  onChange={(event) =>
                    page.setField("field-9", event.target.value)
                  }
                  aria-label="Field 9"
                  name="field-9"
                />
              </div>
              <div>
                <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">
                  {"Citations"}
                </label>
                <input
                  readOnly
                  type="text"
                  className="w-full text-[13px] p-2 rounded bg-surface-container-lowest text-primary outline-none"
                  value={page.values["field-10"] ?? "28 (Verified)"}
                  onChange={(event) =>
                    page.setField("field-10", event.target.value)
                  }
                  aria-label="Field 10"
                  name="field-10"
                />
              </div>
            </div>
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">
                {"Assigned Research Area (Single-Select Taxonomy)"}
              </label>
              <div className="p-2 rounded bg-surface-container-lowest text-primary flex items-center justify-between text-[13px]">
                <span className="text-secondary font-medium">
                  {"None (Pending Taxonomy Assignment)"}
                </span>
                <Icon
                  name="arrow_drop_down"
                  className="material-symbols-outlined text-[16px] text-on-surface-variant"
                />
              </div>
            </div>
          </div>
          <div className="space-y-space-sm bg-surface p-space-md rounded-xl flex flex-col justify-between">
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">
                {"Associated Scholars (Multi-Select)"}
              </label>
              <div className="flex flex-wrap gap-1.5 p-2 rounded bg-surface-container-lowest min-h-[42px] items-center">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[11px] font-medium">
                  {" Takreem Haider "}
                  <Icon
                    name="close"
                    className="material-symbols-outlined text-[12px] cursor-pointer"
                  />
                </span>
                <button
                  className="text-secondary text-[11px] font-medium hover:underline flex items-center gap-0.5"
                  type="button"
                  onClick={() =>
                    page.act("demo", { label: "add Add Co-Author" })
                  }
                >
                  <Icon
                    name="add"
                    className="material-symbols-outlined text-[14px]"
                  />
                  {" Add Co-Author "}
                </button>
              </div>
            </div>
            <div className="p-space-sm rounded-lg bg-surface-container flex items-start gap-2">
              <Icon
                name="info"
                className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5"
              />
              <div className="text-[12px] text-on-surface">
                <strong className="font-medium text-primary">
                  {"Duplicate Detection Active:"}
                </strong>
                {
                  " The ingest engine matches DOI substrings and Title Levenshtein distances >92% to prevent cross-venue duplicate records. "
                }
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col justify-between">
        <div>
          <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-primary mb-space-sm">
            <Icon
              name="security"
              className="material-symbols-outlined text-[22px]"
            />
          </div>
          <h4 className="font-title-md text-title-md text-primary mb-1">
            {"Relational Integrity Guard"}
          </h4>
          <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
            {
              " Foreign key validation is strictly enforced on the relational bridge table "
            }
            <code className="font-mono text-xs bg-surface-container px-1 py-0.5 rounded text-primary">
              {"SCHOLAR_PUBLICATIONS"}
            </code>
            {". "}
          </p>
          <div className="space-y-2 text-[12px] text-on-surface-variant">
            <div className="flex items-center gap-2">
              <Icon
                name="check_circle"
                className="material-symbols-outlined text-[16px] text-secondary"
              />
              <span>
                {"Cascade prevention protects scholar h-index indices"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Icon
                name="check_circle"
                className="material-symbols-outlined text-[16px] text-secondary"
              />
              <span>
                {"Unassigned records isolated from public university rollup"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Icon
                name="check_circle"
                className="material-symbols-outlined text-[16px] text-secondary"
              />
              <span>{"Manual DOI overrides logged in audit journal"}</span>
            </div>
          </div>
        </div>
        <div className="pt-space-md mt-space-md">
          <button
            className="w-full py-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-label-md text-label-md text-center transition-colors"
            type="button"
            onClick={() =>
              page.act("demo", { label: "View Relational Ingest Log" })
            }
          >
            {" View Relational Ingest Log "}
          </button>
        </div>
      </div>
    </div>
  );
}
