import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import RelatedRecords from "../../../components/cards/RelatedRecords";
import { usePage } from "../../../hooks/PageContext";

export default function AcademicOverviewSection() {
  const page = usePage();
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
      <div className="lg:col-span-8 flex flex-col gap-space-lg">
        <section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
          <div className="flex items-center justify-between pb-space-sm mb-space-md">
            <div className="flex items-center gap-2">
              <Icon
                name="feed"
                className="material-symbols-outlined text-[20px] text-secondary"
              />
              <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                {page.entityText("Academic Overview")}
              </h2>
            </div>
            <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">
              {page.entityText("Bibliographic Summary")}
            </span>
          </div>
          <div className="overflow-x-auto">
            <div
              className="table-scroll"
              tabIndex={0}
              role="region"
              aria-label="Scrollable data table"
            >
              <table className="w-full text-left">
                <tbody className="font-body-md text-body-md divide-y-0">
                  <tr className="bg-surface-container-low/50">
                    <td className="py-3 px-4 font-label-md text-label-md text-on-surface-variant font-semibold w-1/3">
                      {page.entityText("Full Name")}
                    </td>
                    <td className="py-3 px-4 text-on-surface font-medium">
                      {page.entity?.name}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-label-md text-label-md text-on-surface-variant font-semibold">
                      {page.entityText("Affiliated Institution")}
                    </td>
                    <td className="py-3 px-4 text-on-surface font-medium flex items-center gap-2">
                      <span>{page.entity?.universityName}</span>
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-label-sm bg-surface-container text-secondary">
                        {page.entityText("Verified Record")}
                      </span>
                    </td>
                  </tr>
                  <tr className="bg-surface-container-low/50">
                    <td className="py-3 px-4 font-label-md text-label-md text-on-surface-variant font-semibold">
                      {page.entityText("Scholar Status")}
                    </td>
                    <td className="py-3 px-4 text-on-surface">
                      <span className="inline-flex items-center gap-1 font-label-sm text-label-sm font-semibold text-secondary bg-surface-container-high px-2 py-0.5 rounded-full">
                        {page.entityText(" Expert Level ")}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-label-md text-label-md text-on-surface-variant font-semibold">
                      {page.entityText("Linked Publications")}
                    </td>
                    <td className="py-3 px-4 text-on-surface font-semibold">
                      {page.entityText(
                        "145 cataloged articles and conference proceedings",
                      )}
                    </td>
                  </tr>
                  <tr className="bg-surface-container-low/50">
                    <td className="py-3 px-4 font-label-md text-label-md text-on-surface-variant font-semibold">
                      {page.entityText("Overall Citations")}
                    </td>
                    <td className="py-3 px-4 text-on-surface font-semibold">
                      {page.entityText(
                        "2,375 confirmed citations across sources",
                      )}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-label-md text-label-md text-on-surface-variant font-semibold">
                      {page.entityText("H-index Metric")}
                    </td>
                    <td className="py-3 px-4 text-on-surface font-semibold">
                      {page.entityText("28 (Cumulative)")}
                    </td>
                  </tr>
                  <tr className="bg-surface-container-low/50">
                    <td className="py-3 px-4 font-label-md text-label-md text-on-surface-variant font-semibold">
                      {page.entityText("Associated Research Areas")}
                    </td>
                    <td className="py-3 px-4 text-on-surface font-semibold">
                      {page.entityText("5 primary academic fields")}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-label-md text-label-md text-on-surface-variant font-semibold">
                      {page.entityText("Primary Ingestion Source")}
                    </td>
                    <td className="py-3 px-4 text-on-surface">
                      <span className="inline-flex items-center gap-1 font-body-sm text-body-sm text-on-surface-variant">
                        <Icon
                          name="sync"
                          className="material-symbols-outlined text-[16px] text-outline"
                        />
                        {page.entityText(" Google Scholar Repository ")}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
          <div className="flex items-center justify-between mb-space-md">
            <div className="flex items-center gap-2">
              <Icon
                name="category"
                className="material-symbols-outlined text-[20px] text-secondary"
              />
              <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                {`${page.entity?.areaIds.length ?? 0} Associated Research Areas`}
              </h2>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-1 font-label-md text-label-md text-secondary hover:text-primary transition-colors font-medium"
              onClick={() =>
                page.act("demo", {
                  label: "View All Research Areas chevron_right",
                })
              }
            >
              <span>{page.entityText("View All Research Areas")}</span>
              <Icon
                name="chevron_right"
                className="material-symbols-outlined text-[16px]"
              />
            </button>
          </div>
          <div className="bg-surface-container-low p-space-md rounded-xl mb-space-md">
            <div className="flex items-start gap-3">
              <Icon
                name="info"
                className="material-symbols-outlined text-secondary text-[20px] flex-shrink-0 mt-0.5"
              />
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                {`${page.entity?.areaIds.length ?? 0} research-area associations are included in this local sample.`}
              </p>
            </div>
          </div>
          <RelatedRecords type="researchAreas" />
        </section>
        <section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
          <div className="flex items-center gap-2 mb-space-md">
            <Icon
              name="explore"
              className="material-symbols-outlined text-[20px] text-secondary"
            />
            <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
              {page.entityText("Current Research Focus")}
            </h2>
          </div>
          <div className="p-space-lg rounded-xl bg-surface-container-low flex flex-col sm:flex-row items-center sm:items-start gap-space-md text-center sm:text-left">
            <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-outline flex-shrink-0 shadow-sm">
              <Icon
                name="explore_off"
                className="material-symbols-outlined text-[28px] text-secondary"
              />
            </div>
            <div className="flex flex-col">
              <h3 className="font-title-md text-title-md text-on-surface font-semibold">
                {page.entityText(
                  " Current research focus has not yet been calculated. ",
                )}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1 max-w-xl">
                {page.entityText(
                  " Recent research activity will be available after publication research-area assignment and analysis are completed. ",
                )}
              </p>
              <div className="inline-flex items-center gap-1.5 mt-3 font-label-sm text-label-sm text-outline">
                <Icon
                  name="schedule"
                  className="material-symbols-outlined text-[15px]"
                />
                {page.entityText(
                  " Pending Natural Language Topic Modeling Queue ",
                )}
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs mb-space-sm">
            <div className="flex items-center gap-2">
              <Icon
                name="article"
                className="material-symbols-outlined text-[20px] text-secondary"
              />
              <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                {page.entityText("Recent Publications")}
              </h2>
            </div>
            <span className="inline-flex items-center px-2.5 py-1 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant">
              {page.entityText(" Showing 4 of 145 records ")}
            </span>
          </div>
          <div className="bg-surface-container-high/60 p-3 rounded-lg mb-space-md flex items-center gap-2">
            <Icon
              name="info"
              className="material-symbols-outlined text-[18px] text-secondary flex-shrink-0"
            />
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {page.entityText(
                " Prototype illustrative preview. 145 publications are linked in the database; individual metadata loads dynamically. ",
              )}
            </p>
          </div>
          <div className="overflow-x-auto -mx-space-lg px-space-lg">
            <RelatedRecords type="publications" />
          </div>
          <div className="mt-space-md pt-space-md flex justify-center">
            <button
              className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-primary font-title-md text-title-md font-semibold transition-colors shadow-sm inline-flex items-center justify-center gap-2"
              type="button"
              onClick={() =>
                page.act("demo", {
                  label: "View All 145 Publications arrow_forward",
                })
              }
            >
              <span>{page.entityText("View All 145 Publications")}</span>
              <Icon
                name="arrow_forward"
                className="material-symbols-outlined text-[18px]"
              />
            </button>
          </div>
        </section>
      </div>
      <div className="lg:col-span-4 flex flex-col gap-space-lg">
        <section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
          <div className="flex items-center gap-2 mb-space-md">
            <Icon
              name="domain"
              className="material-symbols-outlined text-[20px] text-secondary"
            />
            <h3 className="font-title-md text-title-md text-on-surface font-semibold">
              {page.entityText("University Affiliation")}
            </h3>
          </div>
          <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-space-sm mb-space-md">
            <div className="flex items-center gap-space-sm">
              <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary flex-shrink-0">
                <Icon
                  name="apartment"
                  className="material-symbols-outlined text-[26px]"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-title-md text-title-md text-on-surface font-bold truncate">
                  {page.entity?.universityName}
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  {page.entityText("Higher Education Institution")}
                </span>
              </div>
            </div>
            <p className="font-body-sm text-body-sm text-outline">
              {page.entityText(
                " Faculty profile and academic department records maintained under institutional registry. ",
              )}
            </p>
          </div>
          <Link
            to={"/universities/" + page.entity.universityId}
            className="w-full py-2.5 px-4 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md font-semibold transition-colors shadow-sm flex items-center justify-center gap-2"
          >
            <Icon
              name="business"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{page.entityText("View University")}</span>
          </Link>
        </section>
        <section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
          <div className="flex items-center justify-between mb-space-md">
            <div className="flex items-center gap-2">
              <Icon
                name="source"
                className="material-symbols-outlined text-[20px] text-secondary"
              />
              <h3 className="font-title-md text-title-md text-on-surface font-semibold">
                {page.entityText("Research Data Source")}
              </h3>
            </div>
            <span className="font-label-sm text-label-sm text-on-tertiary-container font-semibold bg-surface-container px-2 py-0.5 rounded">
              {page.entityText("Verified Public")}
            </span>
          </div>
          <div className="space-y-space-sm">
            <div className="flex items-start gap-3">
              <Icon
                name="travel_explore"
                className="material-symbols-outlined text-[20px] text-secondary flex-shrink-0 mt-0.5"
              />
              <div>
                <span className="font-label-md text-label-md text-on-surface font-semibold block">
                  {page.entityText("Google Scholar")}
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  {page.entityText(
                    " Aggregated public bibliographic metrics, citation velocity, and co-authorship indices. ",
                  )}
                </p>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-surface-container-low font-body-sm text-body-sm text-outline">
              {page.entityText(
                " Bibliographic metadata is processed strictly from publicly indexed sources. No private personal data is collected or indexed. ",
              )}
            </div>
            <button
              type="button"
              onClick={() => page.act("source")}
              className="w-full py-2.5 px-4 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md font-semibold transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              <Icon
                name="open_in_new"
                className="material-symbols-outlined text-[18px]"
              />
              <span>{page.entityText("View Original Profile")}</span>
            </button>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
          <div className="flex items-center gap-2 mb-space-md">
            <Icon
              name="group_work"
              className="material-symbols-outlined text-[20px] text-secondary"
            />
            <h3 className="font-title-md text-title-md text-on-surface font-semibold">
              {page.entityText("Explore Related Scholars")}
            </h3>
          </div>
          <div className="p-space-md rounded-xl bg-surface-container-low text-center flex flex-col items-center gap-space-sm mb-space-md">
            <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-outline">
              <Icon
                name="diversity_3"
                className="material-symbols-outlined text-[22px]"
              />
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-xs">
              {page.entityText(
                " Related scholars will appear when matching research-area associations are available. ",
              )}
            </p>
          </div>
          <Link
            to="/researchers"
            className="w-full py-2.5 px-4 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-label-md text-label-md font-semibold transition-colors shadow-sm flex items-center justify-center gap-2"
          >
            <Icon
              name="hub"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{page.entityText("Discover Scholars")}</span>
          </Link>
        </section>
        <section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="font-label-md text-label-md text-on-surface font-semibold">
              {page.entityText("Citation Trajectory (Recent)")}
            </span>
            <span className="font-label-sm text-label-sm text-outline font-mono">
              {page.entityText("2,375 Total")}
            </span>
          </div>
          <div className="w-full h-16 pt-2">
            <svg
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 280 40"
              className="w-full h-full text-secondary overflow-visible"
            >
              <path
                d="M0,35 L40,32 L80,29 L120,24 L160,18 L200,14 L240,8 L280,3"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
              ></path>
              <path
                d="M0,35 L40,32 L80,29 L120,24 L160,18 L200,14 L240,8 L280,3 L280,40 L0,40 Z"
                fill="currentColor"
                fillOpacity="0.08"
              ></path>
              <circle
                cx="280"
                cy="3"
                r="3.5"
                className="fill-secondary"
              ></circle>
            </svg>
          </div>
          <div className="flex justify-between items-center text-outline font-label-sm text-label-sm mt-2">
            <span>{page.entityText("2018")}</span>
            <span>{page.entityText("2020")}</span>
            <span>{page.entityText("2022")}</span>
            <span className="font-semibold text-on-surface">
              {page.entityText("2024")}
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
