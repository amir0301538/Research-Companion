import {FilterGroup,FilterRange,FilterCheckbox} from "../../../components/forms/CatalogFilterFields";
import UniversityFilters from "../../../components/forms/UniversityFilters";
import EntitySelector from "../../../components/forms/EntitySelector";
import Icon from "../../../components/common/Icon";
import CatalogCollection from "../../../components/cards/CatalogCollection";
import { usePage } from "../../../hooks/PageContext";
import { isCheckedFilter, scholarFilterLabels } from "../../../services/catalogQuery";

export default function FilterScholarsSection() {
  const page = usePage();
  const activeFilters = scholarFilterLabels(page.values);
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
      <aside className="lg:col-span-4 xl:col-span-3 space-y-space-md">
        <div className="rc-catalog-filter-panel">
          <div className="rc-filter-heading"><Icon name="tune"/><h2>Filter Scholars</h2></div>
          <form className="rc-filter-form" onSubmit={event=>{event.preventDefault();page.act("search")}}>
            <div className="rc-filter-group">
              <EntitySelector type="research-areas" value={page.values.area||""} onChange={value=>page.setField("area",value)} label="Research Area"/>
            </div>
            <FilterGroup title="University"><UniversityFilters/></FilterGroup>
            <FilterGroup title="Scholar Status">
              <div className="rc-filter-statuses">
                {[["Novice","0–9 pubs"],["Senior","10–49 pubs"],["Expert","50+ pubs"]].map(([status,threshold])=>
                  <label className="rc-filter-status" key={status}><input type="checkbox" checked={isCheckedFilter(page.values["status:"+status])} onChange={e=>page.setField("status:"+status,e.target.checked)} name={"status:"+status}/><span>{status}</span><small>{threshold}</small></label>)}
              </div>
            </FilterGroup>
            <FilterRange title="H-index Range" field="hIndex"/>
            <FilterRange title="Overall Citations" field="citations">
              <FilterCheckbox field="includeUnknownCitations">Include scholars with unavailable citation counts</FilterCheckbox>
            </FilterRange>
            <FilterRange title="Publication Count" field="publications"/>
            <div className="rc-filter-actions"><button type="submit" className="rc-button primary">Apply Filters</button><button type="button" className="rc-button secondary" onClick={()=>page.reset()}>Clear All Filters</button></div>
          </form>
        </div>
      </aside>
      <section className="lg:col-span-8 xl:col-span-9 space-y-space-md">
        <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm space-y-space-sm">
          <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-space-sm">
            <div className="flex flex-wrap items-center gap-space-sm">
              <h2 className="font-headline-sm text-headline-sm text-primary">
                {"Scholar Results"}
              </h2>
              <span className="rc-result-note-chip px-2.5 py-0.5 rounded-full font-label-md text-label-md font-semibold">
                {"See matching count below"}
              </span>
            </div>
            <div className="flex items-center gap-space-sm w-full xl:w-auto justify-between xl:justify-end">
              <div className="flex items-center gap-1.5 bg-surface-container-low px-3 py-1.5 rounded-lg text-on-surface">
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  {"Sort by:"}
                </span>
                <select
                  className="bg-transparent font-label-md text-label-md font-semibold text-on-surface focus:outline-none cursor-pointer"
                  value={page.values["sort"] ?? "h-index"}
                  onChange={(event) =>
                    page.setField("sort", event.target.value)
                  }
                  aria-label="Sort"
                  name="sort"
                >
                  <option value="h-index">{"Highest H-index"}</option>
                  <option value="name">{"Name A-Z"}</option>
                  <option value="name-desc">{"Name Z-A"}</option>
                  <option value="citations">
                    {"Highest Overall Citations"}
                  </option>
                  <option value="publications">
                    {"Highest Publication Count"}
                  </option>
                </select>
              </div>
              <div className="inline-flex rounded-lg bg-surface-container-low p-1 gap-1">
                <button aria-pressed={page.view === "grid"}
                  aria-label="Grid view"
                  className="rc-view-mode p-1.5 rounded bg-surface-container-lowest text-secondary shadow-sm"
                  type="button"
                  onClick={() => page.setView("grid")}
                >
                  <Icon
                    name="grid_view"
                    className="material-symbols-outlined text-[18px]"
                  />
                </button>
                <button aria-pressed={page.view === "list"}
                  aria-label="List view"
                  className="rc-view-mode p-1.5 rounded text-on-surface-variant hover:text-on-surface transition-colors"
                  type="button"
                  onClick={() => page.setView("list")}
                >
                  <Icon
                    name="view_agenda"
                    className="material-symbols-outlined text-[18px]"
                  />
                </button>
              </div>
            </div>
          </div>
          {activeFilters.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1" aria-label="Active criteria">
              {activeFilters.map(label => (
                <span key={label} className="rounded-full bg-surface-container px-2.5 py-1 font-label-sm text-label-sm text-on-surface">
                  {label}
                </span>
              ))}
              <button
                className="font-label-sm text-label-sm text-secondary hover:underline pl-1"
                type="button"
                onClick={() => page.reset()}
              >
                Clear all
              </button>
            </div>
          )}
        </div>
        <CatalogCollection
          type="researchers"
          className="grid grid-cols-1 md:grid-cols-2 gap-space-md"
        />
        <div className="relative overflow-hidden rounded-xl bg-surface-container-low p-space-md">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-md">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-secondary flex-shrink-0 mt-0.5">
                <Icon
                  name="policy"
                  className="material-symbols-outlined text-[22px]"
                />
              </div>
              <div className="space-y-1">
                <h4 className="font-title-md text-title-md text-primary font-bold">
                  {"Understanding Scholar Statistics"}
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
                  {
                    " Publication counts, citation counts, and H-index represent available scholarly metadata. These statistics do not automatically determine a scholar's influence within a specific research area. "
                  }
                </p>
              </div>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 text-secondary font-title-md text-title-md hover:underline flex-shrink-0"
              onClick={() =>
                page.act("demo", {
                  label: "Explore Influential Scholars open_in_new",
                })
              }
            >
              <span>{"Explore Influential Scholars"}</span>
              <Icon
                name="open_in_new"
                className="material-symbols-outlined text-[18px]"
              />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
