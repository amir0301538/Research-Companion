import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function Section2Section() {
  const page = usePage();
  return (
    <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm space-y-space-md">
      <div className="flex flex-col lg:flex-row gap-space-md items-center justify-between">
        <div className="relative w-full lg:max-w-xl">
          <Icon
            name="manage_search"
            className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]"
          />
          <input
            id="scholarSearch"
            placeholder="Search by scholar name or available profile information..."
            type="text"
            className="w-full h-11 pl-10 pr-space-md rounded-lg bg-surface-container-low text-on-surface placeholder:text-outline font-body-md text-body-md outline-none focus:bg-surface-container-lowest focus:shadow-[0_0_0_2px_rgba(0,81,213,0.2)] transition-all"
            value={page.values["q"] ?? ""}
            onChange={(event) => page.setField("q", event.target.value)}
            name="q"
          />
        </div>
        <div className="flex items-center gap-space-sm w-full lg:w-auto justify-end">
          <div className="flex items-center gap-space-xs bg-surface-container-low px-space-sm py-1 rounded-lg">
            <Icon
              name="sort"
              className="material-symbols-outlined text-[18px] text-on-surface-variant"
            />
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              {"Sort by:"}
            </span>
            <select
              className="bg-transparent font-label-md text-label-md text-on-surface outline-none cursor-pointer py-1"
              value={page.values["sort"] ?? "name"}
              onChange={(event) => page.setField("sort", event.target.value)}
              aria-label="Sort"
              name="sort"
            >
              <option value="name">{"Name A–Z"}</option>
              <option value="publications">{"Highest Pubs"}</option>
              <option value="citations">{"Highest Citations"}</option>
              <option value="h-index">{"Highest H-index"}</option>
            </select>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-sm pt-space-xs">
        <div className="flex flex-col space-y-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant uppercase">
            {"University"}
          </label>
          <div className="relative">
            <select
              className="w-full h-10 px-3 pr-8 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md appearance-none outline-none focus:bg-surface-container-lowest transition-all cursor-pointer"
              value={page.values["university"] ?? ""}
              onChange={(event) =>
                page.setField("university", event.target.value)
              }
              aria-label="University"
              name="university"
            >
              <option value="">{"All Universities"}</option>
              <option value="hamdard">{"Hamdard University"}</option>
              <option value="riphah">
                {"Riphah International University"}
              </option>
              <option value="nust">
                {"National University of Sciences and Technology (NUST)"}
              </option>
              <option value="air">{"Air University"}</option>
            </select>
            <Icon
              name="expand_more"
              className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none text-[18px]"
            />
          </div>
        </div>
        <div className="flex flex-col space-y-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant uppercase">
            {"Research Area"}
          </label>
          <div className="relative">
            <select
              className="w-full h-10 px-3 pr-8 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md appearance-none outline-none focus:bg-surface-container-lowest transition-all cursor-pointer"
              value={page.values["area"] ?? ""}
              onChange={(event) => page.setField("area", event.target.value)}
              aria-label="Area"
              name="area"
            >
              <option value="">{"All Research Areas (10 Disciplines)"}</option>
              <option value="autonomous-systems">{"Autonomous Systems"}</option>
              <option value="robotics">{"Robotics & Automation"}</option>
              <option value="machine-learning">{"Machine Learning"}</option>
              <option value="engineering">{"Signal Processing"}</option>
              <option value="control-systems">{"Control Systems"}</option>
              <option value="deep-learning">{"Deep Learning"}</option>
              <option value="computer-vision">{"Computer Vision"}</option>
            </select>
            <Icon
              name="expand_more"
              className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none text-[18px]"
            />
          </div>
        </div>
        <div className="flex flex-col space-y-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant uppercase">
            {"Scholar Status"}
          </label>
          <div className="relative">
            <select
              className="w-full h-10 px-3 pr-8 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md appearance-none outline-none focus:bg-surface-container-lowest transition-all cursor-pointer"
              value={page.values["field-1"] ?? "All Statuses"}
              onChange={(event) => page.setField("field-1", event.target.value)}
              aria-label="Field 1"
              name="field-1"
            >
              <option value="All Statuses">{"All Statuses"}</option>
              <option value="Expert (50+ Pubs)">{"Expert (50+ Pubs)"}</option>
              <option value="Senior (10–49 Pubs)">
                {"Senior (10–49 Pubs)"}
              </option>
              <option value="Novice (0–9 Pubs)">{"Novice (0–9 Pubs)"}</option>
            </select>
            <Icon
              name="expand_more"
              className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none text-[18px]"
            />
          </div>
        </div>
        <div className="flex flex-col space-y-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant uppercase">
            {"Record Type"}
          </label>
          <div className="flex items-center gap-space-xs">
            <div className="relative flex-1">
              <select
                className="w-full h-10 px-3 pr-7 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md appearance-none outline-none focus:bg-surface-container-lowest cursor-pointer"
                value={page.values["field-2"] ?? "All Records"}
                onChange={(event) =>
                  page.setField("field-2", event.target.value)
                }
                aria-label="Field 2"
                name="field-2"
              >
                <option value="All Records">{"All Records"}</option>
                <option value="Imported Academic Profiles">
                  {"Imported Academic Profiles"}
                </option>
              </select>
              <Icon
                name="expand_more"
                className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none text-[18px]"
              />
            </div>
            <button
              title="Apply Filters"
              className="h-10 px-3 bg-primary text-on-primary rounded-lg hover:bg-primary-container transition-colors flex items-center justify-center"
              type="button"
              onClick={() => page.act("demo", { label: "filter_alt" })}
              aria-label="Apply Filters"
            >
              <Icon
                name="filter_alt"
                className="material-symbols-outlined text-[18px]"
              />
            </button>
            <button
              title="Clear Filters"
              className="h-10 px-3 bg-surface-container text-on-surface-variant hover:text-on-surface rounded-lg transition-colors flex items-center justify-center"
              type="button"
              onClick={() => page.act("demo", { label: "restart_alt" })}
              aria-label="Clear Filters"
            >
              <Icon
                name="restart_alt"
                className="material-symbols-outlined text-[18px]"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
