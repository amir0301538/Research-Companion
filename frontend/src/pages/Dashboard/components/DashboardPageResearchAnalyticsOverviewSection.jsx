import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";

export default function ResearchAnalyticsOverviewSection() {
  return (
    <section className="flex flex-col gap-space-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
        <div>
          <h2 className="font-headline-sm text-headline-sm text-primary">
            {"Research Analytics Overview"}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {
              "Bibliometric distributions and publication classification metrics."
            }
          </p>
        </div>
        <Link
          to="/analytics"
          className="inline-flex items-center gap-space-xs px-4 py-2 rounded-lg bg-surface-container hover:bg-surface-variant text-primary font-label-md text-label-md transition-colors self-start sm:self-auto"
        >
          <Icon
            name="bar_chart"
            className="material-symbols-outlined text-[18px]"
          />
          <span>{"View Full Analytics"}</span>
        </Link>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-md">
        <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-title-md text-title-md text-primary">
                {"Publication Trends Over Time"}
              </h3>
              <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider font-semibold">
                {"Temporal"}
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-lg">
              {"Explore changes in academic publication activity across years."}
            </p>
          </div>
          <div className="h-56 rounded-lg bg-surface-container-low flex flex-col items-center justify-center p-space-lg text-center">
            <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-outline mb-3">
              <Icon
                name="timeline"
                className="material-symbols-outlined text-[24px]"
              />
            </div>
            <h4 className="font-label-md text-label-md text-on-surface font-semibold mb-1">
              {"Awaiting Classification Baseline"}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm">
              {
                " Research-area publication trends will be available after publication classification and analysis. "
              }
            </p>
          </div>
          <div className="mt-space-md flex items-center justify-between font-label-sm text-label-sm text-outline">
            <span>{"Timespan: Uncalibrated"}</span>
            <span>{"Cohort: collected sample records"}</span>
          </div>
        </div>
        <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-title-md text-title-md text-primary">
                {"Publications by Research Area"}
              </h3>
              <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider font-semibold">
                {"Categorical"}
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-lg">
              {
                "Understand how publications are distributed across academic disciplines."
              }
            </p>
          </div>
          <div className="h-56 rounded-lg bg-surface-container-low flex flex-col justify-center p-space-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="font-label-md text-label-md text-on-surface font-semibold">
                {"Classification Progress"}
              </span>
              <span className="font-label-sm text-label-sm text-outline font-semibold">
                {"0% Completed"}
              </span>
            </div>
            <div className="w-full h-3 rounded-full bg-surface-container-high overflow-hidden">
              <div
                className="h-full bg-secondary transition-all"
                style={{ width: "0%" }}
              ></div>
            </div>
            <div className="mt-2 flex items-center justify-between font-body-sm text-body-sm text-on-surface-variant">
              <span>{"Research-area classification pending."}</span>
              <span>{"Target: available records"}</span>
            </div>
            <div className="mt-space-md p-space-sm rounded-md bg-surface-container-lowest/80 text-center">
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {
                  " Research-area distribution will appear once publications have been assigned to research areas. "
                }
              </p>
            </div>
          </div>
          <div className="mt-space-md flex items-center justify-between font-label-sm text-label-sm text-outline">
            <span>{"Categorization Engine: Standby"}</span>
            <span className="text-secondary font-medium">
              {"Auto-tagger v1.2"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
