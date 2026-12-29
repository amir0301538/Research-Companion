import {FilterGroup,FilterRange,FilterCheckbox} from "../../../components/forms/CatalogFilterFields";
import UniversityFilters from "../../../components/forms/UniversityFilters";
import EntitySelector from "../../../components/forms/EntitySelector";
import Icon from "../../../components/common/Icon";
import CatalogCollection from "../../../components/cards/CatalogCollection";
import { usePage } from "../../../hooks/PageContext";

export default function PublicationResultsSection() {
  const page = usePage();
  return (
    <div className="flex flex-col lg:flex-row gap-space-lg items-start">
      <aside className="w-full lg:w-[260px] flex-shrink-0 space-y-space-md">
        <div className="rc-catalog-filter-panel">
          <div className="rc-filter-heading"><Icon name="filter_list"/><h2>Filters</h2></div>
          <form id="filter-form" className="rc-filter-form" onSubmit={event=>{event.preventDefault();page.act("search")}}>
            <div className="rc-filter-group">
              <EntitySelector type="research-areas" value={page.values.area || ""} onChange={value=>page.setField("area",value)} label="Research Area" unassigned />
            </div>
            <div className="rc-filter-group">
              <EntitySelector type="researchers" value={page.values.researcher || ""} onChange={value=>page.setField("researcher",value)} label="Associated Scholar"/>
            </div>
            <FilterGroup title="University Affiliation"><UniversityFilters/></FilterGroup>
            <FilterRange title="Publication Year" field="year" min={1000} max={2100} year>
              <FilterCheckbox field="includeUnknownYear">Include records with unknown publication year</FilterCheckbox>
            </FilterRange>
            <FilterRange title="Citation Count" field="citations">
              <FilterCheckbox field="includeUnknownCitations">Include publications with unavailable citation counts</FilterCheckbox>
            </FilterRange>
            <div className="rc-filter-group"><label htmlFor="publication-venue">Publication Venue</label>
              <div className="rc-filter-venue"><Icon name="menu_book"/><input id="publication-venue" type="text" placeholder="IEEE, Springer, ACM…" value={page.values.venue??""} maxLength={120} name="venue" onChange={e=>page.setField("venue",e.target.value)}/></div>
            </div>
            <div className="rc-filter-actions"><button type="submit" className="rc-button primary">Apply Filters</button><button type="button" className="rc-button secondary" onClick={()=>page.reset()}>Clear All Filters</button></div>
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
      <div className="flex-1 w-full min-w-0 flex flex-col space-y-space-md">
        <div className="bg-surface-container-lowest rounded-2xl p-space-md shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
          <div>
            <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
              {"Publication Results"}
            </h2>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              <strong className="font-semibold text-primary">
                {"Matching"}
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
              <button aria-pressed={page.view === "list"}
                title="List View"
                className="rc-view-mode p-1.5 rounded-md bg-surface-container-lowest text-primary shadow-sm"
                type="button"
                onClick={() => page.setView("list")}
                aria-label="List View"
              >
                <Icon
                  name="view_list"
                  className="material-symbols-outlined text-[18px]"
                />
              </button>
              <button aria-pressed={page.view === "grid"}
                title="Grid View"
                className="rc-view-mode p-1.5 rounded-md text-on-surface-variant hover:text-on-surface transition-colors"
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
        <CatalogCollection type="publications" className="rc-publication-results-grid" />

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
