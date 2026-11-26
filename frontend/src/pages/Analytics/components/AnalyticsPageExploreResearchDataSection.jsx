import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";

export default function ExploreResearchDataSection() {
  const page = usePage();
  return (
    <section className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm mb-space-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md mb-space-lg">
        <div>
          <h3 className="font-headline-sm text-headline-sm text-primary mb-1">
            {"Explore Research Data"}
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {
              " Underlying statistical matrices for represented entities in the catalog. "
            }
          </p>
        </div>
        <div className="flex items-center gap-1.5 p-1 bg-surface-container-low rounded-xl">
          <button
            id="tab-btn-scholars"
            className="px-space-md py-2.5 rounded-lg bg-primary text-on-primary font-title-md text-title-md shadow-sm transition-all"
            type="button"
            onClick={() => page.setTab("tab-panel-scholars")}
            aria-pressed={page.tab === "tab-panel-scholars"}
            data-page-tab="true"
          >
            {" Scholar Statistics "}
          </button>
          <button
            id="tab-btn-universities"
            className="px-space-md py-2.5 rounded-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all font-body-md text-body-md"
            type="button"
            onClick={() => page.setTab("tab-panel-universities")}
            aria-pressed={page.tab === "tab-panel-universities"}
            data-page-tab="true"
          >
            {" University Statistics "}
          </button>
          <button
            id="tab-btn-areas"
            className="px-space-md py-2.5 rounded-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all font-body-md text-body-md"
            type="button"
            onClick={() => page.setTab("tab-panel-areas")}
            aria-pressed={page.tab === "tab-panel-areas"}
            data-page-tab="true"
          >
            {" Research Area Statistics "}
          </button>
        </div>
      </div>
      <div
        id="tab-panel-scholars"
        className="overflow-x-auto"
        hidden={page.tab !== "tab-panel-scholars"}
      >
        <div
          className="table-scroll"
          tabIndex={0}
          role="region"
          aria-label="Scrollable data table"
        >
          <table className="w-full text-left font-body-md text-body-md">
            <thead>
              <tr className="bg-surface-container-low text-on-surface-variant font-label-md text-label-md uppercase tracking-wider">
                <th className="py-3 px-4 rounded-l-xl">{"Scholar Name"}</th>
                <th className="py-3 px-4">{"Affiliated University"}</th>
                <th className="py-3 px-4 text-center">{"Linked Pubs"}</th>
                <th className="py-3 px-4 text-center">{"Total Citations"}</th>
                <th className="py-3 px-4 text-center">{"H-Index"}</th>
                <th className="py-3 px-4 text-right rounded-r-xl">
                  {"Actions"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-low">
              <tr className="hover:bg-surface-container-low/50 transition-colors">
                <td className="py-4 px-4 font-semibold text-primary flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-sm text-label-sm font-semibold">
                    {"UK"}
                  </div>
                  {" Prof. Dr. Umar Shahbaz Khan "}
                </td>
                <td className="py-4 px-4 text-on-surface-variant">
                  {"Hamdard University"}
                </td>
                <td className="py-4 px-4 text-center font-bold text-primary">
                  {"145"}
                </td>
                <td className="py-4 px-4 text-center font-bold text-secondary">
                  {"2,375"}
                </td>
                <td className="py-4 px-4 text-center">
                  <span className="px-2.5 py-0.5 rounded-md bg-surface-container text-primary font-semibold text-label-md font-label-md">
                    {"28"}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <Link
                    to="/researchers/umar-khan"
                    className="inline-flex items-center gap-1 font-label-md text-label-md text-secondary hover:underline"
                  >
                    {" View Profile "}
                    <Icon
                      name="arrow_forward"
                      className="material-symbols-outlined text-[16px]"
                    />
                  </Link>
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low/50 transition-colors">
                <td className="py-4 px-4 font-semibold text-primary flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-surface-container-highest text-primary flex items-center justify-center font-label-sm text-label-sm font-semibold">
                    {"TH"}
                  </div>
                  {" Takreem Haider "}
                </td>
                <td className="py-4 px-4 text-on-surface-variant">
                  {"National University of Sciences and Technology (NUST)"}
                </td>
                <td className="py-4 px-4 text-center font-bold text-primary">
                  {"17"}
                </td>
                <td className="py-4 px-4 text-center font-bold text-secondary">
                  {"235"}
                </td>
                <td className="py-4 px-4 text-center">
                  <span className="px-2.5 py-0.5 rounded-md bg-surface-container text-primary font-semibold text-label-md font-label-md">
                    {"8"}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <Link
                    to="/researchers/takreem-haider"
                    className="inline-flex items-center gap-1 font-label-md text-label-md text-secondary hover:underline"
                  >
                    {" View Profile "}
                    <Icon
                      name="arrow_forward"
                      className="material-symbols-outlined text-[16px]"
                    />
                  </Link>
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low/50 transition-colors">
                <td className="py-4 px-4 font-semibold text-primary flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-surface-container-highest text-primary flex items-center justify-center font-label-sm text-label-sm font-semibold">
                    {"MK"}
                  </div>
                  {" Dr Mansoor Ahmed Khan "}
                </td>
                <td className="py-4 px-4 text-on-surface-variant">
                  {"Air University"}
                </td>
                <td className="py-4 px-4 text-center font-bold text-primary">
                  {"13"}
                </td>
                <td className="py-4 px-4 text-center font-bold text-secondary">
                  {"221"}
                </td>
                <td className="py-4 px-4 text-center">
                  <span className="px-2.5 py-0.5 rounded-md bg-surface-container text-primary font-semibold text-label-md font-label-md">
                    {"7"}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <Link
                    to="/researchers/mansoor-khan"
                    className="inline-flex items-center gap-1 font-label-md text-label-md text-secondary hover:underline"
                  >
                    {" View Profile "}
                    <Icon
                      name="arrow_forward"
                      className="material-symbols-outlined text-[16px]"
                    />
                  </Link>
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low/50 transition-colors">
                <td className="py-4 px-4 font-semibold text-primary flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-surface-container-highest text-primary flex items-center justify-center font-label-sm text-label-sm font-semibold">
                    {"MQ"}
                  </div>
                  {" Dr. Muhammad Sajid Qureshi "}
                </td>
                <td className="py-4 px-4 text-on-surface-variant">
                  {"Riphah International University"}
                </td>
                <td className="py-4 px-4 text-center font-bold text-primary">
                  {"3"}
                </td>
                <td className="py-4 px-4 text-center font-bold text-secondary">
                  {"30"}
                </td>
                <td className="py-4 px-4 text-center">
                  <span className="px-2.5 py-0.5 rounded-md bg-surface-container text-primary font-semibold text-label-md font-label-md">
                    {"3"}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <Link
                    to="/researchers/sajid-qureshi"
                    className="inline-flex items-center gap-1 font-label-md text-label-md text-secondary hover:underline"
                  >
                    {" View Profile "}
                    <Icon
                      name="arrow_forward"
                      className="material-symbols-outlined text-[16px]"
                    />
                  </Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div
        id="tab-panel-universities"
        className="overflow-x-auto"
        hidden={page.tab !== "tab-panel-universities"}
      >
        <div
          className="table-scroll"
          tabIndex={0}
          role="region"
          aria-label="Scrollable data table"
        >
          <table className="w-full text-left font-body-md text-body-md">
            <thead>
              <tr className="bg-surface-container-low text-on-surface-variant font-label-md text-label-md uppercase tracking-wider">
                <th className="py-3 px-4 rounded-l-xl">
                  {"Higher Education Institution"}
                </th>
                <th className="py-3 px-4 text-center">
                  {"Represented Scholars"}
                </th>
                <th className="py-3 px-4 text-center">{"Linked Pubs"}</th>
                <th className="py-3 px-4 text-center">
                  {"Total Linked Citations"}
                </th>
                <th className="py-3 px-4 text-right rounded-r-xl">
                  {"Institutional View"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-low">
              <tr className="hover:bg-surface-container-low/50 transition-colors">
                <td className="py-4 px-4 font-semibold text-primary">
                  {"Hamdard University"}
                </td>
                <td className="py-4 px-4 text-center font-semibold text-on-surface">
                  {"1"}
                </td>
                <td className="py-4 px-4 text-center font-bold text-primary">
                  {"145"}
                </td>
                <td className="py-4 px-4 text-center font-bold text-secondary">
                  {"2,375"}
                </td>
                <td className="py-4 px-4 text-right">
                  <button
                    type="button"
                    className="font-label-md text-label-md text-secondary hover:underline"
                    onClick={() => page.act("demo", { label: "View HEI" })}
                  >
                    {"View HEI"}
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low/50 transition-colors">
                <td className="py-4 px-4 font-semibold text-primary">
                  {"National University of Sciences and Technology (NUST)"}
                </td>
                <td className="py-4 px-4 text-center font-semibold text-on-surface">
                  {"1"}
                </td>
                <td className="py-4 px-4 text-center font-bold text-primary">
                  {"17"}
                </td>
                <td className="py-4 px-4 text-center font-bold text-secondary">
                  {"235"}
                </td>
                <td className="py-4 px-4 text-right">
                  <button
                    type="button"
                    className="font-label-md text-label-md text-secondary hover:underline"
                    onClick={() => page.act("demo", { label: "View HEI" })}
                  >
                    {"View HEI"}
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low/50 transition-colors">
                <td className="py-4 px-4 font-semibold text-primary">
                  {"Air University"}
                </td>
                <td className="py-4 px-4 text-center font-semibold text-on-surface">
                  {"1"}
                </td>
                <td className="py-4 px-4 text-center font-bold text-primary">
                  {"13"}
                </td>
                <td className="py-4 px-4 text-center font-bold text-secondary">
                  {"221"}
                </td>
                <td className="py-4 px-4 text-right">
                  <button
                    type="button"
                    className="font-label-md text-label-md text-secondary hover:underline"
                    onClick={() => page.act("demo", { label: "View HEI" })}
                  >
                    {"View HEI"}
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low/50 transition-colors">
                <td className="py-4 px-4 font-semibold text-primary">
                  {"Riphah International University"}
                </td>
                <td className="py-4 px-4 text-center font-semibold text-on-surface">
                  {"1"}
                </td>
                <td className="py-4 px-4 text-center font-bold text-primary">
                  {"3"}
                </td>
                <td className="py-4 px-4 text-center font-bold text-secondary">
                  {"30"}
                </td>
                <td className="py-4 px-4 text-right">
                  <button
                    type="button"
                    className="font-label-md text-label-md text-secondary hover:underline"
                    onClick={() => page.act("demo", { label: "View HEI" })}
                  >
                    {"View HEI"}
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div
        id="tab-panel-areas"
        className="overflow-x-auto"
        hidden={page.tab !== "tab-panel-areas"}
      >
        <div
          className="table-scroll"
          tabIndex={0}
          role="region"
          aria-label="Scrollable data table"
        >
          <table className="w-full text-left font-body-md text-body-md">
            <thead>
              <tr className="bg-surface-container-low text-on-surface-variant font-label-md text-label-md uppercase tracking-wider">
                <th className="py-3 px-4 rounded-l-xl">
                  {"Research Area Taxonomy"}
                </th>
                <th className="py-3 px-4 text-center">
                  {"Classified Publications"}
                </th>
                <th className="py-3 px-4 text-center">{"Target Scholars"}</th>
                <th className="py-3 px-4 text-right rounded-r-xl">
                  {"Status"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-low">
              <tr className="hover:bg-surface-container-low/50 transition-colors">
                <td className="py-4 px-4 font-semibold text-primary">
                  {"Biomedical Engineering & Neuroprosthetics"}
                </td>
                <td className="py-4 px-4 text-center text-outline">{"0"}</td>
                <td className="py-4 px-4 text-center text-on-surface-variant">
                  {"2 scholars"}
                </td>
                <td className="py-4 px-4 text-right">
                  <span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant text-label-sm font-label-sm">
                    {" Awaiting Paper Linking "}
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low/50 transition-colors">
                <td className="py-4 px-4 font-semibold text-primary">
                  {"Robotics & Adaptive Control Systems"}
                </td>
                <td className="py-4 px-4 text-center text-outline">{"0"}</td>
                <td className="py-4 px-4 text-center text-on-surface-variant">
                  {"2 scholars"}
                </td>
                <td className="py-4 px-4 text-right">
                  <span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant text-label-sm font-label-sm">
                    {" Awaiting Paper Linking "}
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low/50 transition-colors">
                <td className="py-4 px-4 font-semibold text-primary">
                  {"Embedded Micro-Sensors & IoT"}
                </td>
                <td className="py-4 px-4 text-center text-outline">{"0"}</td>
                <td className="py-4 px-4 text-center text-on-surface-variant">
                  {"1 scholar"}
                </td>
                <td className="py-4 px-4 text-right">
                  <span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant text-label-sm font-label-sm">
                    {" Awaiting Paper Linking "}
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low/50 transition-colors">
                <td className="py-4 px-4 font-semibold text-primary">
                  {"Natural Language Processing & Text Mining"}
                </td>
                <td className="py-4 px-4 text-center text-outline">{"0"}</td>
                <td className="py-4 px-4 text-center text-on-surface-variant">
                  {"1 scholar"}
                </td>
                <td className="py-4 px-4 text-right">
                  <span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant text-label-sm font-label-sm">
                    {" Awaiting Paper Linking "}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
