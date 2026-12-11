import InterestPicker from "../../../components/forms/InterestPicker";
import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";

export default function WhatWouldYouLikeToExploreTodaySection() {
  const page = usePage();
  return (
    <section className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm mb-space-md">
        <div>
          <h3 className="font-title-md text-title-md text-primary">
            {"What would you like to explore today?"}
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {
              "Select an academic discipline to focus literature aggregation and author synthesis."
            }
          </p>
        </div>
        <Link
          to="/research-areas"
          className="text-secondary hover:text-secondary-container font-label-md text-label-md inline-flex items-center gap-1"
        >
          <span>{"Browse All Research Areas"}</span>
          <Icon
            name="open_in_new"
            className="material-symbols-outlined text-[16px]"
          />
        </Link>
      </div>
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-sm pb-space-md">
        <div className="relative flex-1">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-on-surface-variant">
            <Icon
              name="psychology"
              className="material-symbols-outlined text-[20px]"
            />
          </span>
          <select
            id="discovery-area-select"
            className="w-full h-11 pl-11 pr-10 bg-surface-container-low rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/40 transition-all cursor-pointer appearance-none"
            value={page.values["area"] ?? ""}
            onChange={(event) => page.setField("area", event.target.value)}
            name="area"
          >
            <option disabled value="">
              {"Choose a research area..."}
            </option>
            <option value="artificial-intelligence">
              {"Artificial Intelligence & Autonomous Systems"}
            </option>
            <option value="robotics">{"Robotics & Mechatronic Control"}</option>
            <option value="data-science">
              {"Data Science & Big Data Engineering"}
            </option>
            <option value="cyber-security">
              {"Cyber Security & Distributed Cryptography"}
            </option>
            <option value="natural-language-processing-llms">
              {"Natural Language Processing & LLMs"}
            </option>
            <option value="biomedical-informatics">
              {"Biomedical Informatics"}
            </option>
            <option value="quantum-computing-frameworks">
              {"Quantum Computing Frameworks"}
            </option>
            <option value="internet-of-things-embedded-sensor-nets">
              {"Internet of Things & Embedded Sensor Nets"}
            </option>
            <option value="human-computer-interaction">
              {"Human-Computer Interaction"}
            </option>
            <option value="computer-vision">
              {"Computer Vision & Pattern Recognition"}
            </option>
          </select>
          <span className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-outline">
            <Icon
              name="expand_more"
              className="material-symbols-outlined text-[20px]"
            />
          </span>
        </div>
        <button
          disabled={!page.values.area}
          id="discovery-submit-btn"
          className="h-11 px-6 rounded-lg bg-secondary text-white disabled:bg-surface-container-high disabled:text-outline disabled:cursor-not-allowed font-label-md text-label-md flex items-center justify-center gap-space-xs transition-all shadow-sm"
          type="button"
          onClick={() => page.go("/research-areas/" + page.values.area)}
        >
          <span>{"Explore Area"}</span>
          <Icon
            name="travel_explore"
            className="material-symbols-outlined text-[18px]"
          />
        </button>
      </div>
      <div className="pt-space-md flex flex-wrap items-center gap-space-sm bg-surface-container-low/50 p-space-md rounded-lg">
        <span className="text-label-sm text-outline uppercase">
          Your Research Interests:
        </span>
        <InterestPicker chipsOnly />
      </div>
    </section>
  );
}
