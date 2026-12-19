import Icon from "../../../components/common/Icon";
import SourceDialog from "../../../components/ui/SourceDialog";
import { usePage } from "../../../hooks/PageContext";

export default function Section5Section() {
  const page = usePage();
  return (
    <SourceDialog id="editDrawer" title="Research Companion">
      <div
        id="editDrawer"
        className="top-0 right-0 h-full w-[460px] bg-surface-container-lowest shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col justify-between overflow-y-auto"
      >
        <div className="p-space-lg bg-surface-container-low flex items-center justify-between">
          <div className="flex items-center gap-space-sm">
            <div className="w-9 h-9 rounded-lg bg-primary text-on-primary flex items-center justify-center">
              <Icon
                name="account_balance"
                className="material-symbols-outlined text-[20px]"
              />
            </div>
            <div>
              <div className="font-title-md text-title-md text-primary">
                {"Add New University"}
              </div>
              <div className="font-body-sm text-body-sm text-on-surface-variant">
                {"Administrative Repository Ingestion"}
              </div>
            </div>
          </div>
          <button
            aria-label="Close"
            className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-surface-container text-on-surface-variant transition-colors"
            type="button"
            onClick={() => page.closeDialog()}
          >
            <Icon
              name="close"
              className="material-symbols-outlined text-[20px]"
            />
          </button>
        </div>
        <div className="p-space-lg space-y-space-lg flex-1">
          <div>
            <label className="block font-label-md text-label-md text-on-surface mb-1">
              {" University Full Name "}
              <span className="text-error">{"*"}</span>
            </label>
            <input
              placeholder="e.g. Quaid-i-Azam University"
              type="text"
              className="w-full h-11 px-3.5 rounded-xl bg-surface-container-low text-on-surface placeholder:text-on-surface-variant font-body-md text-body-md outline-none focus:bg-surface focus:shadow-[0_0_0_2px_rgba(0,81,213,0.3)] transition-all"
              value={page.values["field-7"] ?? ""}
              onChange={(event) => page.setField("field-7", event.target.value)}
              aria-label="e.g. Quaid-i-Azam University"
              name="field-7"
            />
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              {"Official title registered with Higher Education Commission"}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-space-md">
            <div>
              <label className="block font-label-md text-label-md text-on-surface mb-1">
                {"Common Acronym"}
              </label>
              <input
                placeholder="e.g. QAU"
                type="text"
                className="w-full h-11 px-3.5 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md outline-none focus:bg-surface focus:shadow-[0_0_0_2px_rgba(0,81,213,0.3)] transition-all uppercase"
                value={page.values["field-8"] ?? ""}
                onChange={(event) =>
                  page.setField("field-8", event.target.value)
                }
                aria-label="e.g. QAU"
                name="field-8"
              />
            </div>
            <div>
              <label className="block font-label-md text-label-md text-on-surface mb-1">
                {"Auto-Generated Code"}
              </label>
              <input
                readOnly
                type="text"
                className="w-full h-11 px-3.5 rounded-xl bg-surface-container font-mono text-body-md text-primary font-bold outline-none"
                value={page.values["field-9"] ?? "HEI-1049"}
                onChange={(event) =>
                  page.setField("field-9", event.target.value)
                }
                aria-label="Field 9"
                name="field-9"
              />
            </div>
          </div>
          <div>
            <label className="block font-label-md text-label-md text-on-surface mb-1">
              {"Geographic Territory"}
            </label>
            <div className="relative">
              <select
                className="w-full appearance-none h-11 pl-3.5 pr-9 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md outline-none focus:bg-surface focus:shadow-[0_0_0_2px_rgba(0,81,213,0.3)] transition-all"
                value={page.values["field-10"] ?? "PK"}
                onChange={(event) =>
                  page.setField("field-10", event.target.value)
                }
                aria-label="Field 10"
                name="field-10"
              >
                <option value="PK">{"Pakistan"}</option>
                <option value="INTL">{"International Affiliate"}</option>
              </select>
              <Icon
                name="expand_more"
                className="material-symbols-outlined pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]"
              />
            </div>
          </div>
          <div>
            <label className="block font-label-md text-label-md text-on-surface mb-1">
              {"Institutional Web Portal (URL)"}
            </label>
            <input
              placeholder="https://www.qau.edu.pk"
              type="url"
              className="w-full h-11 px-3.5 rounded-xl bg-surface-container-low text-on-surface placeholder:text-on-surface-variant font-body-md text-body-md outline-none focus:bg-surface focus:shadow-[0_0_0_2px_rgba(0,81,213,0.3)] transition-all"
              value={page.values["field-11"] ?? ""}
              onChange={(event) =>
                page.setField("field-11", event.target.value)
              }
              aria-label="https://www.qau.edu.pk"
              name="field-11"
            />
          </div>
          <div className="p-space-md rounded-xl bg-surface-container flex items-start gap-space-sm">
            <Icon
              name="info"
              className="material-symbols-outlined text-secondary text-[20px] shrink-0"
            />
            <div>
              <div className="font-title-md text-label-md text-primary font-semibold">
                {"Integrity Heuristic"}
              </div>
              <div className="font-body-sm text-body-sm text-on-surface-variant mt-0.5 leading-snug">
                {
                  " A university with a matching name or abbreviation may already exist in preliminary harvest queues. Duplicate records are rejected at commit time. "
                }
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-label-md text-label-md text-on-surface font-semibold">
                {"Pending Scholar Affiliations"}
              </span>
              <span className="font-label-sm text-label-sm text-secondary font-medium">
                {"0 In Queue"}
              </span>
            </div>
            <div className="p-space-md rounded-xl bg-surface-container-low text-center">
              <Icon
                name="person_search"
                className="material-symbols-outlined text-[24px] text-outline mb-1"
              />
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {
                  "Scholars can be assigned once the core institution record is created."
                }
              </p>
            </div>
          </div>
        </div>
        <div className="p-space-lg bg-surface-container-low flex items-center justify-between gap-space-sm">
          <button
            className="flex-1 h-11 rounded-xl bg-surface-container-lowest text-on-surface font-label-md text-label-md hover:bg-surface-container transition-all"
            type="button"
            onClick={() => page.closeDialog()}
          >
            {" Cancel "}
          </button>
          <button
            className="flex-1 h-11 rounded-xl bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-all shadow-sm"
            type="button"
            onClick={() => page.act("save", { label: "Save Institution" })}
          >
            {" Save Institution "}
          </button>
        </div>
      </div>
    </SourceDialog>
  );
}
