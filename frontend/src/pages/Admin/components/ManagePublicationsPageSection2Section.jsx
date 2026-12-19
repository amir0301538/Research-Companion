import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function Section2Section() {
  const page = usePage();
  return (
    <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm mb-space-lg">
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-space-md mb-space-md">
        <div className="relative flex-1">
          <Icon
            name="search"
            className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]"
          />
          <input
            placeholder="Search publications by title, abstract keyword, or DOI..."
            type="text"
            className="w-full h-11 pl-11 pr-space-md rounded-xl bg-surface text-on-surface placeholder:text-on-surface-variant font-body-md text-body-md outline-none focus:bg-surface-container-lowest focus:shadow-md transition-all"
            value={page.values["q"] ?? ""}
            onChange={(event) => page.setField("q", event.target.value)}
            aria-label="Search publications by title, abstract keyword, or DOI..."
            name="q"
          />
        </div>
        <div className="flex items-center gap-space-sm shrink-0">
          <button
            className="h-11 px-space-md rounded-xl bg-secondary text-on-secondary font-label-md text-label-md shadow-sm hover:brightness-110 flex items-center gap-2 transition-all"
            type="button"
            onClick={() => page.act("search")}
          >
            <Icon
              name="filter_list"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{"Apply Filters"}</span>
          </button>
          <button
            className="h-11 px-space-md rounded-xl bg-surface-container text-on-surface-variant hover:text-on-surface font-label-md text-label-md flex items-center gap-1.5 transition-colors"
            type="button"
            onClick={() => page.reset()}
          >
            <Icon
              name="restart_alt"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{"Clear All"}</span>
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md pt-space-xs">
        <div className="space-y-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant uppercase">
            {"Associated Scholar"}
          </label>
          <div className="relative">
            <select
              className="w-full h-10 px-3 pr-8 rounded-lg bg-surface text-on-surface font-body-md text-body-md appearance-none outline-none focus:bg-surface-container-lowest cursor-pointer"
              value={page.values["researcher"] ?? ""}
              onChange={(event) =>
                page.setField("researcher", event.target.value)
              }
              aria-label="Researcher"
              name="researcher"
            >
              <option value="">{"All Scholars (178 records)"}</option>
              <option value="umar-khan">
                {"Prof. Dr. Umar Shahbaz Khan (Hamdard)"}
              </option>
              <option value="sajid-qureshi">
                {"Dr. Muhammad Sajid Qureshi (Riphah)"}
              </option>
              <option value="takreem-haider">{"Takreem Haider (NUST)"}</option>
              <option value="mansoor-khan">
                {"Dr Mansoor Ahmed Khan (Air Univ)"}
              </option>
            </select>
            <Icon
              name="expand_more"
              className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px] pointer-events-none"
            />
          </div>
        </div>
        <div className="space-y-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant uppercase">
            {"University"}
          </label>
          <div className="relative">
            <select
              className="w-full h-10 px-3 pr-8 rounded-lg bg-surface text-on-surface font-body-md text-body-md appearance-none outline-none focus:bg-surface-container-lowest cursor-pointer"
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
              <option value="air">{"Air University Islamabad"}</option>
            </select>
            <Icon
              name="expand_more"
              className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px] pointer-events-none"
            />
          </div>
        </div>
        <div className="space-y-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant uppercase">
            {"Research Area Assignment"}
          </label>
          <div className="relative">
            <select
              className="w-full h-10 px-3 pr-8 rounded-lg bg-surface text-on-surface font-body-md text-body-md appearance-none outline-none focus:bg-surface-container-lowest cursor-pointer"
              value={page.values["area"] ?? "not-assigned-178-records"}
              onChange={(event) => page.setField("area", event.target.value)}
              aria-label="Area"
              name="area"
            >
              <option value="">{"All Research Areas"}</option>
              <option value="not-assigned-178-records">
                {"Not Assigned (178 records)"}
              </option>
              <option value="artificial-intelligence">
                {"Artificial Intelligence & Robotics"}
              </option>
              <option value="edge-computing-distributed-systems">
                {"Edge Computing & Distributed Systems"}
              </option>
              <option value="microgrid-renewable-systems">
                {"Microgrid Renewable Systems"}
              </option>
            </select>
            <Icon
              name="expand_more"
              className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px] pointer-events-none"
            />
          </div>
        </div>
        <div className="space-y-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant uppercase">
            {"Data Quality Filter"}
          </label>
          <div className="relative">
            <select
              className="w-full h-10 px-3 pr-8 rounded-lg bg-surface text-on-surface font-body-md text-body-md appearance-none outline-none focus:bg-surface-container-lowest cursor-pointer"
              value={page.values["field-1"] ?? "All Records"}
              onChange={(event) => page.setField("field-1", event.target.value)}
              aria-label="Field 1"
              name="field-1"
            >
              <option value="All Records">{"All Records"}</option>
              <option value="Missing Citations (42)">
                {"Missing Citations (42)"}
              </option>
              <option value="Missing Venue (8)">{"Missing Venue (8)"}</option>
              <option value="Missing Year (1)">{"Missing Year (1)"}</option>
              <option value="Future Year Review [2027] (4)">
                {"Future Year Review [2027] (4)"}
              </option>
              <option value="Unclassified Taxonomy (178)">
                {"Unclassified Taxonomy (178)"}
              </option>
            </select>
            <Icon
              name="expand_more"
              className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px] pointer-events-none"
            />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md mt-space-md pt-space-md">
        <div className="space-y-2">
          <label className="font-label-sm text-label-sm text-on-surface-variant uppercase">
            {"Publication Year Range"}
          </label>
          <div className="flex items-center gap-2">
            <input
              placeholder="2010"
              type="number"
              className="w-24 h-9 px-2 rounded-lg bg-surface text-on-surface font-body-md text-body-md outline-none"
              value={page.values["field-2"] ?? "2015"}
              onChange={(event) => page.setField("field-2", event.target.value)}
              aria-label="2010"
              name="field-2"
            />
            <span className="text-on-surface-variant text-sm">{"—"}</span>
            <input
              placeholder="2027"
              type="number"
              className="w-24 h-9 px-2 rounded-lg bg-surface text-on-surface font-body-md text-body-md outline-none"
              value={page.values["field-3"] ?? "2027"}
              onChange={(event) => page.setField("field-3", event.target.value)}
              aria-label="2027"
              name="field-3"
            />
          </div>
          <label className="flex items-center gap-2 cursor-pointer mt-1">
            <input
              type="checkbox"
              className="w-4 h-4 rounded bg-surface text-secondary focus:ring-0"
              checked={Boolean(page.values["field-4"])}
              onChange={(event) =>
                page.setField("field-4", event.target.checked)
              }
              aria-label="Field 4"
              name="field-4"
            />
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              {"Include Unknown / Missing Year (1)"}
            </span>
          </label>
        </div>
        <div className="space-y-2">
          <label className="font-label-sm text-label-sm text-on-surface-variant uppercase">
            {"Citations Range"}
          </label>
          <div className="flex items-center gap-2">
            <input
              placeholder="Min (0)"
              type="number"
              className="w-24 h-9 px-2 rounded-lg bg-surface text-on-surface font-body-md text-body-md outline-none"
              value={page.values["field-5"] ?? ""}
              onChange={(event) => page.setField("field-5", event.target.value)}
              aria-label="Min (0)"
              name="field-5"
            />
            <span className="text-on-surface-variant text-sm">{"—"}</span>
            <input
              placeholder="Max"
              type="number"
              className="w-24 h-9 px-2 rounded-lg bg-surface text-on-surface font-body-md text-body-md outline-none"
              value={page.values["field-6"] ?? ""}
              onChange={(event) => page.setField("field-6", event.target.value)}
              aria-label="Max"
              name="field-6"
            />
          </div>
          <label className="flex items-center gap-2 cursor-pointer mt-1">
            <input
              type="checkbox"
              className="w-4 h-4 rounded bg-surface text-secondary focus:ring-0"
              checked={Boolean(page.values["field-7"])}
              onChange={(event) =>
                page.setField("field-7", event.target.checked)
              }
              aria-label="Field 7"
              name="field-7"
            />
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              {"Include Missing Citation Metric (42)"}
            </span>
          </label>
        </div>
        <div className="space-y-2">
          <label className="font-label-sm text-label-sm text-on-surface-variant uppercase">
            {"Sort By"}
          </label>
          <div className="relative">
            <select
              className="w-full h-9 px-3 pr-8 rounded-lg bg-surface text-on-surface font-body-md text-body-md appearance-none outline-none"
              value={page.values["sort"] ?? "name"}
              onChange={(event) => page.setField("sort", event.target.value)}
              aria-label="Sort"
              name="sort"
            >
              <option value="name">{"Title (A → Z)"}</option>
              <option value="recent">{"Most Recent Publication Year"}</option>
              <option value="oldest">{"Oldest Publication Year"}</option>
              <option value="citations">{"Highest Citation Count"}</option>
              <option value="name">{"Data Quality Anomaly Priority"}</option>
            </select>
            <Icon
              name="sort"
              className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px] pointer-events-none"
            />
          </div>
          <div className="flex items-center gap-1.5 pt-1 text-on-surface-variant text-[12px]">
            <Icon
              name="tune"
              className="material-symbols-outlined text-[14px]"
            />
            <span>{"Sorting applied instantly"}</span>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 mt-space-md pt-space-md">
        <span className="font-label-sm text-label-sm text-on-surface-variant uppercase mr-1">
          {"Active Criteria (3):"}
        </span>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container text-on-surface font-label-md text-label-md">
          <span>{"Status: All Records"}</span>
          <button
            aria-label="Close"
            className="hover:text-error transition-colors"
            type="button"
            onClick={() => page.closeDialog()}
          >
            <Icon
              name="close"
              className="material-symbols-outlined text-[14px]"
            />
          </button>
        </span>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container text-on-surface font-label-md text-label-md">
          <span>{"Research Area: Not Assigned (178)"}</span>
          <button
            aria-label="Close"
            className="hover:text-error transition-colors"
            type="button"
            onClick={() => page.closeDialog()}
          >
            <Icon
              name="close"
              className="material-symbols-outlined text-[14px]"
            />
          </button>
        </span>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container text-on-surface font-label-md text-label-md">
          <span>{"Include Anomalous Dates"}</span>
          <button
            aria-label="Close"
            className="hover:text-error transition-colors"
            type="button"
            onClick={() => page.closeDialog()}
          >
            <Icon
              name="close"
              className="material-symbols-outlined text-[14px]"
            />
          </button>
        </span>
        <button
          className="text-secondary font-label-md text-label-md hover:underline ml-2"
          type="button"
          onClick={() => page.reset()}
        >
          {"Reset to Defaults"}
        </button>
      </div>
    </div>
  );
}
