import Icon from "../../../components/common/Icon";

export default function ResearchProcessingPipelineSection() {
  return (
    <div className="mb-space-xl">
      <div className="flex items-center justify-between mb-space-md">
        <div>
          <h3 className="font-headline-sm text-headline-sm text-primary">
            {"Research Processing Pipeline"}
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {
              "Lifecycle stages across algorithmic ingestion, analytical modeling, and recommendation systems"
            }
          </p>
        </div>
        <div className="flex items-center gap-2 font-label-sm text-label-sm text-on-surface-variant">
          <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
          {" 2 Operational "}
          <span className="w-2.5 h-2.5 rounded-full bg-tertiary-fixed-dim ml-2"></span>
          {" 1 Exploratory "}
          <span className="w-2.5 h-2.5 rounded-full bg-surface-dim ml-2"></span>
          {" 5 Pending "}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
        <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 left-0 right-0 h-1 bg-secondary"></div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-label-sm text-label-sm font-semibold text-secondary">
                {"01. INGESTION"}
              </span>
              <Icon
                name="smart_toy"
                className="material-symbols-outlined text-secondary text-[20px]"
              />
            </div>
            <h4 className="font-title-md text-title-md text-primary mb-1">
              {"Google Scholar Acquisition"}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
              {
                "Python & Playwright headless scrapers configured for citation velocity extraction."
              }
            </p>
          </div>
          <div>
            <div className="px-2.5 py-1 rounded bg-secondary/10 text-secondary font-label-sm text-label-sm inline-flex items-center gap-1.5 font-semibold">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              {" Workflow Available "}
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 left-0 right-0 h-1 bg-secondary"></div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-label-sm text-label-sm font-semibold text-secondary">
                {"02. PERSISTENCE"}
              </span>
              <Icon
                name="sync_saved_locally"
                className="material-symbols-outlined text-secondary text-[20px]"
              />
            </div>
            <h4 className="font-title-md text-title-md text-primary mb-1">
              {"Dataset Import"}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
              {
                "Oracle DB staging execution with normalized cross-reference mappings."
              }
            </p>
          </div>
          <div>
            <div className="px-2.5 py-1 rounded bg-secondary/10 text-secondary font-label-sm text-label-sm inline-flex items-center gap-1.5 font-semibold">
              <Icon
                name="check_circle"
                className="material-symbols-outlined text-[14px]"
              />
              {" Initial Import (385 Records) "}
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 left-0 right-0 h-1 bg-outline-variant"></div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-label-sm text-label-sm font-semibold text-outline">
                {"03. TAXONOMY"}
              </span>
              <Icon
                name="category"
                className="material-symbols-outlined text-outline text-[20px]"
              />
            </div>
            <h4 className="font-title-md text-title-md text-primary mb-1">
              {"Research-Area Assignment"}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
              {
                "Natural language NLP clustering of titles, abstracts, and venue tokens."
              }
            </p>
          </div>
          <div>
            <div className="px-2.5 py-1 rounded bg-surface-container text-on-surface-variant font-label-sm text-label-sm inline-flex items-center gap-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-outline"></span>
              {" Pending Implementation "}
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 left-0 right-0 h-1 bg-tertiary-fixed-dim"></div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-label-sm text-label-sm font-semibold text-on-tertiary-container">
                {"04. METRICS"}
              </span>
              <Icon
                name="analytics"
                className="material-symbols-outlined text-on-tertiary-container text-[20px]"
              />
            </div>
            <h4 className="font-title-md text-title-md text-primary mb-1">
              {"Research Analytics"}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
              {
                "Aggregated h-index calculators, yearly volume plots, and collaborative vectors."
              }
            </p>
          </div>
          <div>
            <div className="px-2.5 py-1 rounded bg-surface-container-high text-primary font-label-sm text-label-sm inline-flex items-center gap-1.5 font-semibold">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              {" Baseline Ready "}
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 left-0 right-0 h-1 bg-outline-variant"></div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-label-sm text-label-sm font-semibold text-outline">
                {"05. INTELLIGENCE"}
              </span>
              <Icon
                name="social_leaderboard"
                className="material-symbols-outlined text-outline text-[20px]"
              />
            </div>
            <h4 className="font-title-md text-title-md text-primary mb-1">
              {"Influential Scholar Rankings"}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
              {
                "PageRank citation weighting and network centrality scoring engine."
              }
            </p>
          </div>
          <div>
            <div className="px-2.5 py-1 rounded bg-surface-container text-on-surface-variant font-label-sm text-label-sm inline-flex items-center gap-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-outline"></span>
              {" Pending Implementation "}
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 left-0 right-0 h-1 bg-outline-variant"></div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-label-sm text-label-sm font-semibold text-outline">
                {"06. BENCHMARKING"}
              </span>
              <Icon
                name="corporate_fare"
                className="material-symbols-outlined text-outline text-[20px]"
              />
            </div>
            <h4 className="font-title-md text-title-md text-primary mb-1">
              {"Influential Universities"}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
              {
                "Departmental citation aggregates and institutional productivity tiers."
              }
            </p>
          </div>
          <div>
            <div className="px-2.5 py-1 rounded bg-surface-container text-on-surface-variant font-label-sm text-label-sm inline-flex items-center gap-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-outline"></span>
              {" Pending Implementation "}
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 left-0 right-0 h-1 bg-outline-variant"></div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-label-sm text-label-sm font-semibold text-outline">
                {"07. PERSONALIZATION"}
              </span>
              <Icon
                name="recommend"
                className="material-symbols-outlined text-outline text-[20px]"
              />
            </div>
            <h4 className="font-title-md text-title-md text-primary mb-1">
              {"Recommendation Generation"}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
              {
                "Collaborative-filtering and semantic embeddings for related paper feeds."
              }
            </p>
          </div>
          <div>
            <div className="px-2.5 py-1 rounded bg-surface-container text-on-surface-variant font-label-sm text-label-sm inline-flex items-center gap-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-outline"></span>
              {" Pending Implementation "}
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 left-0 right-0 h-1 bg-outline-variant"></div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-label-sm text-label-sm font-semibold text-outline">
                {"08. HORIZONS"}
              </span>
              <Icon
                name="timeline"
                className="material-symbols-outlined text-outline text-[20px]"
              />
            </div>
            <h4 className="font-title-md text-title-md text-primary mb-1">
              {"Current Research Focus"}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
              {
                "Temporal keyword drift analysis detecting contemporary academic frontiers."
              }
            </p>
          </div>
          <div>
            <div className="px-2.5 py-1 rounded bg-surface-container text-on-surface-variant font-label-sm text-label-sm inline-flex items-center gap-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-outline"></span>
              {" Pending Implementation "}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
