import Icon from "../../../components/common/Icon";
import AssignmentWorkbench from "../../../pages/Admin/components/AssignmentWorkbench";
import AssignmentTable from "../../../pages/Admin/components/AssignmentTable";
import { usePage } from "../../../hooks/PageContext";

export default function AutonomousDeepReinforcementMultiAgentFlightFormationsSection() {
  const page = usePage();
  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-space-lg items-start">
      <div className="xl:col-span-8 flex flex-col gap-space-md">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            className="px-4 py-2 rounded-lg bg-primary-container text-on-primary font-label-md text-label-md font-semibold shadow-sm flex items-center gap-2"
            type="button"
            onClick={() =>
              page.act("demo", { label: "Unassigned Publications 178" })
            }
          >
            <span>{"Unassigned Publications"}</span>
            <span className="px-2 py-0.2 rounded-full bg-secondary text-on-secondary font-label-sm text-[11px]">
              {"178"}
            </span>
          </button>
          <button
            className="px-4 py-2 rounded-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-colors flex items-center gap-2"
            type="button"
            onClick={() =>
              page.act("demo", { label: "Assigned Publications 0" })
            }
          >
            <span>{"Assigned Publications"}</span>
            <span className="px-1.5 py-0.2 rounded bg-surface-container text-on-surface-variant font-label-sm text-[11px]">
              {"0"}
            </span>
          </button>
          <button
            className="px-4 py-2 rounded-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-colors flex items-center gap-2"
            type="button"
            onClick={() => page.act("demo", { label: "Flagged / Ambiguous 0" })}
          >
            <span>{"Flagged / Ambiguous"}</span>
            <span className="px-1.5 py-0.2 rounded bg-surface-container text-on-surface-variant font-label-sm text-[11px]">
              {"0"}
            </span>
          </button>
          <button
            className="px-4 py-2 rounded-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-colors flex items-center gap-2"
            type="button"
            onClick={() => page.act("demo", { label: "All Records 178" })}
          >
            <span>{"All Records"}</span>
            <span className="px-1.5 py-0.2 rounded bg-surface-container text-on-surface-variant font-label-sm text-[11px]">
              {"178"}
            </span>
          </button>
        </div>
        <div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm flex flex-col gap-space-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5 relative flex items-center">
              <Icon
                name="search"
                className="material-symbols-outlined absolute left-3 text-on-surface-variant text-[18px]"
              />
              <input
                placeholder="Search title, keywords, DOI..."
                type="text"
                className="w-full h-9 pl-9 pr-3 rounded-lg bg-surface-container-low text-on-surface placeholder:text-on-surface-variant font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-secondary transition-all"
                value={page.values["q"] ?? ""}
                onChange={(event) => page.setField("q", event.target.value)}
                aria-label="Search title, keywords, DOI..."
                name="q"
              />
            </div>
            <div className="md:col-span-3">
              <select
                className="w-full h-9 px-2.5 rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-secondary"
                value={page.values["researcher"] ?? ""}
                onChange={(event) =>
                  page.setField("researcher", event.target.value)
                }
                aria-label="Researcher"
                name="researcher"
              >
                <option value="">{"All Scholars (4)"}</option>
                <option value="umar-khan">
                  {"Prof. Dr. Umar Shahbaz Khan"}
                </option>
                <option value="dr-faisal-qureshi">
                  {"Dr. Faisal Qureshi"}
                </option>
                <option value="takreem-haider">{"Dr. Takreem Haider"}</option>
                <option value="dr-mansoor-khan">{"Dr. Mansoor Khan"}</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <select
                className="w-full h-9 px-2.5 rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-secondary"
                value={page.values["field-1"] ?? ""}
                onChange={(event) =>
                  page.setField("field-1", event.target.value)
                }
                aria-label="Field 1"
                name="field-1"
              >
                <option value="">{"University"}</option>
                <option value="hamdard">{"Hamdard University"}</option>
                <option value="nust">{"NUST"}</option>
                <option value="riphah">{"Riphah Int."}</option>
                <option value="air">{"Air University"}</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <select
                className="w-full h-9 px-2.5 rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-secondary"
                value={page.values["field-2"] ?? ""}
                onChange={(event) =>
                  page.setField("field-2", event.target.value)
                }
                aria-label="Field 2"
                name="field-2"
              >
                <option value="">{"Year"}</option>
                <option value="2024">{"2024"}</option>
                <option value="2023">{"2023"}</option>
                <option value="2022">{"2022"}</option>
                <option value="2021">{"2021"}</option>
                <option value="older">{"Older"}</option>
              </select>
            </div>
          </div>
          <div className="flex items-center justify-between pt-1 font-body-sm text-body-sm text-on-surface-variant">
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-3.5 h-3.5 rounded text-secondary focus:ring-0"
                  checked={Boolean(page.values["field-3"])}
                  onChange={(event) =>
                    page.setField("field-3", event.target.checked)
                  }
                  aria-label="Field 3"
                  name="field-3"
                />
                <span>{"Show papers with multi-scholar overlap"}</span>
              </label>
              <span className="text-outline-variant">{"•"}</span>
              <span className="font-label-sm text-label-sm">
                {"Displaying 1-5 of 178 unassigned items"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                className="text-secondary hover:underline font-label-sm text-label-sm"
                type="button"
                onClick={() => page.reset()}
              >
                {"Reset Filters"}
              </button>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-surface-container-lowest shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <AssignmentTable />
          </div>
          <div className="p-space-md bg-surface-container-low flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-on-surface-variant font-body-sm text-body-sm">
              {" Showing "}
              <span className="font-semibold text-on-surface">{"1"}</span>
              {" to "}
              <span className="font-semibold text-on-surface">{"5"}</span>
              {" of "}
              <span className="font-semibold text-on-surface">{"178"}</span>
              {" records "}
            </div>
            <div className="flex items-center gap-1">
              <button
                disabled
                className="px-3 py-1 rounded bg-surface-container-lowest text-on-surface-variant hover:text-on-surface text-label-sm font-label-sm disabled:opacity-40"
                type="button"
                onClick={() => page.paginate("previous")}
              >
                {"Previous"}
              </button>
              <button
                className="w-8 h-8 rounded bg-primary text-on-primary text-label-sm font-label-sm font-semibold"
                type="button"
                onClick={() => page.paginate("1")}
                aria-label="1"
              >
                {"1"}
              </button>
              <button
                className="w-8 h-8 rounded bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high text-label-sm font-label-sm"
                type="button"
                onClick={() => page.paginate("2")}
                aria-label="2"
              >
                {"2"}
              </button>
              <button
                className="w-8 h-8 rounded bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high text-label-sm font-label-sm"
                type="button"
                onClick={() => page.paginate("3")}
                aria-label="3"
              >
                {"3"}
              </button>
              <span className="px-1 text-on-surface-variant">{"…"}</span>
              <button
                className="w-8 h-8 rounded bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high text-label-sm font-label-sm"
                type="button"
                onClick={() => page.paginate("36")}
                aria-label="36"
              >
                {"36"}
              </button>
              <button
                className="px-3 py-1 rounded bg-surface-container-lowest text-on-surface-variant hover:text-on-surface text-label-sm font-label-sm"
                type="button"
                onClick={() => page.paginate("next")}
              >
                {"Next"}
              </button>
            </div>
          </div>
        </div>
      </div>
      <AssignmentWorkbench />
    </div>
  );
}
