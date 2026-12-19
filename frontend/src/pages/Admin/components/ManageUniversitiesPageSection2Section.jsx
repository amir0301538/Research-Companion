import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function Section2Section() {
  const page = usePage();
  return (
    <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm mb-space-lg">
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-space-md">
        <div className="relative flex-1 min-w-[280px]">
          <Icon
            name="search"
            className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]"
          />
          <input
            id="uniSearchInput"
            placeholder="Search university name, abbreviation, or ID..."
            type="text"
            className="w-full h-11 pl-11 pr-space-md rounded-xl bg-surface-container-low text-on-surface placeholder:text-on-surface-variant font-body-md text-body-md outline-none focus:bg-surface focus:shadow-[0_0_0_2px_rgba(0,81,213,0.3)] transition-all"
            value={page.values["q"] ?? ""}
            onChange={(event) => page.setField("q", event.target.value)}
            name="q"
          />
        </div>
        <div className="flex flex-wrap items-center gap-space-sm">
          <div className="relative">
            <select
              className="appearance-none h-11 pl-3.5 pr-9 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md outline-none cursor-pointer focus:shadow-[0_0_0_2px_rgba(0,81,213,0.3)] transition-all"
              value={page.values["field-1"] ?? ""}
              onChange={(event) => page.setField("field-1", event.target.value)}
              aria-label="Field 1"
              name="field-1"
            >
              <option value="">{"All Research Disciplines"}</option>
              <option value="cs">{"Computer Science & AI"}</option>
              <option value="robotics">{"Robotics & Mechatronics"}</option>
              <option value="cyber">{"Cybersecurity"}</option>
              <option value="biomed">{"Biomedical Engineering"}</option>
            </select>
            <Icon
              name="expand_more"
              className="material-symbols-outlined pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]"
            />
          </div>
          <div className="relative">
            <select
              className="appearance-none h-11 pl-3.5 pr-9 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md outline-none cursor-pointer focus:shadow-[0_0_0_2px_rgba(0,81,213,0.3)] transition-all"
              value={page.values["field-2"] ?? ""}
              onChange={(event) => page.setField("field-2", event.target.value)}
              aria-label="Field 2"
              name="field-2"
            >
              <option value="">{"Associated Scholars (All)"}</option>
              <option value="1">{"1 Scholar Linked"}</option>
              <option value="gte2">{"≥ 2 Scholars Linked"}</option>
              <option value="0">{"Unassigned Institutions"}</option>
            </select>
            <Icon
              name="tune"
              className="material-symbols-outlined pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]"
            />
          </div>
          <div className="relative">
            <select
              className="appearance-none h-11 pl-3.5 pr-9 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md outline-none cursor-pointer focus:shadow-[0_0_0_2px_rgba(0,81,213,0.3)] transition-all font-label-md text-label-md"
              value={page.values["sort"] ?? "name"}
              onChange={(event) => page.setField("sort", event.target.value)}
              aria-label="Sort"
              name="sort"
            >
              <option value="name">{"Sort: University Name A–Z"}</option>
              <option value="name-desc">{"Sort: Name Z–A"}</option>
              <option value="name">{"Sort: Most Associated Scholars"}</option>
              <option value="publications">
                {"Sort: Most Linked Publications"}
              </option>
            </select>
            <Icon
              name="sort"
              className="material-symbols-outlined pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]"
            />
          </div>
          <button
            className="h-11 px-4 rounded-xl bg-secondary text-on-secondary font-label-md text-label-md hover:bg-secondary-container transition-all"
            type="button"
            onClick={() => page.act("search")}
          >
            {" Apply Filters "}
          </button>
          <button
            className="h-11 px-3 rounded-xl text-on-surface-variant hover:bg-surface-container-low font-label-md text-label-md transition-all flex items-center gap-1"
            type="button"
            onClick={() => page.act("demo", { label: "restart_alt Clear" })}
          >
            <Icon
              name="restart_alt"
              className="material-symbols-outlined text-[16px]"
            />
            <span>{"Clear"}</span>
          </button>
        </div>
      </div>
      <div className="flex items-center justify-between mt-space-md pt-space-md border-t-0 bg-surface-container-lowest">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-secondary"></span>
          <span className="font-title-md text-title-md text-on-surface">
            {"4 universities found"}
          </span>
          <span className="text-on-surface-variant font-body-sm text-body-sm ml-2">
            {"Displaying authoritative records 1 through 4"}
          </span>
        </div>
        <div className="flex items-center gap-2 text-on-surface-variant font-label-sm text-label-sm">
          <span>
            {"Dataset Version: "}
            <strong>{"2025.02-HEI"}</strong>
          </span>
          <span>{"•"}</span>
          <span>
            {"Region: "}
            <strong>{"Pakistan (Primary)"}</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
