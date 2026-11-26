import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function CustomizeYourResearchAnalysisSection() {
  const page = usePage();
  return (
    <section className="bg-surface-container-lowest rounded-2xl shadow-sm p-space-lg mb-space-xl relative overflow-hidden">
      <div className="absolute -right-16 -top-16 w-64 h-64 bg-secondary/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md pb-space-md mb-space-lg">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
            <h2 className="font-headline-sm text-headline-sm text-primary">
              {"Customize Your Research Analysis"}
            </h2>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {
              " Filter academic research data to explore the scholars, institutions, research areas, and periods that matter to you. "
            }
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-low text-primary font-label-md text-label-md">
          <Icon
            name="database"
            className="material-symbols-outlined text-[16px] text-secondary"
          />
          <span className="font-semibold">{"Scope:"}</span>
          {" Entire Dataset (4 HEIs, 4 Scholars, 178 Pubs) "}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md mb-space-md">
        <div className="flex flex-col space-y-1.5">
          <label className="font-label-sm text-label-sm text-on-surface-variant font-semibold uppercase tracking-wider">
            {"Research Area"}
          </label>
          <div className="relative">
            <select
              className="w-full h-11 px-3.5 pr-9 bg-surface-container-low text-on-surface font-body-md text-body-md rounded-xl focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/20 outline-none transition-all appearance-none cursor-pointer"
              value={page.values["area"] ?? ""}
              onChange={(event) => page.setField("area", event.target.value)}
              aria-label="Area"
              name="area"
            >
              <option value="">{"All Research Areas (10 available)"}</option>
              <option value="not-assigned-178-publications">
                {"Not Assigned (178 publications)"}
              </option>
              <option disabled value="">
                {"──────────"}
              </option>
              <option value="engineering">
                {"Biomedical Engineering & Prosthetics"}
              </option>
              <option value="robotics">{"Control Systems & Robotics"}</option>
              <option value="computer-science-ml">
                {"Computer Science & ML"}
              </option>
              <option value="natural-language-processing">
                {"Natural Language Processing"}
              </option>
              <option value="embedded-sensor-systems">
                {"Embedded Sensor Systems"}
              </option>
            </select>
            <Icon
              name="unfold_more"
              className="material-symbols-outlined absolute right-3 top-3 pointer-events-none text-outline text-[20px]"
            />
          </div>
        </div>
        <div className="flex flex-col space-y-1.5">
          <label className="font-label-sm text-label-sm text-on-surface-variant font-semibold uppercase tracking-wider">
            {"Higher Education Institution"}
          </label>
          <div className="relative">
            <select
              className="w-full h-11 px-3.5 pr-9 bg-surface-container-low text-on-surface font-body-md text-body-md rounded-xl focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/20 outline-none transition-all appearance-none cursor-pointer"
              value={page.values["university"] ?? ""}
              onChange={(event) =>
                page.setField("university", event.target.value)
              }
              aria-label="University"
              name="university"
            >
              <option value="">{"All Universities (4 institutions)"}</option>
              <option value="hamdard">{"Hamdard University"}</option>
              <option value="nust">
                {"National University of Sciences and Technology (NUST)"}
              </option>
              <option value="air">{"Air University"}</option>
              <option value="riphah">
                {"Riphah International University"}
              </option>
            </select>
            <Icon
              name="unfold_more"
              className="material-symbols-outlined absolute right-3 top-3 pointer-events-none text-outline text-[20px]"
            />
          </div>
        </div>
        <div className="flex flex-col space-y-1.5">
          <label className="font-label-sm text-label-sm text-on-surface-variant font-semibold uppercase tracking-wider">
            {"Represented Scholar"}
          </label>
          <div className="relative">
            <select
              className="w-full h-11 px-3.5 pr-9 bg-surface-container-low text-on-surface font-body-md text-body-md rounded-xl focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/20 outline-none transition-all appearance-none cursor-pointer"
              value={page.values["researcher"] ?? ""}
              onChange={(event) =>
                page.setField("researcher", event.target.value)
              }
              aria-label="Researcher"
              name="researcher"
            >
              <option value="">{"All Scholars (4 profiles)"}</option>
              <option value="umar-khan">
                {"Prof. Dr. Umar Shahbaz Khan (145 pubs)"}
              </option>
              <option value="takreem-haider">
                {"Takreem Haider (17 pubs)"}
              </option>
              <option value="mansoor-khan">
                {"Dr Mansoor Ahmed Khan (13 pubs)"}
              </option>
              <option value="sajid-qureshi">
                {"Dr. Muhammad Sajid Qureshi (3 pubs)"}
              </option>
            </select>
            <Icon
              name="unfold_more"
              className="material-symbols-outlined absolute right-3 top-3 pointer-events-none text-outline text-[20px]"
            />
          </div>
        </div>
        <div className="flex flex-col space-y-1.5">
          <label className="font-label-sm text-label-sm text-on-surface-variant font-semibold uppercase tracking-wider">
            {"Publication Span"}
          </label>
          <div className="grid grid-cols-2 gap-2">
            <div className="relative">
              <select
                className="w-full h-11 pl-3 pr-7 bg-surface-container-low text-on-surface font-body-md text-body-md rounded-xl focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/20 outline-none appearance-none cursor-pointer"
                value={page.values["field-1"] ?? "1998 (Min)"}
                onChange={(event) =>
                  page.setField("field-1", event.target.value)
                }
                aria-label="Field 1"
                name="field-1"
              >
                <option value="1998 (Min)">{"1998 (Min)"}</option>
                <option value="2010">{"2010"}</option>
                <option value="2015">{"2015"}</option>
                <option value="2020">{"2020"}</option>
              </select>
              <Icon
                name="expand_more"
                className="material-symbols-outlined absolute right-2 top-3 pointer-events-none text-outline text-[18px]"
              />
            </div>
            <div className="relative">
              <select
                className="w-full h-11 pl-3 pr-7 bg-surface-container-low text-on-surface font-body-md text-body-md rounded-xl focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/20 outline-none appearance-none cursor-pointer"
                value={page.values["field-2"] ?? "2026 (Max)"}
                onChange={(event) =>
                  page.setField("field-2", event.target.value)
                }
                aria-label="Field 2"
                name="field-2"
              >
                <option value="2026 (Max)">{"2026 (Max)"}</option>
                <option value="2024">{"2024"}</option>
                <option value="2023">{"2023"}</option>
                <option value="2022">{"2022"}</option>
              </select>
              <Icon
                name="expand_more"
                className="material-symbols-outlined absolute right-2 top-3 pointer-events-none text-outline text-[18px]"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col md:flex-row md:items-center justify-between pt-space-sm gap-space-md">
        <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            className="w-4 h-4 rounded text-secondary bg-surface-container focus:ring-secondary focus:ring-2 transition-all cursor-pointer"
            checked={Boolean(page.values["field-3"])}
            onChange={(event) => page.setField("field-3", event.target.checked)}
            aria-label="Field 3"
            name="field-3"
          />
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {
              " Include records with unknown publication year in non-time-based metrics "
            }
          </span>
        </label>
        <div className="flex items-center gap-space-xs self-end md:self-auto">
          <button
            className="px-space-md py-2 rounded-xl bg-transparent text-on-surface-variant hover:text-error hover:bg-error-container/30 font-label-md text-label-md transition-colors"
            type="button"
            onClick={() => page.reset()}
          >
            {" Clear All "}
          </button>
          <button
            className="px-space-md py-2 rounded-xl bg-surface-container-low text-on-surface hover:bg-surface-container font-label-md text-label-md transition-colors"
            type="button"
            onClick={() => page.reset()}
          >
            {" Reset Filters "}
          </button>
          <button
            className="px-space-md py-2 rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-md text-label-md shadow-sm transition-all flex items-center gap-1.5"
            type="button"
            onClick={() => page.act("search")}
          >
            <Icon
              name="filter_alt"
              className="material-symbols-outlined text-[18px]"
            />
            {" Apply Filters "}
          </button>
        </div>
      </div>
    </section>
  );
}
