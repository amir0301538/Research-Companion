import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";

export default function ScholarCitationComparisonSection() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg mb-space-xl">
      <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-space-md">
            <div className="flex items-center gap-space-sm">
              <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
                <Icon
                  name="format_quote"
                  className="material-symbols-outlined text-[18px]"
                />
              </div>
              <div>
                <h3 className="font-title-md text-title-md text-primary">
                  {"Scholar Citation Comparison"}
                </h3>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  {"Cumulative citation count per investigator"}
                </span>
              </div>
            </div>
            <span className="font-label-sm text-label-sm text-secondary font-bold">
              {"Total: 2,861 Citations"}
            </span>
          </div>
          <div className="space-y-space-md my-space-sm">
            <div>
              <div className="flex justify-between items-center mb-1 text-label-md font-label-md">
                <span className="font-semibold text-primary">
                  {"Prof. Dr. Umar Shahbaz Khan"}
                </span>
                <span className="font-bold text-primary">
                  {"2,375 (83.0%)"}
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-surface-container-low overflow-hidden">
                <div
                  className="bg-secondary h-full rounded-full"
                  style={{ width: "83%" }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-1 text-label-md font-label-md">
                <span className="font-semibold text-primary">
                  {"Takreem Haider"}
                </span>
                <span className="font-bold text-primary">{"235 (8.2%)"}</span>
              </div>
              <div className="w-full h-3 rounded-full bg-surface-container-low overflow-hidden">
                <div
                  className="bg-secondary-container h-full rounded-full"
                  style={{ width: "8.2%" }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-1 text-label-md font-label-md">
                <span className="font-semibold text-primary">
                  {"Dr Mansoor Ahmed Khan"}
                </span>
                <span className="font-bold text-primary">{"221 (7.7%)"}</span>
              </div>
              <div className="w-full h-3 rounded-full bg-surface-container-low overflow-hidden">
                <div
                  className="bg-primary-container h-full rounded-full"
                  style={{ width: "7.7%" }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-1 text-label-md font-label-md">
                <span className="font-semibold text-primary">
                  {"Dr. Muhammad Sajid Qureshi"}
                </span>
                <span className="font-bold text-primary">{"30 (1.1%)"}</span>
              </div>
              <div className="w-full h-3 rounded-full bg-surface-container-low overflow-hidden">
                <div
                  className="bg-outline h-full rounded-full"
                  style={{ width: "1.1%" }}
                ></div>
              </div>
            </div>
          </div>
        </div>
        <div className="pt-4 border-t border-surface-container flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm">
          <span>{"Verified Google Scholar citations"}</span>
          <span className="text-secondary font-medium">{"Live sync"}</span>
        </div>
      </div>
      <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-space-md">
            <div className="flex items-center gap-space-sm">
              <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
                <Icon
                  name="stacked_bar_chart"
                  className="material-symbols-outlined text-[18px]"
                />
              </div>
              <div>
                <h3 className="font-title-md text-title-md text-primary">
                  {"Publication Citation Analysis"}
                </h3>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  {"Itemized per-paper citation distribution"}
                </span>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
              {" Granular View "}
            </span>
          </div>
          <div className="h-48 w-full rounded-xl bg-surface-container-low flex flex-col items-center justify-center p-6 text-center my-space-xs">
            <div className="w-10 h-10 rounded-full bg-surface-container-lowest text-secondary flex items-center justify-center shadow-sm mb-2.5">
              <Icon
                name="find_in_page"
                className="material-symbols-outlined text-[22px]"
              />
            </div>
            <p className="font-title-md text-title-md text-primary font-semibold mb-1">
              {
                " 42 of 178 publication records have unavailable citation counts "
              }
            </p>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm mb-3">
              {
                " Publication-level citation analysis will appear when relevant individual records are loaded. "
              }
            </p>
            <Link
              to="/publications"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-on-primary font-title-md text-title-md hover:bg-primary-container shadow-sm transition-all"
            >
              <Icon
                name="library_books"
                className="material-symbols-outlined text-[18px]"
              />
              {" Browse Publications "}
            </Link>
          </div>
        </div>
        <div className="pt-4 border-t border-surface-container flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm">
          <span>{"Citation distribution will feature percentile curves"}</span>
          <span className="text-secondary font-medium">
            {"136 parsed records"}
          </span>
        </div>
      </div>
    </section>
  );
}
