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
          <div className="h-52 w-full rounded-xl bg-surface-container-low flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
            <svg
              preserveAspectRatio="none"
              viewBox="0 0 400 150"
              className="absolute inset-0 w-full h-full opacity-20"
            >
              <path
                d="M0,130 C80,120 120,90 200,95 C280,100 320,40 400,20"
                fill="none"
                stroke="currentColor"
                strokeDasharray="6 4"
                strokeWidth="2"
                className="text-secondary"
              ></path>
            </svg>
            <div className="w-12 h-12 rounded-full bg-surface-container-lowest text-secondary flex items-center justify-center shadow-sm mb-3 z-10">
              <Icon
                name="timeline"
                className="material-symbols-outlined text-[24px]"
              />
            </div>
            <p className="font-title-md text-title-md text-primary font-semibold mb-1 z-10">
              {" Year-over-Year Trajectory "}
            </p>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm z-10">
              {
                " Publication-year data will be visualized when relevant publication-year records are loaded. Research-area trends require publication classification. "
              }
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between pt-4 mt-2 font-label-sm text-label-sm text-on-surface-variant">
          <span>{"Timeline Range: 1998 - 2026"}</span>
          <span>{"Awaiting chronological sequence"}</span>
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
              {" 0 Classified of 178 Imported Publications "}
            </p>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm mb-4">
              {
                " Publications must be classified before meaningful research-area distribution can be calculated. "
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
        <div className="flex items-center justify-between pt-4 mt-2 font-label-sm text-label-sm text-on-surface-variant">
          <span>{"Available Taxonomies: 10"}</span>
          <span className="text-secondary font-medium">
            {"Auto-classifier ready"}
          </span>
        </div>
      </div>
    </section>
  );
}
