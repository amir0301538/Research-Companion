import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function Section2Section() {
  const page = usePage();
  return (
    <div className="bg-surface-container-lowest rounded-xl p-space-md mb-space-md shadow-sm flex flex-col lg:flex-row items-center justify-between gap-space-md">
      <div className="flex flex-col sm:flex-row items-center gap-space-sm w-full lg:w-auto flex-1 max-w-3xl">
        <div className="relative w-full sm:w-80 shrink-0">
          <Icon
            name="search"
            className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]"
          />
          <input
            id="area-search-input"
            placeholder="Search academic research areas..."
            type="text"
            className="w-full h-10 pl-10 pr-space-md rounded-lg bg-surface-container-low text-on-surface placeholder:text-on-surface-variant font-body-md text-body-md outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/20 transition-all"
            value={page.values["q"] ?? ""}
            onChange={(event) => page.setField("q", event.target.value)}
            name="q"
          />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto w-full py-1 text-nowrap">
          <button
            data-filter="all"
            className="filter-pill active px-3 py-1.5 rounded-lg text-label-sm font-label-sm bg-primary text-on-primary transition-colors"
            type="button"
            onClick={() => page.act("demo", { label: "All (10)" })}
          >
            {" All (10) "}
          </button>
          <button
            data-filter="with-scholars"
            className="filter-pill px-3 py-1.5 rounded-lg text-label-sm font-label-sm bg-surface-container text-on-surface-variant hover:bg-surface-container-high transition-colors"
            type="button"
            onClick={() => page.act("demo", { label: "With Scholars (4)" })}
          >
            {" With Scholars (4) "}
          </button>
          <button
            data-filter="without-scholars"
            className="filter-pill px-3 py-1.5 rounded-lg text-label-sm font-label-sm bg-surface-container text-on-surface-variant hover:bg-surface-container-high transition-colors"
            type="button"
            onClick={() => page.act("demo", { label: "Unmapped (6)" })}
          >
            {" Unmapped (6) "}
          </button>
          <button
            data-filter="classified-pubs"
            className="filter-pill px-3 py-1.5 rounded-lg text-label-sm font-label-sm bg-surface-container text-on-surface-variant hover:bg-surface-container-high transition-colors"
            type="button"
            onClick={() => page.act("demo", { label: "Classified (0)" })}
          >
            {" Classified (0) "}
          </button>
          <button
            data-filter="flagged"
            className="filter-pill px-3 py-1.5 rounded-lg text-label-sm font-label-sm bg-amber-100 text-amber-900 hover:bg-amber-200 transition-colors flex items-center gap-1"
            type="button"
            onClick={() => page.act("demo", { label: "Flagged (1)" })}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
            {" Flagged (1) "}
          </button>
        </div>
      </div>
      <div className="flex items-center justify-between sm:justify-end gap-space-md w-full lg:w-auto shrink-0">
        <div className="font-label-sm text-label-sm text-on-surface-variant">
          {" Showing "}
          <span id="visible-count" className="font-semibold text-on-surface">
            {page.count("researchAreas")}
          </span>
          {" available areas "}
        </div>
        <div className="flex items-center gap-1.5 bg-surface-container-low px-2 py-1.5 rounded-lg">
          <Icon
            name="sort"
            className="material-symbols-outlined text-[18px] text-on-surface-variant"
          />
          <select
            className="bg-transparent font-label-md text-label-md text-on-surface outline-none cursor-pointer pr-1"
            value={page.values.sort ?? "name-asc"}
            onChange={(event) => page.setField("sort", event.target.value)}
            aria-label="Sort research areas"
            name="sort"
          >
            <option value="name-asc">{"Name: A → Z"}</option>
            <option value="name-desc">{"Name: Z → A"}</option>
            <option value="scholars-desc">{"Most Associated Scholars"}</option>
            <option value="pubs-desc">{"Most Classified Publications"}</option>
          </select>
        </div>
      </div>
    </div>
  );
}
