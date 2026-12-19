import Icon from "../../../components/common/Icon";

export default function GoogleScholarCollectionPipelineArchitectureSection() {
  return (
    <div className="rounded-xl bg-surface-container-low p-space-lg shadow-sm space-y-space-md relative overflow-hidden">
      <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-secondary-fixed/30 blur-3xl pointer-events-none"></div>
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-space-md">
        <div className="flex items-center gap-space-sm">
          <div className="w-10 h-10 rounded-lg bg-surface-container-lowest flex items-center justify-center text-secondary shadow-sm">
            <Icon
              name="terminal"
              className="material-symbols-outlined text-[24px]"
            />
          </div>
          <div>
            <h2 className="font-title-md text-title-md text-primary leading-tight">
              {"Google Scholar Collection Pipeline Architecture"}
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {"Synchronized runtime parameters and engine health monitoring"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-space-xs font-label-sm text-label-sm text-on-surface-variant bg-surface-container-lowest px-3 py-1.5 rounded-lg shadow-sm">
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
          <span>{"Environment: Production Academic Scraper Stage"}</span>
        </div>
      </div>
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-space-sm">
        <div className="p-space-sm rounded-lg bg-surface-container-lowest shadow-sm flex flex-col">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            {"Data Source"}
          </span>
          <span className="font-title-md text-body-md text-primary mt-1 font-semibold truncate">
            {"Google Scholar Profiles"}
          </span>
        </div>
        <div className="p-space-sm rounded-lg bg-surface-container-lowest shadow-sm flex flex-col">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            {"Ingestion Engine"}
          </span>
          <span className="font-title-md text-body-md text-primary mt-1 font-semibold truncate">
            {"Python 3.11 + Playwright"}
          </span>
        </div>
        <div className="p-space-sm rounded-lg bg-surface-container-lowest shadow-sm flex flex-col">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            {"Active Browser"}
          </span>
          <span className="font-title-md text-body-md text-primary mt-1 font-semibold truncate">
            {"Chrome Persistent Context"}
          </span>
        </div>
        <div className="p-space-sm rounded-lg bg-surface-container-lowest shadow-sm flex flex-col">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            {"Workflow Mode"}
          </span>
          <span className="font-title-md text-body-md text-primary mt-1 font-semibold truncate">
            {"Manual / Persistent Session"}
          </span>
        </div>
        <div className="p-space-sm rounded-lg bg-surface-container-lowest shadow-sm flex flex-col">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            {"Scraper Status"}
          </span>
          <div className="mt-1">
            <span className="inline-flex items-center gap-1 bg-surface-container text-on-surface font-label-sm text-label-sm px-2 py-0.5 rounded-md font-semibold">
              <Icon
                name="check_circle"
                className="material-symbols-outlined text-[14px] text-secondary"
              />
              {" Standalone Available "}
            </span>
          </div>
        </div>
        <div className="p-space-sm rounded-lg bg-surface-container-lowest shadow-sm flex flex-col">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            {"Web Integration"}
          </span>
          <div className="mt-1">
            <span className="inline-flex items-center gap-1 bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm px-2 py-0.5 rounded-md font-semibold">
              <Icon
                name="schedule"
                className="material-symbols-outlined text-[14px] text-secondary"
              />
              {" Backend API Pending "}
            </span>
          </div>
        </div>
      </div>
      <div className="relative z-10 flex items-start gap-space-sm p-3 rounded-lg bg-surface-container-highest/60 text-on-surface">
        <Icon
          name="notification_important"
          className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5"
        />
        <div className="font-body-sm text-body-sm leading-relaxed">
          <strong className="font-title-md">
            {"Critical Operational Note:"}
          </strong>
          {
            " The existing Python scraper operates in a standalone local environment. Direct web-based execution and real-time streaming progress will activate upon completion of the Node.js scraper controller bridge. "
          }
        </div>
      </div>
    </div>
  );
}
