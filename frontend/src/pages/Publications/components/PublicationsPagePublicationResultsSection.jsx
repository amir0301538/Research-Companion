import Icon from "../../../components/common/Icon";
import CatalogCollection from "../../../components/cards/CatalogCollection";
import { usePage } from "../../../hooks/PageContext";

export default function PublicationResultsSection() {
  const page = usePage();
  return (
    <div className="flex flex-col lg:flex-row gap-space-lg items-start">
      <aside className="w-full lg:w-[260px] flex-shrink-0 space-y-space-md">
        <div className="bg-surface-container-lowest rounded-2xl p-space-md shadow-sm">
          <div className="flex items-center justify-between pb-3 mb-3">
            <div className="flex items-center gap-2">
              <Icon
                name="filter_list"
                className="material-symbols-outlined text-[18px] text-primary"
              />
              <span className="font-title-md text-title-md text-primary font-bold">
                {"Filters"}
              </span>
            </div>
            <button
              id="clear-filters-btn"
              className="font-label-sm text-label-sm text-secondary hover:underline cursor-pointer"
              type="button"
              onClick={() => page.reset()}
            >
              {" Clear all "}
            </button>
          </div>
          <form
            id="filter-form"
            className="space-y-space-md"
            onSubmit={(event) => {
              event.preventDefault();
              page.submit();
            }}
          >
            <div className="space-y-1.5">
              <label className="font-label-md text-label-md font-semibold text-primary block">
                {"Research Area"}
              </label>
              <select
                className="w-full px-3 py-2 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none focus:bg-surface-container-lowest cursor-pointer"
                value={page.values["area"] ?? "unassigned"}
                onChange={(event) => page.setField("area", event.target.value)}
                aria-label="Area"
                name="area"
              >
                <option value="">{"All Research Areas"}</option>
                <option value="unassigned">{"Not Assigned"}</option>
                {page.researchAreas.map((area) => (
                  <option value={area.id} key={area.id}>
                    {area.name}
                  </option>
                ))}
              </select>
              <p className="font-body-sm text-body-sm text-outline text-[11px] leading-tight">
                {
                  " Classification process scheduled for subsequent metadata ingest. "
                }
              </p>
            </div>
            <div className="h-px bg-surface-container-high"></div>
            <div className="space-y-1.5">
              <label className="font-label-md text-label-md font-semibold text-primary block">
                {"Associated Scholar"}
              </label>
              <div className="relative">
                <select
                  className="w-full px-3 py-2 pr-8 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none focus:bg-surface-container-lowest cursor-pointer appearance-none"
                  value={page.values["researcher"] ?? ""}
                  onChange={(event) =>
                    page.setField("researcher", event.target.value)
                  }
                  aria-label="Researcher"
                  name="researcher"
                >
                  <option value="">{"All Scholars (4 available)"}</option>
                  <option value="umar-khan">
                    {"Prof. Dr. Umar Shahbaz Khan"}
                  </option>
                  <option value="sajid-qureshi">
                    {"Dr. Muhammad Sajid Qureshi"}
                  </option>
                  <option value="takreem-haider">{"Takreem Haider"}</option>
                  <option value="mansoor-khan">
                    {"Dr Mansoor Ahmed Khan"}
                  </option>
                </select>
                <Icon
                  name="expand_more"
                  className="material-symbols-outlined absolute right-2.5 top-2.5 pointer-events-none text-outline text-[18px]"
                />
              </div>
            </div>
            <div className="h-px bg-surface-container-high"></div>
            <div className="space-y-1.5">
              <label className="font-label-md text-label-md font-semibold text-primary block">
                {"University Affiliation"}
              </label>
              <div className="space-y-2 pt-1 font-body-sm text-body-sm">
                <label className="flex items-center gap-2 cursor-pointer text-on-surface">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded text-secondary focus:ring-0 cursor-pointer accent-secondary"
                    checked={Boolean(page.values["university:hamdard"])}
                    onChange={(event) =>
                      page.setField("university:hamdard", event.target.checked)
                    }
                    aria-label="University:Hamdard"
                    name="university:hamdard"
                  />
                  <span className="truncate">{"Hamdard University"}</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-on-surface">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded text-secondary focus:ring-0 cursor-pointer accent-secondary"
                    checked={Boolean(page.values["university:riphah"])}
                    onChange={(event) =>
                      page.setField("university:riphah", event.target.checked)
                    }
                    aria-label="University:Riphah"
                    name="university:riphah"
                  />
                  <span className="truncate">
                    {"Riphah International University"}
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-on-surface">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded text-secondary focus:ring-0 cursor-pointer accent-secondary"
                    checked={Boolean(page.values["university:nust"])}
                    onChange={(event) =>
                      page.setField("university:nust", event.target.checked)
                    }
                    aria-label="University:Nust"
                    name="university:nust"
                  />
                  <span className="truncate">{"NUST"}</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-on-surface">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded text-secondary focus:ring-0 cursor-pointer accent-secondary"
                    checked={Boolean(page.values["university:air"])}
                    onChange={(event) =>
                      page.setField("university:air", event.target.checked)
                    }
                    aria-label="University:Air"
                    name="university:air"
                  />
                  <span className="truncate">{"Air University"}</span>
                </label>
              </div>
            </div>
            <div className="h-px bg-surface-container-high"></div>
            <div className="space-y-2">
              <label className="font-label-md text-label-md font-semibold text-primary block">
                {"Publication Year"}
              </label>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="font-label-sm text-label-sm text-outline block mb-1">
                    {"Start Year"}
                  </span>
                  <input
                    max="2025"
                    min="1990"
                    placeholder="2010"
                    type="number"
                    className="w-full px-2.5 py-1.5 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none"
                    value={page.values["yearMin"] ?? ""}
                    onChange={(event) =>
                      page.setField("yearMin", event.target.value)
                    }
                    aria-label="2010"
                    name="yearMin"
                  />
                </div>
                <div>
                  <span className="font-label-sm text-label-sm text-outline block mb-1">
                    {"End Year"}
                  </span>
                  <input
                    max="2025"
                    min="1990"
                    placeholder="2024"
                    type="number"
                    className="w-full px-2.5 py-1.5 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none"
                    value={page.values["yearMax"] ?? ""}
                    onChange={(event) =>
                      page.setField("yearMax", event.target.value)
                    }
                    aria-label="2024"
                    name="yearMax"
                  />
                </div>
              </div>
              <label className="flex items-start gap-2 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded text-secondary focus:ring-0 cursor-pointer mt-0.5 accent-secondary"
                  checked={Boolean(page.values["includeUnknownYear"])}
                  onChange={(event) =>
                    page.setField("includeUnknownYear", event.target.checked)
                  }
                  aria-label="Field 3"
                  name="includeUnknownYear"
                />
                <span className="font-body-sm text-body-sm text-on-surface-variant leading-tight">
                  {"Include records with unknown publication year"}
                </span>
              </label>
            </div>
            <div className="h-px bg-surface-container-high"></div>
            <div className="space-y-2">
              <label className="font-label-md text-label-md font-semibold text-primary block">
                {"Citation Count"}
              </label>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="font-label-sm text-label-sm text-outline block mb-1">
                    {"Min"}
                  </span>
                  <input
                    min="0"
                    placeholder="0"
                    type="number"
                    className="w-full px-2.5 py-1.5 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none"
                    value={page.values["citationsMin"] ?? ""}
                    onChange={(event) =>
                      page.setField("citationsMin", event.target.value)
                    }
                    aria-label="0"
                    name="citationsMin"
                  />
                </div>
                <div>
                  <span className="font-label-sm text-label-sm text-outline block mb-1">
                    {"Max"}
                  </span>
                  <input
                    min="0"
                    placeholder="500+"
                    type="number"
                    className="w-full px-2.5 py-1.5 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none"
                    value={page.values["citationsMax"] ?? ""}
                    onChange={(event) =>
                      page.setField("citationsMax", event.target.value)
                    }
                    aria-label="500+"
                    name="citationsMax"
                  />
                </div>
              </div>
              <label className="flex items-start gap-2 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded text-secondary focus:ring-0 cursor-pointer mt-0.5 accent-secondary"
                  checked={Boolean(page.values["includeUnknownCitations"])}
                  onChange={(event) =>
                    page.setField(
                      "includeUnknownCitations",
                      event.target.checked,
                    )
                  }
                  aria-label="Field 6"
                  name="includeUnknownCitations"
                />
                <span className="font-body-sm text-body-sm text-on-surface-variant leading-tight">
                  {"Include publications with unavailable citation counts"}
                </span>
              </label>
            </div>
            <div className="h-px bg-surface-container-high"></div>
            <div className="space-y-1.5">
              <label className="font-label-md text-label-md font-semibold text-primary block">
                {"Publication Venue"}
              </label>
              <div className="relative">
                <input
                  placeholder="e.g. IEEE, Springer, ACM..."
                  type="text"
                  className="w-full pl-8 pr-3 py-2 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none"
                  value={page.values["venue"] ?? ""}
                  onChange={(event) =>
                    page.setField("venue", event.target.value)
                  }
                  aria-label="e.g. IEEE, Springer, ACM..."
                  name="venue"
                />
                <Icon
                  name="menu_book"
                  className="material-symbols-outlined absolute left-2.5 top-2.5 pointer-events-none text-outline text-[16px]"
                />
              </div>
            </div>
            <div className="pt-2 space-y-2">
              <button
                className="w-full py-2.5 px-4 bg-primary hover:bg-primary-container text-on-primary rounded-xl font-label-md text-label-md font-semibold transition-colors shadow-sm"
                type="button"
                onClick={() => page.act("search")}
              >
                {" Apply Filters "}
              </button>
              <button
                className="w-full py-2 px-4 bg-surface-container-high hover:bg-surface-container text-primary rounded-xl font-label-md text-label-md font-medium transition-colors"
                type="button"
                onClick={() => page.reset()}
              >
                {" Clear All Filters "}
              </button>
            </div>
          </form>
        </div>
        <div className="bg-surface-container-low rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 text-primary font-title-md text-title-md font-semibold mb-1">
            <Icon
              name="lightbulb"
              className="material-symbols-outlined text-secondary text-[20px]"
            />
            <span>{"Discovery Tip"}</span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
            {
              " Google Scholar profile records often truncate conference proceeding titles. Use minimal author surname queries for broad coverage. "
            }
          </p>
        </div>
      </aside>
      <div className="flex-1 w-full flex flex-col space-y-space-md">
        <div className="bg-surface-container-lowest rounded-2xl p-space-md shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
          <div>
            <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
              {"Publication Results"}
            </h2>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              <strong className="font-semibold text-primary">
                {page.count("publications")}
              </strong>
              {" publications available in catalog "}
            </span>
          </div>
          <div className="flex items-center gap-3 self-end sm:self-auto">
            <div className="flex items-center gap-2">
              <span className="font-label-sm text-label-sm text-outline hidden sm:inline">
                {"Sort:"}
              </span>
              <select
                className="px-3 py-1.5 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none cursor-pointer"
                value={page.values["sort"] ?? "recent"}
                onChange={(event) => page.setField("sort", event.target.value)}
                aria-label="Sort"
                name="sort"
              >
                <option value="recent">{"Most Recent"}</option>
                <option value="oldest">{"Oldest First"}</option>
                <option value="citations">{"Most Cited"}</option>
                <option value="name">{"Title A–Z"}</option>
              </select>
            </div>
            <div className="flex items-center p-1 bg-surface-container-low rounded-lg">
              <button
                title="List View"
                className="p-1.5 rounded-md bg-surface-container-lowest text-primary shadow-sm"
                type="button"
                onClick={() => page.setView("list")}
                aria-label="List View"
              >
                <Icon
                  name="view_list"
                  className="material-symbols-outlined text-[18px]"
                />
              </button>
              <button
                title="Grid View"
                className="p-1.5 rounded-md text-on-surface-variant hover:text-on-surface transition-colors"
                type="button"
                onClick={() => page.setView("grid")}
                aria-label="Grid View"
              >
                <Icon
                  name="grid_view"
                  className="material-symbols-outlined text-[18px]"
                />
              </button>
            </div>
          </div>
        </div>
        <CatalogCollection type="publications" className="space-y-3" />

        <div className="bg-surface-container-lowest rounded-2xl p-space-md shadow-sm">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-surface-container text-secondary flex-shrink-0">
              <Icon
                name="shield"
                className="material-symbols-outlined text-[20px]"
              />
            </div>
            <div>
              <h4 className="font-title-md text-title-md text-primary font-bold">
                {"Understanding Publication Information"}
              </h4>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1 leading-relaxed">
                {
                  " Publication metadata is collected from publicly available Google Scholar profiles. Some publication years, venues, citation counts, or research-area assignments may be unavailable. Research Companion displays unavailable information transparently rather than replacing it with estimated values. "
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
