import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function Section3Section() {
  const page = usePage();
  return (
    <div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm mb-space-lg flex flex-col gap-space-md">
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-space-md justify-between">
        <div className="relative flex-1 min-w-[280px]">
          <Icon
            name="search"
            className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]"
          />
          <input
            placeholder="Search affected academic records by title, author, DOI, or key..."
            type="text"
            className="w-full h-10 pl-10 pr-4 bg-surface rounded-lg border border-outline-variant/40 text-on-surface placeholder:text-on-surface-variant font-body-md text-body-md focus:outline-none focus:border-secondary transition-all"
            value={page.values["q"] ?? ""}
            onChange={(event) => page.setField("q", event.target.value)}
            aria-label="Search affected academic records by title, author, DOI, or key..."
            name="q"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <select
              className="appearance-none h-10 pl-3 pr-8 rounded-lg bg-surface border border-outline-variant/40 text-on-surface font-body-md text-body-md focus:outline-none focus:border-secondary text-sm"
              value={page.values["field-1"] ?? "All Record Types"}
              onChange={(event) => page.setField("field-1", event.target.value)}
              aria-label="Field 1"
              name="field-1"
            >
              <option value="All Record Types">{"All Record Types"}</option>
              <option value="Publications (178)">{"Publications (178)"}</option>
              <option value="Scholars (4)">{"Scholars (4)"}</option>
              <option value="HEIs / Universities (4)">
                {"HEIs / Universities (4)"}
              </option>
              <option value="Research Areas (1)">{"Research Areas (1)"}</option>
            </select>
            <Icon
              name="expand_more"
              className="material-symbols-outlined pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]"
            />
          </div>
          <div className="relative">
            <select
              className="appearance-none h-10 pl-3 pr-8 rounded-lg bg-surface border border-outline-variant/40 text-on-surface font-body-md text-body-md focus:outline-none focus:border-secondary text-sm"
              value={page.values["field-2"] ?? "All Issue Types"}
              onChange={(event) => page.setField("field-2", event.target.value)}
              aria-label="Field 2"
              name="field-2"
            >
              <option value="All Issue Types">{"All Issue Types"}</option>
              <option value="Missing Citations">{"Missing Citations"}</option>
              <option value="Missing Venues">{"Missing Venues"}</option>
              <option value="Missing Publication Year">
                {"Missing Publication Year"}
              </option>
              <option value="Future Year Anomaly (2027)">
                {"Future Year Anomaly (2027)"}
              </option>
              <option value="Compound Area String">
                {"Compound Area String"}
              </option>
            </select>
            <Icon
              name="expand_more"
              className="material-symbols-outlined pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]"
            />
          </div>
          <div className="relative">
            <select
              className="appearance-none h-10 pl-3 pr-8 rounded-lg bg-surface border border-outline-variant/40 text-on-surface font-body-md text-body-md focus:outline-none focus:border-secondary text-sm"
              value={page.values["researcher"] ?? ""}
              onChange={(event) =>
                page.setField("researcher", event.target.value)
              }
              aria-label="Researcher"
              name="researcher"
            >
              <option value="">{"All Scholars (4)"}</option>
              <option value="dr-jane-mercer">{"Dr. Jane Mercer"}</option>
              <option value="prof-aris-thorne">{"Prof. Aris Thorne"}</option>
              <option value="dr-elena-rostova">{"Dr. Elena Rostova"}</option>
              <option value="prof-kwabena-mensah">
                {"Prof. Kwabena Mensah"}
              </option>
            </select>
            <Icon
              name="expand_more"
              className="material-symbols-outlined pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]"
            />
          </div>
          <div className="relative">
            <select
              className="appearance-none h-10 pl-3 pr-8 rounded-lg bg-surface border border-outline-variant/40 text-on-surface font-body-md text-body-md focus:outline-none focus:border-secondary text-sm"
              value={page.values["university"] ?? ""}
              onChange={(event) =>
                page.setField("university", event.target.value)
              }
              aria-label="University"
              name="university"
            >
              <option value="">{"All Universities (4)"}</option>
              <option value="eth-zurich">{"ETH Zurich"}</option>
              <option value="imperial-college-london">
                {"Imperial College London"}
              </option>
              <option value="mit-computer-science-lab">
                {"MIT Computer Science Lab"}
              </option>
              <option value="national-univ-of-singapore">
                {"National Univ. of Singapore"}
              </option>
            </select>
            <Icon
              name="expand_more"
              className="material-symbols-outlined pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]"
            />
          </div>
          <div className="relative">
            <select
              className="appearance-none h-10 pl-3 pr-8 rounded-lg bg-surface border border-outline-variant/40 text-on-surface font-body-md text-body-md focus:outline-none focus:border-secondary text-sm font-medium"
              value={page.values["field-3"] ?? "Status: Needs Review"}
              onChange={(event) => page.setField("field-3", event.target.value)}
              aria-label="Field 3"
              name="field-3"
            >
              <option value="Status: Needs Review">
                {"Status: Needs Review"}
              </option>
              <option value="Status: In Review">{"Status: In Review"}</option>
              <option value="Status: Verified">{"Status: Verified"}</option>
            </select>
            <Icon
              name="expand_more"
              className="material-symbols-outlined pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]"
            />
          </div>
          <button
            title="Clear Filters"
            className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
            type="button"
            onClick={() => page.act("demo", { label: "filter_alt_off" })}
            aria-label="Clear Filters"
          >
            <Icon
              name="filter_alt_off"
              className="material-symbols-outlined text-[20px]"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
