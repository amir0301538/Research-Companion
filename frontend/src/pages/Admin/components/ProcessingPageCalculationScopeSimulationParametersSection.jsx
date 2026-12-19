import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function CalculationScopeSimulationParametersSection() {
  const page = usePage();
  return (
    <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm mb-space-xl">
      <div className="flex items-center justify-between mb-space-md">
        <div className="flex items-center gap-2">
          <Icon
            name="tune"
            className="material-symbols-outlined text-[20px] text-secondary"
          />
          <h3 className="font-title-md text-title-md text-primary">
            {"Calculation Scope & Simulation Parameters"}
          </h3>
        </div>
        <span className="font-label-sm text-label-sm text-on-surface-variant">
          {"Default Window: 2018 – 2024"}
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
        <div className="flex flex-col gap-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant">
            {"Target Research Area"}
          </label>
          <div className="relative">
            <select
              className="w-full h-10 px-3 pr-8 rounded-lg bg-surface text-on-surface font-body-md text-body-md focus:outline-none appearance-none cursor-pointer"
              value={page.values["field-1"] ?? "All 10 Cataloged Disciplines"}
              onChange={(event) => page.setField("field-1", event.target.value)}
              aria-label="Field 1"
              name="field-1"
            >
              <option value="All 10 Cataloged Disciplines">
                {"All 10 Cataloged Disciplines"}
              </option>
              <option value="Human-Computer Interaction (HCI)">
                {"Human-Computer Interaction (HCI)"}
              </option>
              <option value="Deep Learning & Neuro-AI">
                {"Deep Learning & Neuro-AI"}
              </option>
              <option value="Quantum Information Systems">
                {"Quantum Information Systems"}
              </option>
              <option value="Computational Social Science">
                {"Computational Social Science"}
              </option>
              <option value="Autonomous Robotics">
                {"Autonomous Robotics"}
              </option>
              <option value="Biomedical Informatics">
                {"Biomedical Informatics"}
              </option>
              <option value="Distributed Cryptography">
                {"Distributed Cryptography"}
              </option>
              <option value="Sustainable Environmental Tech">
                {"Sustainable Environmental Tech"}
              </option>
              <option value="Cognitive Systems Architecture">
                {"Cognitive Systems Architecture"}
              </option>
            </select>
            <Icon
              name="arrow_drop_down"
              className="material-symbols-outlined absolute right-2.5 top-2.5 text-on-surface-variant pointer-events-none text-[20px]"
            />
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant">
            {"Target Scholar"}
          </label>
          <div className="relative">
            <select
              className="w-full h-10 px-3 pr-8 rounded-lg bg-surface text-on-surface font-body-md text-body-md focus:outline-none appearance-none cursor-pointer"
              value={page.values["field-2"] ?? "Entire Faculty Catalog (385)"}
              onChange={(event) => page.setField("field-2", event.target.value)}
              aria-label="Field 2"
              name="field-2"
            >
              <option value="Entire Faculty Catalog (385)">
                {"Entire Faculty Catalog (385)"}
              </option>
              <option value="Dr. Jane Mercer (Computer Science)">
                {"Dr. Jane Mercer (Computer Science)"}
              </option>
              <option value="Dr. Marcus Vance (Robotics)">
                {"Dr. Marcus Vance (Robotics)"}
              </option>
              <option value="Prof. Elena Rostova (Information Theory)">
                {"Prof. Elena Rostova (Information Theory)"}
              </option>
              <option value="Dr. Kenji Takahashi (Bio-Systems)">
                {"Dr. Kenji Takahashi (Bio-Systems)"}
              </option>
            </select>
            <Icon
              name="arrow_drop_down"
              className="material-symbols-outlined absolute right-2.5 top-2.5 text-on-surface-variant pointer-events-none text-[20px]"
            />
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant">
            {"University / HEI Filter"}
          </label>
          <div className="relative">
            <select
              className="w-full h-10 px-3 pr-8 rounded-lg bg-surface text-on-surface font-body-md text-body-md focus:outline-none appearance-none cursor-pointer"
              value={
                page.values["field-3"] ?? "All Institutional Affiliations (42)"
              }
              onChange={(event) => page.setField("field-3", event.target.value)}
              aria-label="Field 3"
              name="field-3"
            >
              <option value="All Institutional Affiliations (42)">
                {"All Institutional Affiliations (42)"}
              </option>
              <option value="Stanford University">
                {"Stanford University"}
              </option>
              <option value="Massachusetts Institute of Technology">
                {"Massachusetts Institute of Technology"}
              </option>
              <option value="Oxford University">{"Oxford University"}</option>
              <option value="ETH Zurich">{"ETH Zurich"}</option>
            </select>
            <Icon
              name="arrow_drop_down"
              className="material-symbols-outlined absolute right-2.5 top-2.5 text-on-surface-variant pointer-events-none text-[20px]"
            />
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant">
            {"Citation Horizon"}
          </label>
          <div className="relative">
            <select
              className="w-full h-10 px-3 pr-8 rounded-lg bg-surface text-on-surface font-body-md text-body-md focus:outline-none appearance-none cursor-pointer"
              value={
                page.values["field-4"] ?? "Recent 6-Year Window (2018–2024)"
              }
              onChange={(event) => page.setField("field-4", event.target.value)}
              aria-label="Field 4"
              name="field-4"
            >
              <option value="Recent 6-Year Window (2018–2024)">
                {"Recent 6-Year Window (2018–2024)"}
              </option>
              <option value="All Historical (Full Depth)">
                {"All Historical (Full Depth)"}
              </option>
              <option value="Trailing 36 Months (2021–2024)">
                {"Trailing 36 Months (2021–2024)"}
              </option>
            </select>
            <Icon
              name="arrow_drop_down"
              className="material-symbols-outlined absolute right-2.5 top-2.5 text-on-surface-variant pointer-events-none text-[20px]"
            />
          </div>
        </div>
      </div>
      <div className="flex items-center justify-end gap-space-sm mt-space-md pt-space-sm">
        <button
          className="px-3 py-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high font-label-md text-label-md transition-colors"
          type="button"
          onClick={() => page.reset()}
        >
          {" Reset Scope "}
        </button>
        <button
          className="px-4 py-1.5 rounded-lg bg-secondary text-on-secondary font-label-md text-label-md shadow-sm hover:opacity-95 transition-opacity"
          type="button"
          onClick={() => page.act("search")}
        >
          {" Apply Scope Parameters "}
        </button>
      </div>
    </div>
  );
}
