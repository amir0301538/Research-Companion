import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";

export default function CustomizeYourRecommendationsSection() {
  const page = usePage();
  return (
    <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm mb-space-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-space-md mb-space-md">
        <div>
          <h2 className="font-headline-sm text-headline-sm text-primary">
            {"Customize Your Recommendations"}
          </h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {
              "Select an academic field and the number of resources you would like to explore."
            }
          </p>
        </div>
        <div className="mt-2 sm:mt-0 flex items-center gap-2">
          <span className="inline-flex items-center px-2 py-1 rounded bg-surface-container-low font-label-sm text-label-sm text-outline">
            {"Deterministic Engine v2.4"}
          </span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-space-md mb-space-md">
        <div className="md:col-span-5 flex flex-col gap-1.5">
          <label
            htmlFor="select-area"
            className="font-label-md text-label-md text-primary font-semibold flex items-center gap-1.5"
          >
            <span>{"Target Research Area"}</span>
            <Icon
              name="help"
              title="Primary taxonomy alignment criterion"
              className="text-secondary text-[16px] material-symbols-outlined"
            />
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-secondary">
              <Icon
                name="psychology"
                className="material-symbols-outlined text-[20px]"
              />
            </div>
            <select
              id="select-area"
              className="w-full pl-10 pr-9 py-2.5 bg-surface-container-low rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:bg-surface-container-lowest focus:shadow-[0_0_0_2px_rgba(0,81,213,0.25)] cursor-pointer"
              value={page.values["area"] ?? "artificial-intelligence"}
              onChange={(event) => page.setField("area", event.target.value)}
              name="area"
            >
              <optgroup label="MY RESEARCH INTERESTS">
                <option value="artificial-intelligence">
                  {"Artificial Intelligence (Primary Interest)"}
                </option>
                <option value="robotics">{"Robotics"}</option>
                <option value="data-science">{"Data Science"}</option>
              </optgroup>
              <optgroup label="ALL RESEARCH AREAS (10 disciplines available)">
                <option value="bioinformatics">{"Bioinformatics"}</option>
                <option value="computer-systems-architecture">
                  {"Computer Systems & Architecture"}
                </option>
                <option value="cybersecurity-cryptography">
                  {"Cybersecurity & Cryptography"}
                </option>
                <option value="human-computer-interaction">
                  {"Human-Computer Interaction"}
                </option>
                <option value="natural-language-processing">
                  {"Natural Language Processing"}
                </option>
                <option value="quantum-computing">{"Quantum Computing"}</option>
                <option value="sustainable-computing-energy-systems">
                  {"Sustainable Computing & Energy Systems"}
                </option>
              </optgroup>
            </select>
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-outline">
              <Icon
                name="expand_more"
                className="material-symbols-outlined text-[20px]"
              />
            </div>
          </div>
        </div>
        <div className="md:col-span-3 flex flex-col gap-1.5">
          <label
            htmlFor="select-limit"
            className="font-label-md text-label-md text-primary font-semibold"
          >
            {"Result Limit"}
          </label>
          <div className="relative">
            <select
              id="select-limit"
              className="w-full px-3 py-2.5 bg-surface-container-low rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:bg-surface-container-lowest focus:shadow-[0_0_0_2px_rgba(0,81,213,0.25)] cursor-pointer"
              value={page.values["limit"] ?? "10"}
              onChange={(event) => page.setField("limit", event.target.value)}
              name="limit"
            >
              <option value="5">{"Top 5 Resources"}</option>
              <option value="10">{"Top 10 (Standard)"}</option>
              <option value="all">{"All Eligible Resources"}</option>
            </select>
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-outline">
              <Icon
                name="expand_more"
                className="material-symbols-outlined text-[20px]"
              />
            </div>
          </div>
        </div>
        <div className="md:col-span-4 flex flex-col gap-1.5">
          <label className="font-label-md text-label-md text-primary font-semibold">
            {"Generation Scope"}
          </label>
          <div className="h-10 px-3 bg-surface-container-low rounded-lg flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm">
            <span className="flex items-center gap-1.5 truncate">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              {" Current Dataset (4 HEIs, 178 Pubs, 4 Scholars) "}
            </span>
            <Icon
              name="fact_check"
              className="material-symbols-outlined text-[16px] text-outline"
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md pt-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider mr-1">
            {"Saved Interests:"}
          </span>
          <button
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-sm transition-transform active:scale-95"
            type="button"
            onClick={() =>
              page.act("demo", { label: "check Artificial Intelligence" })
            }
          >
            <Icon
              name="check"
              className="material-symbols-outlined text-[16px]"
            />
            <span>{"Artificial Intelligence"}</span>
          </button>
          <button
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md transition-colors"
            type="button"
            onClick={() => page.go("/research-areas/robotics")}
          >
            <span>{"Robotics"}</span>
          </button>
          <button
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md transition-colors"
            type="button"
            onClick={() => page.go("/research-areas/data-science")}
          >
            <span>{"Data Science"}</span>
          </button>
          <Link
            to="/interests"
            className="inline-flex items-center gap-1 text-secondary hover:text-primary font-label-md text-label-md ml-1 transition-colors"
          >
            <span>{"Manage Interests"}</span>
            <Icon
              name="arrow_forward"
              className="material-symbols-outlined text-[16px]"
            />
          </Link>
        </div>
        <div className="flex items-center gap-space-sm flex-shrink-0">
          <button
            id="btn-reset"
            className="px-4 py-2 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface font-title-md text-title-md transition-colors"
            type="button"
            onClick={() => page.reset()}
          >
            {" Reset Selection "}
          </button>
          <button
            id="btn-generate"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container shadow-sm transition-all font-title-md text-title-md"
            type="button"
            onClick={() => page.go("/recommendations")}
          >
            <Icon
              name="target"
              className="material-symbols-outlined text-[20px]"
            />
            <span>{"Generate Recommendations"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
