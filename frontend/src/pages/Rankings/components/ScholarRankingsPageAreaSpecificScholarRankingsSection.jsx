import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";

export default function AreaSpecificScholarRankingsSection() {
  const page = usePage();
  return (
    <section className="bg-surface-container-lowest rounded-xl shadow-sm mb-space-xl overflow-hidden">
      <div className="p-space-lg flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
        <div>
          <h2 className="font-headline-sm text-headline-sm text-primary">
            {"Area-Specific Scholar Rankings"}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {
              " Compare academic research performance within the selected research area. "
            }
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-space-sm w-full lg:w-auto">
          <div className="relative w-full sm:w-64 flex items-center bg-surface-container-low rounded-lg focus-within:bg-surface-container-lowest transition-all">
            <Icon
              name="search"
              className="material-symbols-outlined text-[18px] text-outline ml-3 pointer-events-none"
            />
            <input
              placeholder="Filter scholars..."
              type="text"
              className="w-full bg-transparent font-body-sm text-body-sm text-on-surface py-2 px-2 focus:outline-none placeholder:text-outline"
              value={page.values["q"] ?? ""}
              onChange={(event) => page.setField("q", event.target.value)}
              aria-label="Filter scholars..."
              name="q"
            />
          </div>
          <div className="relative w-full sm:w-56 flex items-center bg-surface-container-low rounded-lg focus-within:bg-surface-container-lowest transition-all">
            <select
              className="w-full bg-transparent font-body-sm text-body-sm text-on-surface py-2 px-3 pr-8 focus:outline-none cursor-pointer"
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
              className="material-symbols-outlined text-[16px] text-outline absolute right-2.5 pointer-events-none"
            />
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <div
          className="table-scroll"
          tabIndex={0}
          role="region"
          aria-label="Scrollable data table"
        >
          <table className="w-full text-left font-body-sm text-body-sm">
            <thead className="bg-surface-container text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider font-semibold">
              <tr>
                <th className="py-3 px-4">{"Rank"}</th>
                <th className="py-3 px-4">{"Scholar"}</th>
                <th className="py-3 px-4">{"University"}</th>
                <th className="py-3 px-4">{"Research Area"}</th>
                <th className="py-3 px-4 text-center">{"Area Publications"}</th>
                <th className="py-3 px-4 text-center">{"Area Citations"}</th>
                <th className="py-3 px-4 text-right">{"Influence Score"}</th>
                <th className="py-3 px-4 text-right">{"Actions"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan="8" className="py-16 px-6 text-center">
                  <div className="max-w-md mx-auto flex flex-col items-center">
                    <div className="w-16 h-16 rounded-2xl bg-surface-container flex items-center justify-center text-secondary mb-space-md">
                      <Icon
                        name="shield"
                        className="material-symbols-outlined text-[36px]"
                      />
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-primary mb-2">
                      {"Scholar Rankings Are Not Available Yet"}
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant mb-space-lg leading-relaxed">
                      {
                        " Area-specific scholar rankings will be available after publication research-area classification and influence calculations are completed. Research Companion currently contains "
                      }
                      <span className="font-semibold text-on-surface">
                        {"collected publication records"}
                      </span>
                      {", all awaiting research-area assignment. "}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-space-sm">
                      <Link
                        to="/researchers"
                        className="px-4 py-2 rounded-lg bg-primary text-on-primary font-title-md text-title-md hover:bg-primary-container transition-colors shadow-sm inline-flex items-center gap-1.5"
                      >
                        <Icon
                          name="search"
                          className="material-symbols-outlined text-[18px]"
                        />
                        <span>{"Browse Scholars"}</span>
                      </Link>
                      <Link
                        to="/research-areas"
                        className="px-4 py-2 rounded-lg bg-surface-container-low text-on-surface font-title-md text-title-md hover:bg-surface-container transition-colors inline-flex items-center gap-1.5"
                      >
                        <Icon
                          name="category"
                          className="material-symbols-outlined text-[18px]"
                        />
                        <span>{"Explore Research Areas"}</span>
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
