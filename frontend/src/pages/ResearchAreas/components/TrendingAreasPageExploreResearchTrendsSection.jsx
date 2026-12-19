import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function ExploreResearchTrendsSection() {
  const page = usePage();
  return (
    <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm space-y-space-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon
            name="tune"
            className="material-symbols-outlined text-[20px] text-secondary"
          />
          <h3 className="font-title-md text-title-md text-on-surface">
            {"Explore Research Trends"}
          </h3>
        </div>
        <span className="font-label-sm text-label-sm text-on-surface-variant">
          {"Real-time parameters"}
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-md">
        <div className="space-y-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant">
            {"Research Area"}
          </label>
          <div className="relative">
            <select
              className="w-full h-10 pl-3 pr-8 rounded-lg bg-surface-container-low font-body-md text-body-md text-on-surface focus:outline-none cursor-pointer appearance-none"
              value={page.values["area"] ?? ""}
              onChange={(event) => page.setField("area", event.target.value)}
              aria-label="Area"
              name="area"
            >
              <option value="">{"All Research Areas (10 available)"}</option>
              <option value="artificial-intelligence">
                {"Artificial Intelligence"}
              </option>
              <option value="cyber-security">{"Cyber Security"}</option>
              <option value="data-science">{"Data Science"}</option>
              <option value="robotics">{"Robotics"}</option>
              <option value="quantum-computing">{"Quantum Computing"}</option>
              <option value="bioinformatics">{"Bioinformatics"}</option>
            </select>
            <Icon
              name="expand_more"
              className="material-symbols-outlined absolute right-2.5 top-2.5 text-[18px] text-outline pointer-events-none"
            />
          </div>
        </div>
        <div className="space-y-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant">
            {"Higher Education Institution"}
          </label>
          <div className="relative">
            <select
              className="w-full h-10 pl-3 pr-8 rounded-lg bg-surface-container-low font-body-md text-body-md text-on-surface focus:outline-none cursor-pointer appearance-none"
              value={page.values["university"] ?? ""}
              onChange={(event) =>
                page.setField("university", event.target.value)
              }
              aria-label="University"
              name="university"
            >
              <option value="">{"All Universities (4 institutions)"}</option>
              <option value="hamdard">{"Hamdard University"}</option>
              <option value="riphah">
                {"Riphah International University"}
              </option>
              <option value="nust">{"NUST"}</option>
              <option value="air">{"Air University"}</option>
            </select>
            <Icon
              name="expand_more"
              className="material-symbols-outlined absolute right-2.5 top-2.5 text-[18px] text-outline pointer-events-none"
            />
          </div>
        </div>
        <div className="space-y-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant">
            {"Start Year"}
          </label>
          <div className="relative">
            <select
              className="w-full h-10 pl-3 pr-8 rounded-lg bg-surface-container-low font-body-md text-body-md text-on-surface focus:outline-none cursor-pointer appearance-none"
              value={page.values["field-1"] ?? "2018"}
              onChange={(event) => page.setField("field-1", event.target.value)}
              aria-label="Field 1"
              name="field-1"
            >
              <option value="2018">{"2018"}</option>
              <option value="2019">{"2019"}</option>
              <option value="2020">{"2020"}</option>
              <option value="2021">{"2021"}</option>
              <option value="2022">{"2022"}</option>
            </select>
            <Icon
              name="calendar_today"
              className="material-symbols-outlined absolute right-2.5 top-2.5 text-[18px] text-outline pointer-events-none"
            />
          </div>
        </div>
        <div className="space-y-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant">
            {"End Year"}
          </label>
          <div className="relative">
            <select
              className="w-full h-10 pl-3 pr-8 rounded-lg bg-surface-container-low font-body-md text-body-md text-on-surface focus:outline-none cursor-pointer appearance-none"
              value={page.values["field-2"] ?? "2024"}
              onChange={(event) => page.setField("field-2", event.target.value)}
              aria-label="Field 2"
              name="field-2"
            >
              <option value="2024">{"2024"}</option>
              <option value="2025">{"2025"}</option>
              <option value="2026">{"2026"}</option>
            </select>
            <Icon
              name="calendar_today"
              className="material-symbols-outlined absolute right-2.5 top-2.5 text-[18px] text-outline pointer-events-none"
            />
          </div>
        </div>
        <div className="space-y-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant">
            {"Comparison Window"}
          </label>
          <div className="relative">
            <select
              className="w-full h-10 pl-3 pr-8 rounded-lg bg-surface-container-low font-body-md text-body-md text-on-surface focus:outline-none cursor-pointer appearance-none"
              value={page.values["field-3"] ?? "Year-over-Year (YoY)"}
              onChange={(event) => page.setField("field-3", event.target.value)}
              aria-label="Field 3"
              name="field-3"
            >
              <option value="Year-over-Year (YoY)">
                {"Year-over-Year (YoY)"}
              </option>
              <option value="3-Year Rolling Average">
                {"3-Year Rolling Average"}
              </option>
              <option value="Custom Comparison Windows">
                {"Custom Comparison Windows"}
              </option>
            </select>
            <Icon
              name="date_range"
              className="material-symbols-outlined absolute right-2.5 top-2.5 text-[18px] text-outline pointer-events-none"
            />
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-space-sm pt-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-label-sm text-label-sm text-outline">
            {"Active Filters:"}
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-container text-on-surface font-label-sm text-label-sm">
            <span>{"Area: All Research Areas"}</span>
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
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-container text-on-surface font-label-sm text-label-sm">
            <span>{"Period: 2018–2024"}</span>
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
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-container text-on-surface font-label-sm text-label-sm">
            <span>{"HEIs: All 4 represented"}</span>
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
        </div>
        <div className="flex items-center gap-space-sm">
          <button
            className="px-4 py-2 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface-variant font-label-md text-label-md transition-colors"
            type="button"
            onClick={() => page.reset()}
          >
            {" Reset Filters "}
          </button>
          <button
            className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-secondary text-on-secondary font-title-md text-title-md shadow-sm hover:opacity-95 transition-opacity"
            type="button"
            onClick={() =>
              page.act("demo", { label: "trending_up View Trends" })
            }
          >
            <Icon
              name="trending_up"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{"View Trends"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
