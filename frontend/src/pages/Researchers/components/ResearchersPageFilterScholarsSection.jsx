import Icon from "../../../components/common/Icon";
import CatalogCollection from "../../../components/cards/CatalogCollection";
import { usePage } from "../../../hooks/PageContext";

export default function FilterScholarsSection() {
  const page = usePage();
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
      <aside className="lg:col-span-4 xl:col-span-3 space-y-space-md">
        <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm space-y-space-md">
          <div className="flex items-center justify-between pb-space-sm">
            <div className="flex items-center gap-2">
              <Icon
                name="tune"
                className="material-symbols-outlined text-[20px] text-primary"
              />
              <h2 className="font-title-md text-title-md text-primary">
                {"Filter Scholars"}
              </h2>
            </div>
            <button
              id="reset-filters"
              className="font-label-sm text-label-sm text-secondary hover:underline cursor-pointer"
              type="button"
              onClick={() => page.reset()}
            >
              {" Reset "}
            </button>
          </div>
          <div className="space-y-space-xs">
            <label className="block font-label-md text-label-md text-on-surface font-semibold">
              {"Research Area"}
            </label>
            <div className="relative">
              <select
                className="w-full bg-surface-container-low rounded-lg py-2.5 pl-3 pr-8 font-body-md text-body-md text-on-surface appearance-none focus:outline-none cursor-pointer"
                value={page.values["area"] ?? ""}
                onChange={(event) => page.setField("area", event.target.value)}
                aria-label="Area"
                name="area"
              >
                <option value="">{"All Research Areas"}</option>
                <option value="artificial-intelligence">
                  {"Artificial Intelligence"}
                </option>
                <option value="engineering">{"Signal Processing"}</option>
                <option value="robotics">{"Robotics & Mechatronics"}</option>
                <option value="computer-vision">{"Computer Vision"}</option>
                <option value="software-engineering">
                  {"Distributed Computing"}
                </option>
                <option value="cyber-security">{"Cybersecurity"}</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-2.5 pointer-events-none text-on-surface-variant">
                <Icon
                  name="unfold_more"
                  className="material-symbols-outlined text-[18px]"
                />
              </div>
            </div>
          </div>
          <div className="space-y-space-xs">
            <div className="flex items-center justify-between">
              <label className="font-label-md text-label-md text-on-surface font-semibold">
                {"University"}
              </label>
              <span className="font-label-sm text-label-sm text-outline">
                {"4 Active"}
              </span>
            </div>
            <div className="space-y-2 pt-1">
              <label className="flex items-center gap-2.5 text-on-surface font-body-md text-body-md cursor-pointer group">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded text-secondary accent-secondary focus:ring-0 cursor-pointer"
                  checked={Boolean(page.values["university:hamdard"])}
                  onChange={(event) =>
                    page.setField("university:hamdard", event.target.checked)
                  }
                  aria-label="University:Hamdard"
                  name="university:hamdard"
                />
                <span className="truncate group-hover:text-secondary transition-colors">
                  {"Hamdard University"}
                </span>
              </label>
              <label className="flex items-center gap-2.5 text-on-surface font-body-md text-body-md cursor-pointer group">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded text-secondary accent-secondary focus:ring-0 cursor-pointer"
                  checked={Boolean(page.values["university:riphah"])}
                  onChange={(event) =>
                    page.setField("university:riphah", event.target.checked)
                  }
                  aria-label="University:Riphah"
                  name="university:riphah"
                />
                <span className="truncate group-hover:text-secondary transition-colors">
                  {"Riphah International University"}
                </span>
              </label>
              <label className="flex items-center gap-2.5 text-on-surface font-body-md text-body-md cursor-pointer group">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded text-secondary accent-secondary focus:ring-0 cursor-pointer"
                  checked={Boolean(page.values["university:nust"])}
                  onChange={(event) =>
                    page.setField("university:nust", event.target.checked)
                  }
                  aria-label="University:Nust"
                  name="university:nust"
                />
                <span className="truncate group-hover:text-secondary transition-colors">
                  {"National University of Sciences and Technology"}
                </span>
              </label>
              <label className="flex items-center gap-2.5 text-on-surface font-body-md text-body-md cursor-pointer group">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded text-secondary accent-secondary focus:ring-0 cursor-pointer"
                  checked={Boolean(page.values["university:air"])}
                  onChange={(event) =>
                    page.setField("university:air", event.target.checked)
                  }
                  aria-label="University:Air"
                  name="university:air"
                />
                <span className="truncate group-hover:text-secondary transition-colors">
                  {"Air University"}
                </span>
              </label>
            </div>
          </div>
          <div className="space-y-space-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <label className="font-label-md text-label-md text-on-surface font-semibold">
                  {"Scholar Status"}
                </label>
                <div className="relative group cursor-pointer">
                  <Icon
                    name="help"
                    className="material-symbols-outlined text-[16px] text-outline hover:text-on-surface"
                  />
                  <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-1 hidden group-hover:flex flex-col w-48 p-2 rounded-lg bg-inverse-surface text-inverse-on-surface font-body-sm text-body-sm shadow-xl z-30 pointer-events-none">
                    {
                      " Classification is strictly benchmarked against cumulative indexed publications. "
                    }
                  </div>
                </div>
              </div>
              <span className="font-label-sm text-label-sm text-outline">
                {"Tiered"}
              </span>
            </div>
            <div className="space-y-2 pt-1">
              <label className="flex items-center justify-between p-2 rounded-lg bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded text-secondary accent-secondary cursor-pointer"
                    checked={Boolean(page.values["status:Novice"])}
                    onChange={(event) =>
                      page.setField("status:Novice", event.target.checked)
                    }
                    aria-label="Status:Novice"
                    name="status:Novice"
                  />
                  <span className="font-body-md text-body-md text-on-surface">
                    {"Novice"}
                  </span>
                </div>
                <span className="font-label-sm text-label-sm px-1.5 py-0.5 rounded bg-surface-container-lowest text-on-surface-variant font-medium">
                  {"0–9 pubs"}
                </span>
              </label>
              <label className="flex items-center justify-between p-2 rounded-lg bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded text-secondary accent-secondary cursor-pointer"
                    checked={Boolean(page.values["status:Senior"])}
                    onChange={(event) =>
                      page.setField("status:Senior", event.target.checked)
                    }
                    aria-label="Status:Senior"
                    name="status:Senior"
                  />
                  <span className="font-body-md text-body-md text-on-surface">
                    {"Senior"}
                  </span>
                </div>
                <span className="font-label-sm text-label-sm px-1.5 py-0.5 rounded bg-surface-container-lowest text-on-surface-variant font-medium">
                  {"10–49 pubs"}
                </span>
              </label>
              <label className="flex items-center justify-between p-2 rounded-lg bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded text-secondary accent-secondary cursor-pointer"
                    checked={Boolean(page.values["status:Expert"])}
                    onChange={(event) =>
                      page.setField("status:Expert", event.target.checked)
                    }
                    aria-label="Status:Expert"
                    name="status:Expert"
                  />
                  <span className="font-body-md text-body-md text-on-surface">
                    {"Expert"}
                  </span>
                </div>
                <span className="font-label-sm text-label-sm px-1.5 py-0.5 rounded bg-surface-container-lowest text-on-surface-variant font-medium">
                  {"50+ pubs"}
                </span>
              </label>
            </div>
          </div>
          <div className="space-y-space-xs">
            <label className="block font-label-md text-label-md text-on-surface font-semibold">
              {"H-index Range"}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <div className="relative">
                <input
                  placeholder="Min (0)"
                  type="number"
                  className="w-full px-3 py-2 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none"
                  value={page.values["hIndexMin"] ?? "0"}
                  onChange={(event) =>
                    page.setField("hIndexMin", event.target.value)
                  }
                  aria-label="Min (0)"
                  name="hIndexMin"
                />
                <span className="absolute right-2.5 top-2.5 font-label-sm text-label-sm text-outline">
                  {"MIN"}
                </span>
              </div>
              <div className="relative">
                <input
                  placeholder="Max (100)"
                  type="number"
                  className="w-full px-3 py-2 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none"
                  value={page.values["hIndexMax"] ?? "50"}
                  onChange={(event) =>
                    page.setField("hIndexMax", event.target.value)
                  }
                  aria-label="Max (100)"
                  name="hIndexMax"
                />
                <span className="absolute right-2.5 top-2.5 font-label-sm text-label-sm text-outline">
                  {"MAX"}
                </span>
              </div>
            </div>
          </div>
          <div className="space-y-space-xs">
            <label className="block font-label-md text-label-md text-on-surface font-semibold">
              {"Overall Citations"}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <div className="relative">
                <input
                  placeholder="Min"
                  type="number"
                  className="w-full px-3 py-2 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none"
                  value={page.values["citationsMin"] ?? "0"}
                  onChange={(event) =>
                    page.setField("citationsMin", event.target.value)
                  }
                  aria-label="Min"
                  name="citationsMin"
                />
                <span className="absolute right-2.5 top-2.5 font-label-sm text-label-sm text-outline">
                  {"MIN"}
                </span>
              </div>
              <div className="relative">
                <input
                  placeholder="Max"
                  type="number"
                  className="w-full px-3 py-2 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none"
                  value={page.values["citationsMax"] ?? "5000"}
                  onChange={(event) =>
                    page.setField("citationsMax", event.target.value)
                  }
                  aria-label="Max"
                  name="citationsMax"
                />
                <span className="absolute right-2.5 top-2.5 font-label-sm text-label-sm text-outline">
                  {"MAX"}
                </span>
              </div>
            </div>
          </div>
          <div className="space-y-space-xs">
            <label className="block font-label-md text-label-md text-on-surface font-semibold">
              {"Publication Count"}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <div className="relative">
                <input
                  placeholder="Min"
                  type="number"
                  className="w-full px-3 py-2 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none"
                  value={page.values["publicationsMin"] ?? "0"}
                  onChange={(event) =>
                    page.setField("publicationsMin", event.target.value)
                  }
                  aria-label="Min"
                  name="publicationsMin"
                />
                <span className="absolute right-2.5 top-2.5 font-label-sm text-label-sm text-outline">
                  {"MIN"}
                </span>
              </div>
              <div className="relative">
                <input
                  placeholder="Max"
                  type="number"
                  className="w-full px-3 py-2 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none"
                  value={page.values["publicationsMax"] ?? "250"}
                  onChange={(event) =>
                    page.setField("publicationsMax", event.target.value)
                  }
                  aria-label="Max"
                  name="publicationsMax"
                />
                <span className="absolute right-2.5 top-2.5 font-label-sm text-label-sm text-outline">
                  {"MAX"}
                </span>
              </div>
            </div>
          </div>
          <div className="pt-space-xs space-y-2">
            <button
              className="w-full py-2.5 rounded-lg bg-secondary text-on-secondary font-title-md text-title-md hover:brightness-105 active:scale-[0.99] transition-all shadow-sm"
              type="button"
              onClick={() => page.act("search")}
            >
              {" Apply Filters "}
            </button>
            <button
              className="w-full py-2 rounded-lg bg-surface-container-low text-on-surface-variant font-label-md text-label-md hover:bg-surface-container hover:text-on-surface transition-colors"
              type="button"
              onClick={() => page.reset()}
            >
              {" Clear All Filters "}
            </button>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm space-y-space-sm">
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">
              {"Scholar Distribution"}
            </span>
            <Icon
              name="monitoring"
              className="material-symbols-outlined text-[16px] text-outline"
            />
          </div>
          <div className="space-y-2">
            <div>
              <div className="flex justify-between font-label-sm text-label-sm text-on-surface mb-1">
                <span>{"Novice (0–9)"}</span>
                <span className="font-semibold">{"25% (1)"}</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-surface-container-high overflow-hidden">
                <div
                  className="h-full bg-on-tertiary-container rounded-full"
                  style={{ width: "25%" }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between font-label-sm text-label-sm text-on-surface mb-1">
                <span>{"Senior (10–49)"}</span>
                <span className="font-semibold">{"50% (2)"}</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-surface-container-high overflow-hidden">
                <div
                  className="h-full bg-secondary rounded-full"
                  style={{ width: "50%" }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between font-label-sm text-label-sm text-on-surface mb-1">
                <span>{"Expert (50+)"}</span>
                <span className="font-semibold">{"25% (1)"}</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-surface-container-high overflow-hidden">
                <div
                  className="h-full bg-primary-container rounded-full"
                  style={{ width: "25%" }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </aside>
      <section className="lg:col-span-8 xl:col-span-9 space-y-space-md">
        <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm space-y-space-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-sm">
            <div className="flex items-center gap-space-sm">
              <h2 className="font-headline-sm text-headline-sm text-primary">
                {"Scholar Results"}
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-md text-label-md font-semibold">
                {`${page.count("researchers")} scholars found`}
              </span>
            </div>
            <div className="flex items-center gap-space-sm w-full sm:w-auto justify-between sm:justify-end">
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
                <button
                  aria-label="Grid view"
                  className="p-1.5 rounded bg-surface-container-lowest text-secondary shadow-sm"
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
                  className="p-1.5 rounded text-on-surface-variant hover:text-on-surface transition-colors"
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
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="font-label-sm text-label-sm text-outline mr-1">
              {"Active Criteria:"}
            </span>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
              <span>{"Status: All Tiers"}</span>
              <button
                aria-label="Close"
                className="hover:text-error transition-colors flex items-center"
                type="button"
                onClick={() => page.closeDialog()}
              >
                <Icon
                  name="close"
                  className="material-symbols-outlined text-[14px]"
                />
              </button>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
              <span>{"Universities: 4 selected"}</span>
              <button
                aria-label="Close"
                className="hover:text-error transition-colors flex items-center"
                type="button"
                onClick={() => page.closeDialog()}
              >
                <Icon
                  name="close"
                  className="material-symbols-outlined text-[14px]"
                />
              </button>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
              <span>{"H-index: 0–50"}</span>
              <button
                aria-label="Close"
                className="hover:text-error transition-colors flex items-center"
                type="button"
                onClick={() => page.closeDialog()}
              >
                <Icon
                  name="close"
                  className="material-symbols-outlined text-[14px]"
                />
              </button>
            </div>
            <button
              className="font-label-sm text-label-sm text-secondary hover:underline pl-1"
              type="button"
              onClick={() => page.reset()}
            >
              {" Clear all "}
            </button>
          </div>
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
