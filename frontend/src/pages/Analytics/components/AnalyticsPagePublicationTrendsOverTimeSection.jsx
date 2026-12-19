import PublicationYearTrend from "../../../components/ui/PublicationYearTrend";
import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";

export default function PublicationTrendsOverTimeSection() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg mb-space-xl">
      <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-space-md">
            <div className="flex items-center gap-space-sm">
              <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
                <Icon
                  name="show_chart"
                  className="material-symbols-outlined text-[18px]"
                />
              </div>
              <div>
                <h3 className="font-title-md text-title-md text-primary">
                  {"Publication Trends Over Time"}
                </h3>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  {"Annual distribution trajectory"}
                </span>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
              {" Temporal "}
            </span>
          </div>
          <PublicationYearTrend />
        </div>
      </div>
      <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-space-md">
            <div className="flex items-center gap-space-sm">
              <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
                <Icon
                  name="hub"
                  className="material-symbols-outlined text-[18px]"
                />
              </div>
              <div>
                <h3 className="font-title-md text-title-md text-primary">
                  {"Publications by Research Area"}
                </h3>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  {"Domain distribution breakdown"}
                </span>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
              {" Categorical "}
            </span>
          </div>
          <div className="h-52 w-full rounded-xl bg-surface-container-low flex flex-col items-center justify-center p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-surface-container-lowest text-on-primary-container flex items-center justify-center shadow-sm mb-3">
              <Icon
                name="donut_large"
                className="material-symbols-outlined text-[24px]"
              />
            </div>
            <p className="font-title-md text-title-md text-primary font-semibold mb-1">
              {"Publication area assignments"}
            </p>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm mb-4">
              {
                "Explore the recorded research areas and their associated publications."
              }
            </p>
            <Link
              to="/research-areas"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface-container-lowest text-secondary font-title-md text-title-md hover:bg-surface-container shadow-sm transition-all"
            >
              <Icon
                name="travel_explore"
                className="material-symbols-outlined text-[18px]"
              />
              {" Explore Research Areas "}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
