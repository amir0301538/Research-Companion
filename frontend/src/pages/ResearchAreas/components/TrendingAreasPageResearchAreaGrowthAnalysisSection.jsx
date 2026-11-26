import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function ResearchAreaGrowthAnalysisSection() {
  const page = usePage();
  return (
    <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm space-y-space-md">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md">
        <div>
          <h3 className="font-headline-sm text-headline-sm text-on-surface">
            {"Research Area Growth Analysis"}
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {
              " Compare publication activity across academic disciplines using a consistent time period. "
            }
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-space-sm">
          <div className="relative w-64">
            <Icon
              name="search"
              className="material-symbols-outlined absolute left-3 top-2.5 text-[18px] text-outline"
            />
            <input
              placeholder="Filter research disciplines..."
              type="text"
              className="w-full h-10 pl-9 pr-3 rounded-lg bg-surface-container-low font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none"
              value={page.values["q"] ?? ""}
              onChange={(event) => page.setField("q", event.target.value)}
              aria-label="Filter research disciplines..."
              name="q"
            />
          </div>
          <select
            className="h-10 px-3 rounded-lg bg-surface-container-low font-label-md text-label-md text-on-surface-variant focus:outline-none cursor-pointer"
            value={page.values["field-4"] ?? "All Trends"}
            onChange={(event) => page.setField("field-4", event.target.value)}
            aria-label="Field 4"
            name="field-4"
          >
            <option value="All Trends">{"All Trends"}</option>
            <option value="Increasing">{"Increasing"}</option>
            <option value="Stable">{"Stable"}</option>
            <option value="Decreasing">{"Decreasing"}</option>
            <option value="Insufficient Data">{"Insufficient Data"}</option>
          </select>
          <select
            className="h-10 px-3 rounded-lg bg-surface-container-low font-label-md text-label-md text-on-surface-variant focus:outline-none cursor-pointer"
            value={page.values["sort"] ?? "name"}
            onChange={(event) => page.setField("sort", event.target.value)}
            aria-label="Sort"
            name="sort"
          >
            <option value="name">{"Sort by Volume"}</option>
            <option value="name">{"Sort by Velocity"}</option>
          </select>
        </div>
      </div>
      <div className="overflow-x-auto rounded-lg bg-surface-container-lowest">
        <div
          className="table-scroll"
          tabIndex={0}
          role="region"
          aria-label="Scrollable data table"
        >
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm tracking-wider uppercase">
                <th className="py-3 px-4 font-semibold">{"Research Area"}</th>
                <th className="py-3 px-4 font-semibold text-right">
                  {"Previous Period Pubs"}
                </th>
                <th className="py-3 px-4 font-semibold text-right">
                  {"Current Period Pubs"}
                </th>
                <th className="py-3 px-4 font-semibold text-right">
                  {"Net Change"}
                </th>
                <th className="py-3 px-4 font-semibold text-right">
                  {"Growth Rate"}
                </th>
                <th className="py-3 px-4 font-semibold text-center">
                  {"Trend Direction"}
                </th>
                <th className="py-3 px-4 font-semibold text-right">
                  {"Actions"}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan="7" className="py-16 px-4">
                  <div className="flex flex-col items-center justify-center text-center max-w-md mx-auto space-y-space-sm">
                    <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-outline">
                      <Icon
                        name="bar_chart"
                        className="material-symbols-outlined text-[24px]"
                      />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-title-md text-title-md text-on-surface">
                        {"No Calculated Research Trends Available"}
                      </h4>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {
                          " Research-area growth analysis will become available when publication classification and research trend processing are completed. Current baseline: 178 unassigned publications. "
                        }
                      </p>
                    </div>
                    <div className="flex items-center gap-space-sm pt-2">
                      <button
                        className="px-4 py-2 rounded-lg bg-secondary text-on-secondary font-title-md text-title-md shadow-sm hover:opacity-95 transition-opacity"
                        type="button"
                        onClick={() => page.go("/research-areas")}
                      >
                        {" Explore Research Areas "}
                      </button>
                      <button
                        className="px-4 py-2 rounded-lg bg-surface-container-low text-on-surface font-title-md text-title-md hover:bg-surface-container transition-colors"
                        type="button"
                        onClick={() => page.go("/analytics")}
                      >
                        {" View Research Analytics "}
                      </button>
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
