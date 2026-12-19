import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function ResearchPublicationTrendsOverTimeSection() {
  const page = usePage();
  return (
    <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm space-y-space-md">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
        <div>
          <h3 className="font-headline-sm text-headline-sm text-on-surface">
            {"Research Publication Trends Over Time"}
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {
              " Compare publication activity across selected academic research areas. "
            }
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-space-sm">
          <div className="inline-flex p-1 rounded-lg bg-surface-container-low font-label-sm text-label-sm">
            <button
              className="px-3 py-1 rounded bg-surface-container-lowest text-secondary shadow-sm font-semibold"
              type="button"
              onClick={() => page.act("demo", { label: "Publication Volume" })}
            >
              {"Publication Volume"}
            </button>
            <button
              className="px-3 py-1 rounded text-on-surface-variant hover:text-on-surface transition-colors"
              type="button"
              onClick={() => page.act("demo", { label: "Growth Velocity" })}
            >
              {"Growth Velocity"}
            </button>
          </div>
          <div className="inline-flex p-1 rounded-lg bg-surface-container-low font-label-sm text-label-sm">
            <button
              className="px-2.5 py-1 rounded bg-surface-container-lowest text-secondary shadow-sm flex items-center gap-1"
              type="button"
              onClick={() => page.setField("chartType", "line")}
            >
              <Icon
                name="show_chart"
                className="material-symbols-outlined text-[16px]"
              />
              <span>{"Line Chart"}</span>
            </button>
            <button
              className="px-2.5 py-1 rounded text-on-surface-variant hover:text-on-surface flex items-center gap-1 transition-colors"
              type="button"
              onClick={() => page.setField("chartType", "bar")}
            >
              <Icon
                name="bar_chart"
                className="material-symbols-outlined text-[16px]"
              />
              <span>{"Bar Chart"}</span>
            </button>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-surface-container-low font-label-sm text-label-sm text-on-surface-variant">
            {" Range: "}
            <span className="font-semibold text-on-surface">
              {"1998 – 2026"}
            </span>
          </div>
        </div>
      </div>
      <div className="relative overflow-hidden rounded-xl bg-surface-container-low/60 p-space-xl flex flex-col items-center justify-center text-center min-h-[360px]">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
          <svg
            fill="none"
            viewBox="0 0 800 260"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full max-w-4xl"
          >
            <path
              d="M 50 210 Q 200 200 350 140 T 750 40"
              stroke="currentColor"
              strokeDasharray="6 6"
              strokeWidth="2.5"
              className="text-outline-variant"
            ></path>
            <path
              d="M 50 230 Q 250 220 450 180 T 750 120"
              stroke="currentColor"
              strokeDasharray="4 4"
              strokeWidth="1.5"
              className="text-outline-variant/60"
            ></path>
            <circle
              cx="350"
              cy="140"
              r="5"
              className="fill-secondary-container"
            ></circle>
            <circle cx="750" cy="40" r="6" className="fill-secondary"></circle>
            <line
              stroke="currentColor"
              strokeDasharray="2 4"
              strokeWidth="1"
              x1="100"
              x2="100"
              y1="20"
              y2="240"
              className="text-outline-variant/40"
            ></line>
            <line
              stroke="currentColor"
              strokeDasharray="2 4"
              strokeWidth="1"
              x1="300"
              x2="300"
              y1="20"
              y2="240"
              className="text-outline-variant/40"
            ></line>
            <line
              stroke="currentColor"
              strokeDasharray="2 4"
              strokeWidth="1"
              x1="500"
              x2="500"
              y1="20"
              y2="240"
              className="text-outline-variant/40"
            ></line>
            <line
              stroke="currentColor"
              strokeDasharray="2 4"
              strokeWidth="1"
              x1="700"
              x2="700"
              y1="20"
              y2="240"
              className="text-outline-variant/40"
            ></line>
          </svg>
        </div>
        <div className="relative z-10 max-w-lg space-y-space-sm">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-surface-container-lowest shadow-sm flex items-center justify-center text-secondary">
            <Icon
              name="query_stats"
              className="material-symbols-outlined text-[32px]"
            />
          </div>
          <div className="space-y-1">
            <h4 className="font-headline-sm text-headline-sm text-on-surface">
              {"Research Trend Analysis Is Not Available Yet"}
            </h4>
            <p className="font-body-md text-body-md text-on-surface-variant">
              {
                " Research-area trends will be displayed after publications have been assigned to their appropriate research areas and trend calculations have been completed. "
              }
            </p>
          </div>
          <div className="pt-2">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container font-label-sm text-label-sm text-on-surface-variant shadow-sm">
              <span className="w-2 h-2 rounded-full bg-secondary-container animate-ping"></span>
              <span>
                {
                  "0 of 178 publications classified (0%) · Classification Queue Active"
                }
              </span>
            </span>
          </div>
          <div className="flex items-center justify-center gap-space-sm pt-4">
            <button
              className="px-4 py-2 rounded-lg bg-secondary text-on-secondary font-title-md text-title-md shadow-sm hover:opacity-95 transition-opacity"
              type="button"
              onClick={() => page.go("/research-areas")}
            >
              {" Explore Research Areas "}
            </button>
            <button
              className="px-4 py-2 rounded-lg bg-surface-container-lowest text-on-surface font-title-md text-title-md shadow-sm hover:bg-surface-container transition-colors"
              type="button"
              onClick={() => page.go("/publications")}
            >
              {" Browse Publications "}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
