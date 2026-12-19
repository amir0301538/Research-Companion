import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";

export default function AreaSpecificUniversityRankingsSection() {
  const page = usePage();
  return (
    <section className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
      <div className="p-space-lg flex flex-col md:flex-row md:items-center justify-between gap-space-md bg-surface-container-lowest">
        <div>
          <h2 className="font-headline-sm text-headline-sm text-primary">
            {"Area-Specific University Rankings"}
          </h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {
              "Comparative institutional leaderboard for Artificial Intelligence"
            }
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-space-sm">
          <div className="relative w-64">
            <Icon
              name="search"
              className="material-symbols-outlined absolute left-3 top-2.5 text-outline text-[18px]"
            />
            <input
              placeholder="Filter institutions..."
              type="text"
              className="w-full h-9 pl-9 pr-3 rounded-lg bg-surface-container-low font-body-sm text-body-sm text-primary placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-1 focus:ring-secondary"
              value={page.values["q"] ?? ""}
              onChange={(event) => page.setField("q", event.target.value)}
              aria-label="Filter institutions..."
              name="q"
            />
          </div>
          <div className="relative">
            <select
              className="h-9 pl-3 pr-8 rounded-lg bg-surface-container-low text-primary font-label-md text-label-md focus:outline-none appearance-none cursor-pointer"
              value={page.values["sort"] ?? "name"}
              onChange={(event) => page.setField("sort", event.target.value)}
              aria-label="Sort"
              name="sort"
            >
              <option value="name">{"Sort by Calculated Rank"}</option>
              <option value="publications">{"Sort by Area Pubs"}</option>
              <option value="citations">{"Sort by Area Citations"}</option>
            </select>
            <Icon
              name="sort"
              className="material-symbols-outlined absolute right-2.5 top-2 text-outline pointer-events-none text-[18px]"
            />
          </div>
        </div>
      </div>
      <div className="w-full overflow-x-auto">
        <div
          className="table-scroll"
          tabIndex={0}
          role="region"
          aria-label="Scrollable data table"
        >
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider font-semibold">
                <th className="py-3.5 px-6">{"Rank"}</th>
                <th className="py-3.5 px-6">{"University"}</th>
                <th className="py-3.5 px-6">{"Research Area"}</th>
                <th className="py-3.5 px-6 text-center">
                  {"Relevant Scholars"}
                </th>
                <th className="py-3.5 px-6 text-center">
                  {"Area Publications"}
                </th>
                <th className="py-3.5 px-6 text-center">{"Area Citations"}</th>
                <th className="py-3.5 px-6 text-center">{"Influence Score"}</th>
                <th className="py-3.5 px-6 text-right">{"Actions"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan="8" className="py-16 px-6 text-center">
                  <div className="max-w-md mx-auto flex flex-col items-center">
                    <div className="w-20 h-20 rounded-2xl bg-surface-container flex items-center justify-center text-secondary mb-4 shadow-sm">
                      <Icon
                        name="domain_disabled"
                        className="material-symbols-outlined text-[44px]"
                      />
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-primary mb-2">
                      {"University Rankings Are Not Available Yet"}
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant mb-6 text-center leading-relaxed">
                      {
                        " Area-specific university rankings will be generated after publication classification and the approved institutional influence algorithm are completed. "
                      }
                    </p>
                    <div className="flex items-center gap-space-sm">
                      <button
                        type="button"
                        className="px-4 py-2.5 rounded-lg bg-secondary text-on-secondary font-label-md text-label-md hover:bg-secondary-container transition-colors shadow-sm inline-flex items-center gap-2"
                        onClick={() =>
                          page.act("demo", {
                            label: "school Browse Universities Directory",
                          })
                        }
                      >
                        <Icon
                          name="school"
                          className="material-symbols-outlined text-[18px]"
                        />
                        {" Browse Universities Directory "}
                      </button>
                      <Link
                        to="/research-areas"
                        className="px-4 py-2.5 rounded-lg bg-surface-container-low text-primary font-label-md text-label-md hover:bg-surface-container transition-colors inline-flex items-center gap-2"
                      >
                        <Icon
                          name="category"
                          className="material-symbols-outlined text-[18px]"
                        />
                        {" Explore Research Areas "}
                      </Link>
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
