import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function Section2Section() {
  const page = usePage();
  return (
    <div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm mb-space-lg flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-space-md">
      <div className="flex-1 relative flex items-center min-w-[280px]">
        <Icon
          name="search"
          className="absolute left-3.5 material-symbols-outlined text-outline text-[20px] pointer-events-none"
        />
        <input
          id="areaSearchInput"
          placeholder="Search research areas by name, keywords, domain..."
          type="text"
          className="w-full h-11 pl-10 pr-4 rounded-lg bg-surface-container-low text-on-surface placeholder:text-outline font-body-md text-body-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/20 focus:outline-none transition-all"
          value={page.values["q"] ?? ""}
          onChange={(event) => page.setField("q", event.target.value)}
          name="q"
        />
      </div>
      <div className="flex flex-wrap items-center gap-space-sm">
        <div className="relative">
          <select
            className="appearance-none h-11 pl-3 pr-8 rounded-lg bg-surface-container-low font-body-md text-body-md text-on-surface font-medium cursor-pointer hover:bg-surface-container transition-colors focus:outline-none focus:ring-2 focus:ring-secondary/20"
            value={page.values["sort"] ?? "name"}
            onChange={(event) => page.setField("sort", event.target.value)}
            aria-label="Sort"
            name="sort"
          >
            <option value="name">{"Sort by: Name A–Z"}</option>
            <option value="name-desc">{"Sort by: Name Z–A"}</option>
            <option value="name">{"Most Associated Scholars"}</option>
            <option value="publications">
              {"Most Classified Publications"}
            </option>
          </select>
          <Icon
            name="expand_more"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline text-[18px] pointer-events-none"
          />
        </div>
        <div className="relative">
          <select
            className="appearance-none h-11 pl-3 pr-8 rounded-lg bg-surface-container-low font-body-md text-body-md text-on-surface font-medium cursor-pointer hover:bg-surface-container transition-colors focus:outline-none focus:ring-2 focus:ring-secondary/20"
            value={page.values["area"] ?? ""}
            onChange={(event) => page.setField("area", event.target.value)}
            aria-label="Area"
            name="area"
          >
            <option value="">{"All Research Areas"}</option>
            <option value="my-selected-interests-2">
              {"My Selected Interests (2)"}
            </option>
            <option value="not-in-my-interests">{"Not in My Interests"}</option>
          </select>
          <Icon
            name="tune"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline text-[18px] pointer-events-none"
          />
        </div>
        <div className="flex items-center h-11 p-1 bg-surface-container-low rounded-lg">
          <button
            aria-label="Grid View"
            className="px-2.5 py-1.5 rounded-md bg-surface-container-lowest text-primary shadow-xs"
            type="button"
            onClick={() => page.setView("grid")}
          >
            <Icon
              name="grid_view"
              className="material-symbols-outlined text-[18px] leading-none"
            />
          </button>
          <button
            aria-label="List View"
            className="px-2.5 py-1.5 rounded-md text-outline hover:text-on-surface transition-colors"
            type="button"
            onClick={() => page.setView("list")}
          >
            <Icon
              name="view_list"
              className="material-symbols-outlined text-[18px] leading-none"
            />
          </button>
        </div>
        <button
          className="h-11 px-5 rounded-lg bg-secondary text-on-secondary font-title-md text-title-md hover:bg-secondary-container transition-colors shadow-sm"
          type="button"
          onClick={() => page.act("search")}
        >
          {" Search "}
        </button>
        <button
          className="h-11 px-3.5 rounded-lg bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container font-title-md text-title-md transition-colors"
          type="button"
          onClick={() => page.reset()}
        >
          {" Clear Filters "}
        </button>
      </div>
    </div>
  );
}
