import Icon from "../../../components/common/Icon";
import InterestPicker from "../../../components/forms/InterestPicker";
import { usePage } from "../../../hooks/PageContext";

export default function DiscoverMoreResearchInterestsSection() {
  const page = usePage();
  return (
    <div className="flex flex-col mb-space-xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm mb-space-md">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-headline-md text-headline-md text-primary">
              {"Discover More Research Interests"}
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high text-primary font-label-sm text-label-sm font-semibold">
              {"Taxonomy Catalog"}
            </span>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {
              "Browse available academic research areas and choose the fields you would like to explore."
            }
          </p>
        </div>
        <div className="text-right">
          <span className="font-body-sm text-body-sm text-outline italic">
            {
              "Illustrative research-area options from cataloged database taxonomy"
            }
          </span>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row items-center justify-between gap-space-sm p-3 bg-surface-container-lowest rounded-xl shadow-sm mb-space-md">
        <div className="relative w-full lg:w-96 flex items-center">
          <Icon
            name="search"
            className="material-symbols-outlined absolute left-3 text-outline text-[20px]"
          />
          <input
            id="interest-search"
            placeholder="Search research areas by name, keywords..."
            type="text"
            className="w-full pl-10 pr-4 py-2 bg-surface-container-low rounded-lg font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest transition-all"
            value={page.values["q"] ?? ""}
            onChange={(event) => page.setField("q", event.target.value)}
            name="q"
          />
        </div>
        <div className="flex flex-wrap items-center gap-space-sm w-full lg:w-auto justify-between lg:justify-end">
          <div className="inline-flex p-1 bg-surface-container-low rounded-lg gap-1">
            <button
              className="filter-tab px-3 py-1 rounded-md font-label-md text-label-md bg-surface-container-lowest text-primary shadow-sm font-semibold transition-all"
              type="button"
              onClick={() => page.setField("selected", "all")}
            >
              {"All Areas (10)"}
            </button>
            <button
              className="filter-tab px-3 py-1 rounded-md font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-all"
              type="button"
              onClick={() => page.setField("selected", "selected")}
            >
              {"Selected (3)"}
            </button>
            <button
              className="filter-tab px-3 py-1 rounded-md font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-all"
              type="button"
              onClick={() => page.setField("selected", "unselected")}
            >
              {"Unselected (7)"}
            </button>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-label-sm text-label-sm text-outline uppercase font-semibold">
              {"Sort:"}
            </span>
            <select
              id="sort-select"
              className="bg-surface-container-low py-1.5 px-3 rounded-lg font-label-md text-label-md text-on-surface focus:outline-none cursor-pointer"
              value={page.values["sort"] ?? "name"}
              onChange={(event) => page.setField("sort", event.target.value)}
              name="sort"
            >
              <option value="name">{"Name A–Z"}</option>
              <option value="name-desc">{"Name Z–A"}</option>
              <option value="name">{"Most Associated Scholars"}</option>
            </select>
          </div>
        </div>
      </div>
      <InterestPicker savedOnly={false} />
    </div>
  );
}
