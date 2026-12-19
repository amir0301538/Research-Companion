import SavedInterests from "./SavedInterests";
import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";

export default function MyResearchInterestsSection() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
      <div className="lg:col-span-6 rounded-xl bg-surface-container-lowest p-space-lg shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-space-md">
            <div className="flex items-center gap-space-sm">
              <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                <Icon
                  name="sell"
                  className="material-symbols-outlined text-[20px]"
                />
              </div>
              <h3 className="font-title-md text-title-md text-primary">
                {"My Research Interests"}
              </h3>
            </div>
            <span className="font-label-sm text-label-sm text-secondary bg-surface-container-low px-2 py-0.5 rounded-full font-medium">
              {"3 Topics Selected"}
            </span>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
            {
              " Configured domain anchors for personalizing citation pipelines, scholar affinities, and paper discovery feeds. "
            }
          </p>
          <SavedInterests />
        </div>
        <div className="pt-space-lg mt-space-md">
          <Link
            to="/interests"
            className="w-full inline-flex items-center justify-center gap-space-xs py-2.5 px-4 rounded-lg bg-surface-container hover:bg-surface-variant text-primary font-label-md text-label-md transition-colors"
          >
            <Icon
              name="tune"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{"Manage Interests"}</span>
          </Link>
        </div>
      </div>
      <div className="lg:col-span-6 rounded-xl bg-surface-container-lowest p-space-lg shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-space-sm mb-space-md">
            <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary">
              <Icon
                name="bolt"
                className="material-symbols-outlined text-[20px]"
              />
            </div>
            <div>
              <h3 className="font-title-md text-title-md text-primary">
                {"Quick Actions"}
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {"Accelerated entry points into the academic index."}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
            <Link
              to="/researchers"
              className="p-space-md rounded-xl bg-surface-container-low hover:bg-surface-container transition-all group flex flex-col justify-between min-h-[105px]"
            >
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-lg bg-surface-container-lowest flex items-center justify-center text-secondary shadow-sm">
                  <Icon
                    name="person_search"
                    className="material-symbols-outlined text-[20px]"
                  />
                </div>
                <Icon
                  name="arrow_forward"
                  className="material-symbols-outlined text-outline group-hover:text-secondary group-hover:translate-x-1 transition-all text-[20px]"
                />
              </div>
              <div>
                <span className="font-title-md text-title-md text-primary block mt-2">
                  {"Find Scholars"}
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  {"Locate lead investigators"}
                </span>
              </div>
            </Link>
            <Link
              to="/publications"
              className="p-space-md rounded-xl bg-surface-container-low hover:bg-surface-container transition-all group flex flex-col justify-between min-h-[105px]"
            >
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-lg bg-surface-container-lowest flex items-center justify-center text-secondary shadow-sm">
                  <Icon
                    name="menu_book"
                    className="material-symbols-outlined text-[20px]"
                  />
                </div>
                <Icon
                  name="arrow_forward"
                  className="material-symbols-outlined text-outline group-hover:text-secondary group-hover:translate-x-1 transition-all text-[20px]"
                />
              </div>
              <div>
                <span className="font-title-md text-title-md text-primary block mt-2">
                  {"Browse Publications"}
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  {"Browse available publication records"}
                </span>
              </div>
            </Link>
            <Link
              to="/universities"
              className="p-space-md rounded-xl bg-surface-container-low hover:bg-surface-container transition-all group flex flex-col justify-between min-h-[105px]"
            >
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-lg bg-surface-container-lowest flex items-center justify-center text-secondary shadow-sm">
                  <Icon
                    name="school"
                    className="material-symbols-outlined text-[20px]"
                  />
                </div>
                <Icon
                  name="arrow_forward"
                  className="material-symbols-outlined text-outline group-hover:text-secondary group-hover:translate-x-1 transition-all text-[20px]"
                />
              </div>
              <div>
                <span className="font-title-md text-title-md text-primary block mt-2">
                  {"Discover Universities"}
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  {"Institutional repositories"}
                </span>
              </div>
            </Link>
            <Link
              to="/recommendations"
              className="p-space-md rounded-xl bg-surface-container-low hover:bg-surface-container transition-all group flex flex-col justify-between min-h-[105px]"
            >
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-lg bg-surface-container-lowest flex items-center justify-center text-secondary shadow-sm">
                  <Icon
                    name="lightbulb"
                    className="material-symbols-outlined text-[20px]"
                  />
                </div>
                <Icon
                  name="arrow_forward"
                  className="material-symbols-outlined text-outline group-hover:text-secondary group-hover:translate-x-1 transition-all text-[20px]"
                />
              </div>
              <div>
                <span className="font-title-md text-title-md text-primary block mt-2">
                  {"Get Recommendations"}
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  {"Contextual reading matches"}
                </span>
              </div>
            </Link>
          </div>
        </div>
        <div className="mt-space-md p-space-sm rounded-lg bg-surface-container-high/40 flex items-center gap-space-sm text-on-surface-variant">
          <Icon
            name="tips_and_updates"
            className="material-symbols-outlined text-[18px] text-secondary flex-shrink-0"
          />
          <span className="font-body-sm text-body-sm">
            {
              "Tip: Pinning more specific interest keywords yields more nuanced scholar matches."
            }
          </span>
        </div>
      </div>
    </section>
  );
}
