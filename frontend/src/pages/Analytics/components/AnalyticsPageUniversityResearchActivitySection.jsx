import Icon from "../../../components/common/Icon";
import AnalyticsCharts from "../../../components/charts/AnalyticsCharts";
import { usePage } from "../../../hooks/PageContext";

export default function UniversityResearchActivitySection() {
  const page = usePage();
  return (
    <section className="space-y-space-xl mb-space-xl">
      <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md mb-space-lg">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Icon
                name="corporate_fare"
                className="material-symbols-outlined text-secondary text-[22px]"
              />
              <h3 className="font-headline-sm text-headline-sm text-primary">
                {"University Research Activity"}
              </h3>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {
                " Cross-institutional comparison across represented academic faculty profiles. "
              }
            </p>
          </div>
          <div className="rc-metric-tabs">
            <button
              id="uni-metric-pubs"
              className="rc-metric-tab"
              aria-pressed={(page.values.universityMetric || "pubs") === "pubs"}
              type="button"
              onClick={() => page.setField("universityMetric", "pubs")}
            >
              {" Linked Publications "}
            </button>
            <button
              id="uni-metric-scholars"
              className="rc-metric-tab"
              aria-pressed={(page.values.universityMetric || "pubs") === "scholars"}
              type="button"
              onClick={() => page.setField("universityMetric", "scholars")}
            >
              {" Associated Scholars "}
            </button>
            <button
              id="uni-metric-cites"
              className="rc-metric-tab"
              aria-pressed={(page.values.universityMetric || "pubs") === "cites"}
              type="button"
              onClick={() => page.setField("universityMetric", "cites")}
            >
              {" Overall Scholar Citations "}
            </button>
          </div>
        </div>
        <AnalyticsCharts
          type="universities"
          metric={
            {
              pubs: "publications",
              cites: "citations",
              h: "hIndex",
              scholars: "scholars",
            }[page.values.universityMetric] || "publications"
          }
        />
        <div className="mt-space-md pt-space-sm flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm">
          <span>
            {
              "Note: Reflects linked publications for represented scholars in current dataset."
            }
          </span>
          <span className="text-secondary font-medium">
            {"Showing available dataset metrics"}
          </span>
        </div>
      </div>
      <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md mb-space-lg">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Icon
                name="badge"
                className="material-symbols-outlined text-secondary text-[22px]"
              />
              <h3 className="font-headline-sm text-headline-sm text-primary">
                {"Scholar Research Activity"}
              </h3>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {" Performance metrics linked to cataloged author profiles. "}
            </p>
          </div>
          <div className="rc-metric-tabs">
            <button
              id="sch-metric-pubs"
              className="rc-metric-tab"
              aria-pressed={(page.values.scholarMetric || "pubs") === "pubs"}
              type="button"
              onClick={() => page.setField("scholarMetric", "pubs")}
            >
              {" Linked Publications "}
            </button>
            <button
              id="sch-metric-cites"
              className="rc-metric-tab"
              aria-pressed={(page.values.scholarMetric || "pubs") === "cites"}
              type="button"
              onClick={() => page.setField("scholarMetric", "cites")}
            >
              {" Overall Citations "}
            </button>
            <button
              id="sch-metric-h"
              className="rc-metric-tab"
              aria-pressed={(page.values.scholarMetric || "pubs") === "h"}
              type="button"
              onClick={() => page.setField("scholarMetric", "h")}
            >
              {" H-index "}
            </button>
          </div>
        </div>
        <AnalyticsCharts
          type="researchers"
          metric={
            {
              pubs: "publications",
              cites: "citations",
              h: "hIndex",
              scholars: "scholars",
            }[page.values.scholarMetric] || "publications"
          }
        />
      </div>
    </section>
  );
}
