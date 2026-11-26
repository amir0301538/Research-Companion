import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import RelatedRecords from "../../../components/cards/RelatedRecords";
import { usePage } from "../../../hooks/PageContext";
import { formatNumber } from "../../../utils/format";

export default function UniversityResearchOverviewSection() {
  const page = usePage();
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
      <div className="lg:col-span-8 flex flex-col gap-space-lg">
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
          <div className="flex items-center justify-between mb-space-md">
            <div className="flex items-center gap-space-sm">
              <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
                <Icon
                  name="fact_check"
                  className="material-symbols-outlined text-[20px]"
                />
              </div>
              <div>
                <h2 className="font-headline-sm text-headline-sm text-primary">
                  {page.entityText("University Research Overview")}
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {page.entityText(
                    "Structured institutional summary from verified catalog records",
                  )}
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded bg-surface-container text-on-surface-variant font-mono text-body-sm">
              {page.entityText(" Schema v2.4 ")}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm bg-surface-container-low p-space-md rounded-xl">
            <div className="flex flex-col p-2.5 rounded-lg bg-surface-container-lowest">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold mb-0.5">
                {page.entityText("University Name")}
              </span>
              <span className="font-title-md text-title-md text-primary font-semibold">
                {page.entity?.name}
              </span>
            </div>
            <div className="flex flex-col p-2.5 rounded-lg bg-surface-container-lowest">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold mb-0.5">
                {page.entityText("Institution Type")}
              </span>
              <span className="font-title-md text-title-md text-on-surface">
                {page.entityText("Higher Education Institution")}
              </span>
            </div>
            <div className="flex flex-col p-2.5 rounded-lg bg-surface-container-lowest">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold mb-0.5">
                {page.entityText("Country & Territory")}
              </span>
              <span className="font-title-md text-title-md text-on-surface flex items-center gap-1.5">
                <Icon
                  name="flag"
                  className="material-symbols-outlined text-[18px] text-secondary"
                />
                {page.entityText(" Pakistan (PK) ")}
              </span>
            </div>
            <div className="flex flex-col p-2.5 rounded-lg bg-surface-container-lowest">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold mb-0.5">
                {page.entityText("Associated Scholars")}
              </span>
              <span className="font-title-md text-title-md text-secondary font-bold">
                {page.entityText("1 Scholar Profile")}
              </span>
            </div>
            <div className="flex flex-col p-2.5 rounded-lg bg-surface-container-lowest">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold mb-0.5">
                {page.entityText("Linked Publications")}
              </span>
              <span className="font-title-md text-title-md text-primary font-bold">
                {page.entityText("145 Publications")}
              </span>
            </div>
            <div className="flex flex-col p-2.5 rounded-lg bg-surface-container-lowest">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold mb-0.5">
                {page.entityText("Available Scholar Citations")}
              </span>
              <span className="font-title-md text-title-md text-on-tertiary-container font-bold">
                {page.entityText("2,375 Citations")}
              </span>
            </div>
            <div className="flex flex-col p-2.5 rounded-lg bg-surface-container-lowest">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold mb-0.5">
                {page.entityText("Associated Research Areas")}
              </span>
              <span className="font-title-md text-title-md text-on-surface">
                {page.entityText("5 Domain Clusters")}
              </span>
            </div>
            <div className="flex flex-col p-2.5 rounded-lg bg-surface-container-lowest">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold mb-0.5">
                {page.entityText("Data Ingestion Source")}
              </span>
              <span className="font-title-md text-title-md text-on-surface flex items-center gap-1">
                <Icon
                  name="storage"
                  className="material-symbols-outlined text-[16px] text-outline"
                />
                {page.entityText(" Google Scholar Archive ")}
              </span>
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm mb-space-md">
            <div className="flex items-center gap-space-sm">
              <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
                <Icon
                  name="stacked_line_chart"
                  className="material-symbols-outlined text-[20px]"
                />
              </div>
              <div>
                <h2 className="font-headline-sm text-headline-sm text-primary">
                  {page.entityText("Research Activity Over Time")}
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {page.entityText(
                    "Annual scholarly output and longitudinal publication trajectory",
                  )}
                </p>
              </div>
            </div>
            <Link
              to="/analytics"
              className="inline-flex items-center gap-1 font-label-md text-label-md text-secondary hover:text-primary transition-colors"
            >
              <span>{page.entityText("View Full Research Analytics")}</span>
              <Icon
                name="arrow_forward"
                className="material-symbols-outlined text-[16px]"
              />
            </Link>
          </div>
          <div className="bg-surface-container-low p-space-sm rounded-xl mb-space-md flex flex-wrap items-center gap-space-sm">
            <div className="flex items-center gap-2">
              <label className="font-label-sm text-label-sm text-on-surface-variant font-medium">
                {page.entityText("Start Year:")}
              </label>
              <select
                className="bg-surface-container-lowest rounded-lg px-2.5 py-1.5 font-label-md text-label-md text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary cursor-pointer"
                value={page.values["field-1"] ?? "2015"}
                onChange={(event) =>
                  page.setField("field-1", event.target.value)
                }
                aria-label="Field 1"
                name="field-1"
              >
                <option value="2010">{page.entityText("2010")}</option>
                <option value="2015">{page.entityText("2015")}</option>
                <option value="2018">{page.entityText("2018")}</option>
                <option value="2020">{page.entityText("2020")}</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <label className="font-label-sm text-label-sm text-on-surface-variant font-medium">
                {page.entityText("End Year:")}
              </label>
              <select
                className="bg-surface-container-lowest rounded-lg px-2.5 py-1.5 font-label-md text-label-md text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary cursor-pointer"
                value={page.values["field-2"] ?? "2025"}
                onChange={(event) =>
                  page.setField("field-2", event.target.value)
                }
                aria-label="Field 2"
                name="field-2"
              >
                <option value="2022">{page.entityText("2022")}</option>
                <option value="2023">{page.entityText("2023")}</option>
                <option value="2025">{page.entityText("2025")}</option>
              </select>
            </div>
            <div className="flex items-center gap-2 flex-1 min-w-[160px]">
              <label className="font-label-sm text-label-sm text-on-surface-variant font-medium">
                {page.entityText("Research Area:")}
              </label>
              <select
                className="bg-surface-container-lowest rounded-lg px-2.5 py-1.5 font-label-md text-label-md text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary cursor-pointer w-full"
                value={page.values["field-3"] ?? "All Associated Areas (5)"}
                onChange={(event) =>
                  page.setField("field-3", event.target.value)
                }
                aria-label="Field 3"
                name="field-3"
              >
                <option value="All Associated Areas (5)">
                  {page.entityText("All Associated Areas (5)")}
                </option>
                <option value="Artificial Intelligence">
                  {page.entityText("Artificial Intelligence")}
                </option>
                <option value="Robotics & Control">
                  {page.entityText("Robotics & Control")}
                </option>
                <option value="Signal Processing">
                  {page.entityText("Signal Processing")}
                </option>
              </select>
            </div>
            <div className="flex items-center gap-space-xs ml-auto">
              <button
                className="px-3 py-1.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors shadow-sm"
                type="button"
                onClick={() => page.act("search")}
              >
                {page.entityText(" Apply ")}
              </button>
              <button
                className="px-3 py-1.5 rounded-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-colors"
                type="button"
                onClick={() => page.reset()}
              >
                {page.entityText(" Reset ")}
              </button>
            </div>
          </div>
          <div className="relative bg-surface-container-low/60 rounded-xl p-space-xl flex flex-col items-center justify-center text-center overflow-hidden min-h-[220px]">
            <svg
              preserveAspectRatio="none"
              viewBox="0 0 500 150"
              className="absolute inset-0 w-full h-full opacity-10 pointer-events-none"
            >
              <path
                d="M0,80 Q100,20 200,90 T400,40 T500,70 L500,150 L0,150 Z"
                fill="currentColor"
                className="text-secondary"
              ></path>
              <path
                d="M0,110 Q120,60 250,120 T420,80 T500,100"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-secondary"
              ></path>
            </svg>
            <div className="relative z-10 max-w-md flex flex-col items-center">
              <div className="w-12 h-12 rounded-xl bg-surface-container-lowest text-secondary shadow-sm flex items-center justify-center mb-space-sm">
                <Icon
                  name="query_stats"
                  className="material-symbols-outlined text-[28px]"
                />
              </div>
              <h3 className="font-title-md text-title-md text-primary font-semibold mb-1">
                {page.entityText(" Publication Activity Visualization ")}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
                {page.entityText(
                  " Publication activity will be visualized when relevant publication-year records are loaded from the archive pipeline. ",
                )}
              </p>
              <button
                className="inline-flex items-center gap-1.5 px-space-md py-2 rounded-lg bg-surface-container-lowest text-secondary font-title-md text-title-md shadow-sm hover:bg-surface-container transition-all"
                type="button"
                onClick={() =>
                  page.act("demo", { label: "sync Request Timeline Ingestion" })
                }
              >
                <Icon
                  name="sync"
                  className="material-symbols-outlined text-[18px]"
                />
                <span>{page.entityText("Request Timeline Ingestion")}</span>
              </button>
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
          <div className="flex items-center justify-between mb-space-md">
            <div className="flex items-center gap-space-sm">
              <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
                <Icon
                  name="school"
                  className="material-symbols-outlined text-[20px]"
                />
              </div>
              <div>
                <h2 className="font-headline-sm text-headline-sm text-primary">
                  {page.entityText("Associated Academic Scholars")}
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {page.entityText(
                    "Scholars actively cataloged with this institutional affiliation",
                  )}
                </p>
              </div>
            </div>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              {page.entityText("Showing 1 of 1")}
            </span>
          </div>
          <div className="p-space-md rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-md">
            <div className="flex items-center gap-space-md min-w-0">
              <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-on-primary font-headline-sm text-headline-sm font-semibold flex-shrink-0 shadow-sm">
                {page.entityText(" UK ")}
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-0.5">
                  <h3 className="font-title-md text-title-md text-primary font-bold truncate">
                    {page.entity?.researcherName}
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-primary-fixed-variant font-label-sm text-label-sm font-semibold">
                    {page.entityText(" Expert ")}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-medium">
                    {page.entityText(" Primary Affiliate ")}
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant mb-2">
                  {page.entityText(
                    " Faculty of Engineering Sciences & Technology • Hamdard University ",
                  )}
                </p>
                <div className="flex flex-wrap items-center gap-space-md text-body-sm text-on-surface-variant">
                  <span className="flex items-center gap-1">
                    <Icon
                      name="article"
                      className="material-symbols-outlined text-[16px] text-secondary"
                    />
                    <strong className="text-on-surface font-semibold">
                      {page.entity?.publications}
                    </strong>
                    {page.entityText(" Publications ")}
                  </span>
                  <span className="flex items-center gap-1">
                    <Icon
                      name="format_quote"
                      className="material-symbols-outlined text-[16px] text-secondary"
                    />
                    <strong className="text-on-surface font-semibold">
                      {formatNumber(page.entity?.citations)}
                    </strong>
                    {page.entityText(" Citations ")}
                  </span>
                  <span className="flex items-center gap-1">
                    <Icon
                      name="military_tech"
                      className="material-symbols-outlined text-[16px] text-on-tertiary-container"
                    />
                    <strong className="text-on-surface font-semibold">
                      {page.entityText("h-index: 28")}
                    </strong>
                  </span>
                  <span className="flex items-center gap-1">
                    <Icon
                      name="hub"
                      className="material-symbols-outlined text-[16px] text-outline"
                    />
                    <strong className="text-on-surface font-semibold">
                      {page.entityText("5")}
                    </strong>
                    {page.entityText(" Areas ")}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center sm:flex-col gap-2 w-full sm:w-auto flex-shrink-0">
              <button
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container shadow-sm transition-colors whitespace-nowrap"
                type="button"
                onClick={() => page.togglePassword("password")}
              >
                <Icon
                  name="visibility"
                  className="material-symbols-outlined text-[16px]"
                />
                <span>{page.entityText("View Profile")}</span>
              </button>
              <button
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-container-lowest text-on-surface hover:text-secondary font-label-md text-label-md shadow-sm transition-colors whitespace-nowrap"
                type="button"
                onClick={() => page.favourite("researchers", "umar-khan")}
              >
                <Icon
                  name="favorite_border"
                  className="material-symbols-outlined text-[16px] text-error"
                />
                <span>{page.entityText("Add to Favourites")}</span>
              </button>
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm mb-space-md">
            <div className="flex items-center gap-space-sm">
              <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
                <Icon
                  name="library_books"
                  className="material-symbols-outlined text-[20px]"
                />
              </div>
              <div>
                <h2 className="font-headline-sm text-headline-sm text-primary">
                  {page.entityText("University Publications Preview")}
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {page.entityText(
                    "Recent scholarly records linked to affiliated researchers",
                  )}
                </p>
              </div>
            </div>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              {page.entityText("Showing latest indexed papers")}
            </span>
          </div>
          <div className="overflow-x-auto rounded-xl bg-surface-container-low mb-space-md">
            <RelatedRecords type="publications" />
          </div>
          <div className="flex justify-center">
            <button
              className="inline-flex items-center gap-2 px-space-lg py-2.5 rounded-lg bg-surface-container text-primary hover:bg-surface-container-high font-title-md text-title-md shadow-sm transition-all"
              type="button"
              onClick={() =>
                page.act("demo", {
                  label: "View All 145 Linked Publications arrow_forward",
                })
              }
            >
              <span>{page.entityText("View All 145 Linked Publications")}</span>
              <Icon
                name="arrow_forward"
                className="material-symbols-outlined text-[18px]"
              />
            </button>
          </div>
        </div>
      </div>
      <div className="lg:col-span-4 flex flex-col gap-space-lg">
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-space-md">
              <div className="flex items-center gap-space-sm">
                <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
                  <Icon
                    name="category"
                    className="material-symbols-outlined text-[20px]"
                  />
                </div>
                <h3 className="font-title-md text-title-md text-primary font-semibold">
                  {page.entityText("Represented Research Areas")}
                </h3>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-semibold">
                {page.entityText("5 Areas")}
              </span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
              {page.entityText(
                " 5 associated scholar research areas. Research-area names will be loaded from available scholar associations. ",
              )}
            </p>
            <div className="flex flex-wrap gap-2 mb-space-lg">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                {page.entityText(" Robotics & Mechatronics ")}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                {page.entityText(" Adaptive Control Systems ")}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                {page.entityText(" Biomedical Signal Processing ")}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                {page.entityText(" Neural Network Filtering ")}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                {page.entityText(" Autonomous Systems ")}
              </span>
            </div>
          </div>
          <button
            className="w-full inline-flex items-center justify-center gap-2 px-space-md py-2.5 rounded-lg bg-surface-container text-primary hover:bg-surface-container-high font-title-md text-title-md shadow-sm transition-all"
            type="button"
            onClick={() => page.go("/research-areas")}
          >
            <Icon
              name="travel_explore"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{page.entityText("Explore Research Areas")}</span>
          </button>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-space-sm mb-space-md">
              <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
                <Icon
                  name="auto_graph"
                  className="material-symbols-outlined text-[20px]"
                />
              </div>
              <div>
                <h3 className="font-title-md text-title-md text-primary font-semibold">
                  {page.entityText("Area-Specific Research Influence")}
                </h3>
                <span className="font-label-sm text-label-sm text-outline">
                  {page.entityText("Comparative Impact Model")}
                </span>
              </div>
            </div>
            <div className="p-space-md rounded-xl bg-surface-container-low mb-space-md">
              <p className="font-body-md text-body-md text-on-surface-variant mb-space-sm">
                {page.entityText(
                  " Explore how this institution performs within selected academic research areas. University research-area rankings have not yet been calculated. ",
                )}
              </p>
              <div className="flex items-center gap-2 font-label-sm text-label-sm text-outline">
                <Icon
                  name="pending"
                  className="material-symbols-outlined text-[16px] text-secondary"
                />
                <span>
                  {page.entityText(
                    "Metric formulation awaiting multi-scholar threshold (≥5 scholars)",
                  )}
                </span>
              </div>
            </div>
          </div>
          <button
            className="w-full inline-flex items-center justify-center gap-2 px-space-md py-2.5 rounded-lg bg-surface-container text-primary hover:bg-surface-container-high font-title-md text-title-md shadow-sm transition-all"
            type="button"
            onClick={() => page.go("/rankings/universities")}
          >
            <Icon
              name="format_list_numbered"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{page.entityText("Explore University Rankings")}</span>
          </button>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
          <div className="flex items-center gap-space-sm mb-space-md">
            <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
              <Icon
                name="database"
                className="material-symbols-outlined text-[20px]"
              />
            </div>
            <div>
              <h3 className="font-title-md text-title-md text-primary font-semibold">
                {page.entityText("About This Dataset")}
              </h3>
              <span className="font-label-sm text-label-sm text-outline">
                {page.entityText("Ingestion Integrity & Metadata")}
              </span>
            </div>
          </div>
          <div className="space-y-space-sm mb-space-md font-body-sm text-body-sm">
            <div className="flex items-center justify-between py-1.5 border-b border-surface-container">
              <span className="text-on-surface-variant">
                {page.entityText("Source")}
              </span>
              <span className="font-medium text-on-surface">
                {page.entityText("Google Scholar")}
              </span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-surface-container">
              <span className="text-on-surface-variant">
                {page.entityText("Represented Scholars")}
              </span>
              <span className="font-medium text-primary">
                {page.entityText("1 Profile")}
              </span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-surface-container">
              <span className="text-on-surface-variant">
                {page.entityText("Linked Publications")}
              </span>
              <span className="font-medium text-primary">
                {page.entityText("145 Papers")}
              </span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-surface-container">
              <span className="text-on-surface-variant">
                {page.entityText("Publication Classification")}
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-medium">
                {page.entityText("Pending")}
              </span>
            </div>
            <div className="flex items-center justify-between py-1.5">
              <span className="text-on-surface-variant">
                {page.entityText("Research Rankings")}
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded bg-surface-container text-outline font-medium">
                {page.entityText("Not calculated")}
              </span>
            </div>
          </div>
          <div className="p-space-sm rounded-lg bg-surface-container-low text-on-surface-variant font-body-sm text-body-sm">
            <p className="leading-relaxed">
              {page.entityText(
                " University-level results depend on available scholar coverage, publication relationships, and approved research analytics. ",
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
