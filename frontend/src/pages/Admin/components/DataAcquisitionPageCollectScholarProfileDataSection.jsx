import Icon from "../../../components/common/Icon";
import AcquisitionWorkflow from "../../../pages/Admin/components/AcquisitionWorkflow";
import { usePage } from "../../../hooks/PageContext";

export default function CollectScholarProfileDataSection() {
  const page = usePage();
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
      <div className="lg:col-span-7 rounded-xl bg-surface-container-lowest p-space-lg shadow-sm space-y-space-lg">
        <div className="space-y-space-xs">
          <div className="flex items-center gap-space-xs text-secondary font-label-md text-label-md">
            <Icon
              name="tune"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{"Configuration Workspace"}</span>
          </div>
          <h2 className="font-headline-sm text-headline-sm text-primary">
            {"Collect Scholar Profile Data"}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            {
              " Provide a valid Google Scholar profile URL and configure institutional mapping before triggering metadata extraction. "
            }
          </p>
        </div>
        <AcquisitionWorkflow />
      </div>
      <div className="lg:col-span-5 flex flex-col gap-space-md">
        <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm space-y-space-md flex-1 flex flex-col justify-between">
          <div className="space-y-space-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-xs text-secondary font-label-md text-label-md">
                <Icon
                  name="terminal"
                  className="material-symbols-outlined text-[18px]"
                />
                <span>{"Terminal Automation"}</span>
              </div>
              <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-surface-container text-on-surface font-semibold">
                {"Playwright CLI"}
              </span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary">
              {"Existing Python Scraper Workflow (CLI Execution)"}
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              {
                " Until the administrator web-trigger endpoint is enabled, execute the verified Python + Playwright scraper in your terminal: "
              }
            </p>
            <div className="rounded-lg bg-primary-container p-space-md text-on-primary space-y-space-sm shadow-inner relative group">
              <div className="flex items-center justify-between text-on-primary-container font-mono text-[11px] pb-1">
                <span>{"TERMINAL — PYTHON VENV"}</span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-secondary-container"></span>
                  {" bash / zsh / cmd"}
                </span>
              </div>
              <pre className="font-mono text-[12px] leading-relaxed overflow-x-auto whitespace-pre-wrap select-all text-tertiary-fixed font-medium">
                <code id="cli-code-block">
                  {
                    'py run_scraper.py --manual --persistent --url "https://scholar.google.com/citations?user=k7Xk9_wAAAAJ"'
                  }
                </code>
              </pre>
              <div className="pt-1 flex justify-end">
                <button
                  id="btn-copy-command"
                  className="px-3 py-1.5 rounded bg-surface-container-highest/20 hover:bg-surface-container-highest/40 text-on-primary font-label-sm text-label-sm flex items-center gap-1.5 transition-colors"
                  type="button"
                  onClick={() =>
                    page.act("demo", { label: "content_copy Copy Command" })
                  }
                >
                  <Icon
                    name="content_copy"
                    id="copy-icon"
                    className="material-symbols-outlined text-[16px]"
                  />
                  <span id="copy-label">{"Copy Command"}</span>
                </button>
              </div>
            </div>
          </div>
          <div className="space-y-space-xs pt-space-sm">
            <span className="font-label-md text-label-md text-on-surface font-semibold uppercase tracking-wider">
              {"Execution Guidelines"}
            </span>
            <ul className="space-y-2 text-on-surface-variant font-body-sm text-body-sm">
              <li className="flex items-start gap-2">
                <span className="font-semibold text-primary">{"1."}</span>
                <span>
                  {
                    "Requires configured Chrome browser profile with established session cookie persistence."
                  }
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-semibold text-primary">{"2."}</span>
                <span>
                  {
                    "Manual interaction required in browser window if Google Scholar serves anti-bot challenges or CAPTCHA."
                  }
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-semibold text-primary">{"3."}</span>
                <span>
                  {
                    "Extracted JSON/CSV payload must be reviewed in Data Quality stage before Oracle persistence."
                  }
                </span>
              </li>
            </ul>
          </div>
        </div>
        <div className="rounded-xl bg-surface-container-low p-space-md shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-space-sm">
            <div className="w-10 h-10 rounded-lg bg-surface-container-lowest flex items-center justify-center text-secondary">
              <Icon
                name="dataset"
                className="material-symbols-outlined text-[20px]"
              />
            </div>
            <div>
              <div className="font-title-md text-title-md text-primary">
                {"Local JSON Extract Staging"}
              </div>
              <div className="font-body-sm text-body-sm text-on-surface-variant">
                {"Output directory: /data/exports/scholar_2025.json"}
              </div>
            </div>
          </div>
          <button
            id="btn-load-json"
            className="px-space-md py-1.5 rounded-lg bg-surface-container-lowest hover:bg-surface-container text-on-surface font-label-md text-label-md shadow-sm transition-colors"
            type="button"
            onClick={() => page.act("demo", { label: "Load Mock JSON" })}
          >
            {" Load Mock JSON "}
          </button>
        </div>
      </div>
    </div>
  );
}
