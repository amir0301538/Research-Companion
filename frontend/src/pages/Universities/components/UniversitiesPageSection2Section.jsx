import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function Section2Section() {
  const page = usePage();
  return (
    <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm mb-space-lg">
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-space-md">
        <div className="relative flex-1 min-w-0">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-outline">
            <Icon
              name="search"
              className="material-symbols-outlined text-[20px]"
            />
          </div>
          <input
            id="univ-search-input"
            placeholder="Search university name..."
            type="text"
            className="w-full h-11 pl-11 pr-4 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:bg-surface-bright transition-all"
            value={page.values["q"] ?? ""}
            onChange={(event) => page.setField("q", event.target.value)}
            name="q"
          />
        </div>
        <div className="flex flex-wrap items-center gap-space-sm">
          <div className="relative min-w-[220px]">
            <select
              className="w-full h-11 pl-3.5 pr-8 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none cursor-pointer appearance-none"
              value={page.values["area"] ?? ""}
              onChange={(event) => page.setField("area", event.target.value)}
              aria-label="Area"
              name="area"
            >
              <option value="">{"All Research Areas (10 Disciplines)"}</option>
              <option value="artificial-intelligence">
                {"Computer Science & AI"}
              </option>
              <option value="engineering">{"Biomedical Engineering"}</option>
              <option value="medicine-healthcare">{"Clinical Medicine"}</option>
              <option value="engineering">{"Applied Physics"}</option>
              <option value="data-science">{"Data Science & Analytics"}</option>
            </select>
            <div className="absolute inset-y-0 right-0 pr-2.5 flex items-center pointer-events-none text-on-surface-variant">
              <Icon
                name="unfold_more"
                className="material-symbols-outlined text-[20px]"
              />
            </div>
          </div>
          <div className="relative min-w-[230px]">
            <select
              id="sort-selector"
              className="w-full h-11 pl-3.5 pr-8 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none cursor-pointer appearance-none"
              value={page.values["sort"] ?? "name"}
              onChange={(event) => page.setField("sort", event.target.value)}
              name="sort"
            >
              <option value="name">{"University Name A–Z"}</option>
              <option value="name-desc">{"University Name Z–A"}</option>
              <option value="scholars">{"Most Associated Scholars"}</option>
              <option value="publications">{"Most Linked Publications"}</option>
              <option value="citations">
                {"Highest Available Overall Citation Summary"}
              </option>
            </select>
            <div className="absolute inset-y-0 right-0 pr-2.5 flex items-center pointer-events-none text-on-surface-variant">
              <Icon
                name="sort"
                className="material-symbols-outlined text-[20px]"
              />
            </div>
          </div>
          <div className="flex items-center p-1 rounded-lg bg-surface-container-low">
            <button
              aria-label="Grid view"
              id="view-grid-btn"
              className="p-1.5 rounded-md bg-surface-container-lowest text-primary shadow-sm transition-all"
              type="button"
              onClick={() => page.setView("grid")}
            >
              <Icon
                name="grid_view"
                className="material-symbols-outlined text-[18px]"
              />
            </button>
            <button
              aria-label="List view"
              id="view-list-btn"
              className="p-1.5 rounded-md text-on-surface-variant hover:text-on-surface transition-all"
              type="button"
              onClick={() => page.setView("list")}
            >
              <Icon
                name="view_list"
                className="material-symbols-outlined text-[18px]"
              />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button
              className="px-4 h-11 rounded-lg bg-primary-container text-on-primary font-title-md text-title-md hover:bg-primary transition-all flex items-center gap-1.5 shadow-sm"
              type="button"
              onClick={() => page.act("search")}
            >
              <Icon
                name="filter_alt"
                className="material-symbols-outlined text-[18px]"
              />
              <span>{"Apply"}</span>
            </button>
            <button
              title="Clear applied filters"
              className="px-3.5 h-11 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface font-title-md text-title-md transition-all flex items-center gap-1"
              type="button"
              onClick={() => page.act("demo", { label: "close Clear" })}
            >
              <Icon
                name="close"
                className="material-symbols-outlined text-[18px]"
              />
              <span className="hidden sm:inline">{"Clear"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
