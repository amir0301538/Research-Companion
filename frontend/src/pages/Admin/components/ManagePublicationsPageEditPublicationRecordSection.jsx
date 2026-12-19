import Icon from "../../../components/common/Icon";
import SourceDialog from "../../../components/ui/SourceDialog";
import { usePage } from "../../../hooks/PageContext";

export default function EditPublicationRecordSection() {
  const page = usePage();
  return (
    <SourceDialog id="edit-drawer-modal" title="Edit Publication Record">
      <div
        id="edit-drawer-modal"
        className="flex justify-end bg-primary/40 backdrop-blur-sm transition-opacity"
      >
        <div className="w-full max-w-xl h-full bg-surface-container-lowest shadow-2xl flex flex-col justify-between overflow-y-auto">
          <div className="p-space-lg bg-surface-container-low flex items-center justify-between">
            <div>
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider font-semibold">
                {"Entity Mutation"}
              </span>
              <h3 className="font-headline-sm text-headline-sm text-primary">
                {"Edit Publication Record"}
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                {"DB Key: "}
                <span className="font-mono">{"PUB-0315"}</span>
                {" (ACM Embedded Sys)"}
              </p>
            </div>
            <button
              aria-label="Close"
              className="w-9 h-9 rounded-lg hover:bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors"
              type="button"
              onClick={() => page.closeDialog()}
            >
              <Icon
                name="close"
                className="material-symbols-outlined text-[20px]"
              />
            </button>
          </div>
          <div className="p-space-lg space-y-space-md flex-1">
            <div className="space-y-1">
              <label className="block font-label-md text-label-md text-primary font-medium">
                {"Publication Title *"}
              </label>
              <textarea
                rows="3"
                className="w-full p-space-sm rounded-xl bg-surface text-on-surface font-body-md text-body-md outline-none focus:bg-surface-container-lowest transition-all"
                value={page.values["field-11"] ?? ""}
                onChange={(event) =>
                  page.setField("field-11", event.target.value)
                }
                aria-label="Field 11"
                name="field-11"
              >
                {
                  "Deep Architectural Patterns for Anomaly Detection in Low-Power IoT Edge Compute Devices"
                }
              </textarea>
            </div>
            <div className="space-y-1">
              <label className="block font-label-md text-label-md text-primary font-medium">
                {"Publication Venue (Journal / Conference)"}
              </label>
              <input
                type="text"
                className="w-full h-10 px-space-sm rounded-lg bg-surface text-on-surface font-body-md text-body-md outline-none focus:bg-surface-container-lowest"
                value={
                  page.values["field-12"] ?? "ACM Int. Conf. on Embedded Sys."
                }
                onChange={(event) =>
                  page.setField("field-12", event.target.value)
                }
                aria-label="Field 12"
                name="field-12"
              />
            </div>
            <div className="grid grid-cols-2 gap-space-md">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="block font-label-md text-label-md text-primary font-medium">
                    {"Year"}
                  </label>
                  <label className="text-[11px] text-on-surface-variant flex items-center gap-1 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-3.5 h-3.5 rounded text-secondary"
                      checked={Boolean(page.values["field-13"])}
                      onChange={(event) =>
                        page.setField("field-13", event.target.checked)
                      }
                      aria-label="Field 13"
                      name="field-13"
                    />
                    <span>{"Unavailable"}</span>
                  </label>
                </div>
                <input
                  placeholder="YYYY (e.g. 2024)"
                  type="number"
                  className="w-full h-10 px-space-sm rounded-lg bg-surface text-on-surface font-body-md text-body-md outline-none"
                  value={page.values["field-14"] ?? ""}
                  onChange={(event) =>
                    page.setField("field-14", event.target.value)
                  }
                  aria-label="YYYY (e.g. 2024)"
                  name="field-14"
                />
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="block font-label-md text-label-md text-primary font-medium">
                    {"Citation Count"}
                  </label>
                  <label className="text-[11px] text-on-surface-variant flex items-center gap-1 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-3.5 h-3.5 rounded text-secondary"
                      checked={Boolean(page.values["field-15"])}
                      onChange={(event) =>
                        page.setField("field-15", event.target.checked)
                      }
                      aria-label="Field 15"
                      name="field-15"
                    />
                    <span>{"Unavailable"}</span>
                  </label>
                </div>
                <input
                  type="number"
                  className="w-full h-10 px-space-sm rounded-lg bg-surface text-on-surface font-body-md text-body-md outline-none"
                  value={page.values["field-16"] ?? "28"}
                  onChange={(event) =>
                    page.setField("field-16", event.target.value)
                  }
                  aria-label="Field 16"
                  name="field-16"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="block font-label-md text-label-md text-primary font-medium">
                {"Assigned Research Area (Single-select)"}
              </label>
              <select
                className="w-full h-10 px-space-sm rounded-lg bg-surface text-on-surface font-body-md text-body-md outline-none"
                value={page.values["field-17"] ?? "Not Assigned (Unclassified)"}
                onChange={(event) =>
                  page.setField("field-17", event.target.value)
                }
                aria-label="Field 17"
                name="field-17"
              >
                <option value="-- Select Discipline / Research Area --">
                  {"-- Select Discipline / Research Area --"}
                </option>
                <option value="Not Assigned (Unclassified)">
                  {"Not Assigned (Unclassified)"}
                </option>
                <option value="Edge Computing & Distributed Systems">
                  {"Edge Computing & Distributed Systems"}
                </option>
                <option value="Robotics & Autonomous Agents">
                  {"Robotics & Autonomous Agents"}
                </option>
                <option value="Vehicular Ad-Hoc Networks">
                  {"Vehicular Ad-Hoc Networks"}
                </option>
                <option value="Smart Grid Energy Storage">
                  {"Smart Grid Energy Storage"}
                </option>
              </select>
              <span className="text-[11px] text-on-surface-variant">
                {
                  "Classifying this publication assigns it across institutional analytics reports."
                }
              </span>
            </div>
            <div className="space-y-1">
              <label className="block font-label-md text-label-md text-primary font-medium">
                {"Associated Scholars"}
              </label>
              <div className="p-space-sm rounded-xl bg-surface space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-medium">
                    {" Takreem Haider (NUST) "}
                    <Icon
                      name="cancel"
                      className="material-symbols-outlined text-[14px] cursor-pointer"
                    />
                  </span>
                </div>
                <div className="relative">
                  <input
                    placeholder="Type author name to link additional scholars..."
                    type="text"
                    className="w-full h-9 px-3 rounded-lg bg-surface-container-lowest text-on-surface font-body-sm text-body-sm outline-none"
                    value={page.values["field-18"] ?? ""}
                    onChange={(event) =>
                      page.setField("field-18", event.target.value)
                    }
                    aria-label="Type author name to link additional scholars..."
                    name="field-18"
                  />
                </div>
              </div>
            </div>
            <div className="p-space-sm rounded-xl bg-surface-container flex items-start gap-space-sm">
              <Icon
                name="verified_user"
                className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5"
              />
              <div>
                <div className="font-title-md text-[13px] text-primary">
                  {"Foreign-Key Integrity Enforced"}
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  {
                    " Updates cascade to Scholar Metric aggregates and Institutional Citation Graphs upon committing changes. "
                  }
                </p>
              </div>
            </div>
          </div>
          <div className="p-space-md bg-surface-container-low flex items-center justify-between">
            <button
              className="px-space-md py-2 rounded-lg bg-surface hover:bg-surface-container text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-colors"
              type="button"
              onClick={() => page.closeDialog()}
            >
              {" Cancel "}
            </button>
            <div className="flex items-center gap-space-sm">
              <button
                className="px-space-md py-2 rounded-lg bg-error-container text-error hover:brightness-95 font-label-md text-label-md transition-colors"
                type="button"
                onClick={() =>
                  page.act("demo", { label: "Disassociate Record" })
                }
              >
                {" Disassociate Record "}
              </button>
              <button
                className="px-space-md py-2 rounded-lg bg-secondary text-on-secondary hover:brightness-105 font-label-md text-label-md shadow-sm transition-all"
                type="button"
                onClick={() => page.closeDialog()}
              >
                {" Save Publication "}
              </button>
            </div>
          </div>
        </div>
      </div>
    </SourceDialog>
  );
}
