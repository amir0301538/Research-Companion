import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";

export default function ExploreUniversityResearchPerformanceSection() {
  return (
    <div className="rounded-xl bg-surface-container-lowest p-space-xl shadow-sm relative overflow-hidden">
      <div className="max-w-3xl mb-space-lg">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label-sm text-label-sm bg-surface-container text-secondary font-semibold uppercase tracking-wider mb-2">
          <Icon
            name="analytics"
            className="material-symbols-outlined text-[15px]"
          />
          <span>{"Research Intelligence"}</span>
        </div>
        <h2 className="font-headline-md text-headline-md text-primary tracking-tight">
          {"Explore University Research Performance"}
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant mt-1">
          {
            " Research Companion helps you understand university research performance within selected academic research areas. "
          }
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
        <div className="p-space-lg rounded-xl bg-surface-container-low flex flex-col justify-between group hover:bg-surface-container transition-colors">
          <div>
            <div className="w-10 h-10 rounded-lg bg-surface-container-lowest text-primary flex items-center justify-center mb-space-md shadow-sm">
              <Icon
                name="leaderboard"
                className="material-symbols-outlined text-[22px]"
              />
            </div>
            <h3 className="font-title-md text-title-md text-primary font-bold mb-1.5">
              {"Research Area-Based Rankings"}
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-space-lg">
              {
                " Universities can perform differently across academic fields. Area-specific analysis helps identify institutions relevant to a particular research interest. "
              }
            </p>
            <div className="p-space-sm rounded-lg bg-surface-container-lowest mb-space-md flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-outline">
                  {"Discipline Spread"}
                </span>
                <span className="font-label-md text-label-md text-primary font-semibold">
                  {"10 Verified Fields"}
                </span>
              </div>
              <svg
                fill="none"
                viewBox="0 0 100 24"
                xmlns="http://www.w3.org/2000/svg"
                className="w-28 h-8 text-secondary"
              >
                <path
                  d="M2 18L18 12L34 16L50 6L66 14L82 4L98 9"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                ></path>
                <circle cx="98" cy="9" fill="currentColor" r="2.5"></circle>
              </svg>
            </div>
          </div>
          <Link
            to="/rankings/universities"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-on-primary font-title-md text-title-md hover:bg-primary-container transition-all shadow-sm w-full sm:w-auto"
          >
            <span>{"Explore University Rankings"}</span>
            <Icon
              name="trending_up"
              className="material-symbols-outlined text-[18px]"
            />
          </Link>
        </div>
        <div className="p-space-lg rounded-xl bg-surface-container-low flex flex-col justify-between group hover:bg-surface-container transition-colors">
          <div>
            <div className="w-10 h-10 rounded-lg bg-surface-container-lowest text-primary flex items-center justify-center mb-space-md shadow-sm">
              <Icon
                name="insights"
                className="material-symbols-outlined text-[22px]"
              />
            </div>
            <h3 className="font-title-md text-title-md text-primary font-bold mb-1.5">
              {"Academic Research Activity"}
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-space-lg">
              {
                " Explore associated scholars, publications, citation information, and research activity using available dataset records. "
              }
            </p>
            <div className="p-space-sm rounded-lg bg-surface-container-lowest mb-space-md flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-outline">
                  {"Bibliographic Volume"}
                </span>
                <span className="font-label-md text-label-md text-primary font-semibold">
                  {"178 Peer-reviewed entries"}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-2 h-6 rounded-sm bg-secondary"></span>
                <span className="w-2 h-4 rounded-sm bg-secondary/70"></span>
                <span className="w-2 h-7 rounded-sm bg-secondary"></span>
                <span className="w-2 h-3 rounded-sm bg-secondary/40"></span>
              </div>
            </div>
          </div>
          <Link
            to="/analytics"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-lowest text-primary hover:bg-surface-container-high font-title-md text-title-md transition-all shadow-sm w-full sm:w-auto"
          >
            <span>{"View Research Analytics"}</span>
            <Icon
              name="query_stats"
              className="material-symbols-outlined text-[18px]"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
