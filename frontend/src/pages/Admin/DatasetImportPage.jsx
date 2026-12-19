import Section1Section from "./components/DatasetImportPageSection1Section";
import Section2Section from "./components/DatasetImportPageSection2Section";
import Content1ChooseRelationalTargetEntitySection from "./components/DatasetImportPageContent1ChooseRelationalTargetEntitySection";
import Content3AutomatedRecordValidationSuiteSection from "./components/DatasetImportPageContent3AutomatedRecordValidationSuiteSection";
import PreInsertionRecordStagingTableSection from "./components/DatasetImportPagePreInsertionRecordStagingTableSection";
import Icon from "../../components/common/Icon";
import SourceDialog from "../../components/ui/SourceDialog";
import { Link } from "react-router-dom";
import { usePage } from "../../hooks/PageContext";

export default function DatasetImportPage() {
  const page = usePage();
  return (
    <main className="relative pt-[72px] min-h-screen bg-surface-container-low">
      <div className="w-full max-w-[1440px] mx-auto p-space-lg lg:p-space-xl">
        <div className="flex flex-col w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
            <div className="flex flex-col">
              <div className="flex items-center gap-space-xs font-label-sm text-label-sm text-on-surface-variant mb-space-xs">
                <span className="hover:text-on-surface cursor-pointer">
                  {"Admin Dashboard"}
                </span>
                <Icon
                  name="chevron_right"
                  className="material-symbols-outlined text-[14px]"
                />
                <span className="text-secondary font-medium">
                  {"Dataset Import"}
                </span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                {"Dataset Import and Validation"}
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl mt-1">
                {
                  " Upload structured academic research data, validate record quality, review relationships, and prepare approved records for Oracle import. "
                }
              </p>
            </div>
            <div className="flex items-center gap-space-sm flex-shrink-0">
              <Link
                to="/admin/acquisition"
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container-high transition-colors shadow-sm font-label-md text-label-md"
              >
                <Icon
                  name="travel_explore"
                  className="material-symbols-outlined text-[18px] text-secondary"
                />
                <span>{"Open Data Acquisition"}</span>
              </Link>
              <button
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary-container text-on-primary hover:bg-primary transition-colors shadow-sm font-label-md text-label-md"
                type="button"
                onClick={() => page.openDialog("guidelines-modal")}
              >
                <Icon
                  name="menu_book"
                  className="material-symbols-outlined text-[18px]"
                />
                <span>{"Import Guidelines"}</span>
              </button>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-xl bg-surface-container-lowest p-space-md shadow-sm mb-space-lg">
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-space-md">
              <div className="flex items-start md:items-center gap-space-md">
                <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center flex-shrink-0 text-secondary">
                  <Icon
                    name="database"
                    className="material-symbols-outlined text-[24px]"
                  />
                </div>
                <div className="flex flex-col">
                  <div className="flex flex-wrap items-center gap-x-space-md gap-y-1 font-label-sm text-label-sm">
                    <span className="flex items-center gap-1.5 text-on-surface">
                      <span className="w-2 h-2 rounded-full bg-secondary"></span>
                      {" Database: "}
                      <strong className="font-semibold text-primary">
                        {"Future Oracle target (demo)"}
                      </strong>
                    </span>
                    <span className="text-outline-variant">{"•"}</span>
                    <span className="text-on-surface">
                      {"Schema: "}
                      <code className="px-1.5 py-0.5 rounded bg-surface-container text-primary font-mono text-[11px]">
                        {"RESEARCH_COMPANION"}
                      </code>
                    </span>
                    <span className="text-outline-variant">{"•"}</span>
                    <span className="flex items-center gap-1 text-on-tertiary-container">
                      <Icon
                        name="check_circle"
                        className="material-symbols-outlined text-[15px]"
                      />
                      {" Python CSV Importer: "}
                      <strong>{"Not connected in this frontend"}</strong>
                    </span>
                    <span className="text-outline-variant">{"•"}</span>
                    <span className="text-on-surface-variant">
                      {"Baseline Import: "}
                      <strong>{"Illustrative baseline: 385"}</strong>
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    {
                      " These are source-design examples of a future integration. This frontend has no Oracle connection or Python importer. The CSV panel performs browser-local structural validation only. "
                    }
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 self-start xl:self-center">
                <span className="px-2.5 py-1 rounded bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim"></span>
                  {" Demo mode: API not connected "}
                </span>
              </div>
            </div>
          </div>
          <Section1Section />
          <SourceDialog id="breakdown-drawer" title="Research Companion">
            <div
              id="breakdown-drawer"
              className="mb-space-lg p-space-md rounded-xl bg-surface-container-high transition-all"
            >
              <div className="flex items-center justify-between mb-space-sm">
                <div className="flex items-center gap-2">
                  <Icon
                    name="schema"
                    className="material-symbols-outlined text-[18px] text-secondary"
                  />
                  <span className="font-title-md text-title-md text-primary">
                    {"Oracle 21c Schema Entity Census"}
                  </span>
                </div>
                <button
                  aria-label="Close"
                  className="text-on-surface-variant hover:text-on-surface"
                  type="button"
                  onClick={() => page.closeDialog()}
                >
                  <Icon
                    name="close"
                    className="material-symbols-outlined text-[18px]"
                  />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-space-sm">
                <div className="bg-surface-container-lowest p-space-sm rounded-lg shadow-sm">
                  <div className="font-label-sm text-label-sm text-on-surface-variant">
                    {"HEIS"}
                  </div>
                  <div className="font-title-md text-title-md text-primary font-bold mt-0.5">
                    {"4"}
                  </div>
                  <div className="font-body-sm text-[11px] text-on-surface-variant">
                    {"Institutions"}
                  </div>
                </div>
                <div className="bg-surface-container-lowest p-space-sm rounded-lg shadow-sm">
                  <div className="font-label-sm text-label-sm text-on-surface-variant">
                    {"RESEARCH_AREAS"}
                  </div>
                  <div className="font-title-md text-title-md text-primary font-bold mt-0.5">
                    {"10"}
                  </div>
                  <div className="font-body-sm text-[11px] text-on-surface-variant">
                    {"Disciplines"}
                  </div>
                </div>
                <div className="bg-surface-container-lowest p-space-sm rounded-lg shadow-sm">
                  <div className="font-label-sm text-label-sm text-on-surface-variant">
                    {"SCHOLARS"}
                  </div>
                  <div className="font-title-md text-title-md text-primary font-bold mt-0.5">
                    {"4"}
                  </div>
                  <div className="font-body-sm text-[11px] text-on-surface-variant">
                    {"Lead Faculty"}
                  </div>
                </div>
                <div className="bg-surface-container-lowest p-space-sm rounded-lg shadow-sm">
                  <div className="font-label-sm text-label-sm text-secondary font-semibold">
                    {"PUBLICATIONS"}
                  </div>
                  <div className="font-title-md text-title-md text-secondary font-bold mt-0.5">
                    {"178"}
                  </div>
                  <div className="font-body-sm text-[11px] text-on-surface-variant">
                    {"Papers & Articles"}
                  </div>
                </div>
                <div className="bg-surface-container-lowest p-space-sm rounded-lg shadow-sm">
                  <div className="font-label-sm text-label-sm text-on-surface-variant">
                    {"SCHOLAR_PUBS"}
                  </div>
                  <div className="font-title-md text-title-md text-primary font-bold mt-0.5">
                    {"178"}
                  </div>
                  <div className="font-body-sm text-[11px] text-on-surface-variant">
                    {"Author Joins"}
                  </div>
                </div>
                <div className="bg-surface-container-lowest p-space-sm rounded-lg shadow-sm">
                  <div className="font-label-sm text-label-sm text-on-surface-variant">
                    {"SCHOLAR_AREAS"}
                  </div>
                  <div className="font-title-md text-title-md text-primary font-bold mt-0.5">
                    {"11"}
                  </div>
                  <div className="font-body-sm text-[11px] text-on-surface-variant">
                    {"Affiliation Joins"}
                  </div>
                </div>
              </div>
            </div>
          </SourceDialog>
          <Section2Section />
          <Content1ChooseRelationalTargetEntitySection />
          <Content3AutomatedRecordValidationSuiteSection />
          <PreInsertionRecordStagingTableSection />
          <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm mb-space-lg">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-space-lg">
              <div className="flex flex-col max-w-2xl">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
                  <h3 className="font-headline-sm text-headline-sm text-primary">
                    {"Simulated Import Confirmation"}
                  </h3>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {" Batch Summary: "}
                  <strong>{"45 rows parsed"}</strong>
                  {", "}
                  <strong>{"39 approved for direct insertion"}</strong>
                  {", "}
                  <strong>{"6 with non-blocking warnings"}</strong>
                  {", and "}
                  <strong>{"0 blocking errors"}</strong>
                  {". Staging commits to Oracle table "}
                  <code className="font-mono text-secondary">
                    {"PUBLICATIONS"}
                  </code>
                  {" will update research indexes immediately. "}
                </p>
                <label className="mt-space-md flex items-start gap-space-sm cursor-pointer select-none">
                  <input
                    id="approval-checkbox"
                    type="checkbox"
                    className="mt-1 w-4 h-4 rounded text-secondary focus:ring-secondary cursor-pointer"
                    checked={Boolean(page.values["approval-checkbox"])}
                    onChange={(event) =>
                      page.setField("approval-checkbox", event.target.checked)
                    }
                    name="approval-checkbox"
                  />
                  <span className="font-body-sm text-body-sm text-on-surface">
                    {
                      " I have reviewed validation results and approve relational insertion into Oracle DB. I understand that downstream junction records in "
                    }
                    <code className="font-mono text-[11px]">
                      {"SCHOLAR_PUBLICATIONS"}
                    </code>
                    {" will link against these record DOIs. "}
                  </span>
                </label>
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col items-end gap-space-sm w-full lg:w-auto">
                <button
                  disabled
                  id="import-btn"
                  className="w-full sm:w-auto px-6 py-3 rounded-lg bg-secondary text-on-secondary font-title-md text-title-md font-semibold transition-all shadow-md opacity-40 cursor-not-allowed flex items-center justify-center gap-2"
                  type="button"
                  onClick={() => page.openDialog("import-success-modal")}
                >
                  <Icon
                    name="system_update_alt"
                    className="material-symbols-outlined text-[20px]"
                  />
                  <span>{"Import Approved Records"}</span>
                </button>
                <span className="font-label-sm text-[11px] text-on-surface-variant text-right">
                  {
                    " Interactive Prototype: Executes simulated transactional commit "
                  }
                </span>
              </div>
            </div>
          </div>
          <SourceDialog
            id="guidelines-modal"
            title="Academic Dataset Import Guidelines"
          >
            <div
              id="guidelines-modal"
              className="bg-primary/40 backdrop-blur-sm flex items-center justify-center p-space-md"
            >
              <div className="bg-surface-container-lowest rounded-2xl max-w-2xl w-full p-space-lg shadow-xl relative max-h-[921px] overflow-y-auto">
                <div className="flex items-center justify-between pb-space-md">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
                      <Icon
                        name="menu_book"
                        className="material-symbols-outlined text-[20px]"
                      />
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-primary">
                      {"Academic Dataset Import Guidelines"}
                    </h3>
                  </div>
                  <button
                    aria-label="Close"
                    className="text-on-surface-variant hover:text-on-surface p-1 rounded-lg"
                    type="button"
                    onClick={() => page.closeDialog()}
                  >
                    <Icon
                      name="close"
                      className="material-symbols-outlined text-[20px]"
                    />
                  </button>
                </div>
                <div className="space-y-space-md py-space-sm text-on-surface font-body-md text-body-md">
                  <section>
                    <h4 className="font-title-md text-title-md text-primary font-semibold mb-1">
                      {"1. Format Specifications"}
                    </h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {
                        " All datasets must be plain text CSV formatted with standard comma delimiters. Fields containing commas or linebreaks must be escaped with double quotes. Encoding must strictly conform to UTF-8 without BOM. "
                      }
                    </p>
                  </section>
                  <section>
                    <h4 className="font-title-md text-title-md text-primary font-semibold mb-1">
                      {"2. Oracle Relational Integrity"}
                    </h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {
                        " Foreign keys are validated immediately before the execution stage. If you are uploading publications linked to new scholars or institutions, the parent entities must be imported first. "
                      }
                    </p>
                  </section>
                  <section>
                    <h4 className="font-title-md text-title-md text-primary font-semibold mb-1">
                      {"3. Citation Sanity Thresholds"}
                    </h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {
                        " Citation metrics missing from Google Scholar exports are not blocking errors. They default to value "
                      }
                      <code>{"0"}</code>
                      {
                        " and are flagged for enrichment during the nightly Google Scholar update cycle. "
                      }
                    </p>
                  </section>
                  <section className="bg-surface-container-low p-space-sm rounded-lg">
                    <span className="font-label-sm text-label-sm text-secondary font-semibold uppercase tracking-wider">
                      {"Direct Python Importer Reference"}
                    </span>
                    <p className="font-body-sm text-[12px] text-on-surface-variant mt-1">
                      {" Batch scripts are located at "}
                      <code>{"/scripts/oracle_loader.py"}</code>
                      {". Run via terminal: "}
                      <code>
                        {"python -m scripts.oracle_loader --batch=publications"}
                      </code>
                      {". "}
                    </p>
                  </section>
                </div>
                <div className="pt-space-md flex justify-end">
                  <button
                    className="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary font-label-md text-label-md"
                    type="button"
                    onClick={() => page.closeDialog()}
                  >
                    {" Close Guidelines "}
                  </button>
                </div>
              </div>
            </div>
          </SourceDialog>
          <SourceDialog
            id="import-success-modal"
            title="Import Batch Queued Successfully"
          >
            <div
              id="import-success-modal"
              className="bg-primary/40 backdrop-blur-sm flex items-center justify-center p-space-md"
            >
              <div className="bg-surface-container-lowest rounded-2xl max-w-lg w-full p-space-lg shadow-xl text-center">
                <div className="w-14 h-14 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center mx-auto mb-space-sm">
                  <Icon
                    name="task_alt"
                    className="material-symbols-outlined text-[32px]"
                  />
                </div>
                <h3 className="font-headline-sm text-headline-sm text-primary">
                  {"Import Batch Queued Successfully"}
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                  {" 39 records staged and committed to table "}
                  <code className="font-mono text-secondary">
                    {"PUBLICATIONS"}
                  </code>
                  {". 6 warning records cataloged in the Quality Review log. "}
                </p>
                <div className="my-space-md p-space-sm rounded-lg bg-surface-container text-left font-body-sm text-body-sm text-on-surface">
                  <div className="flex justify-between py-1">
                    <span className="text-on-surface-variant">
                      {"Batch Transaction ID:"}
                    </span>
                    <span className="font-mono font-semibold">
                      {"TX-ORA-20250228-0914"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-on-surface-variant">
                      {"Target Table:"}
                    </span>
                    <span className="font-mono">{"PUBLICATIONS"}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-on-surface-variant">
                      {"Database Response:"}
                    </span>
                    <span className="text-on-tertiary-container font-semibold">
                      {"200 OK — 39 Rows Affected"}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-space-sm">
                  <button
                    className="px-4 py-2.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md"
                    type="button"
                    onClick={() => page.closeDialog()}
                  >
                    {" Dismiss "}
                  </button>
                  <Link
                    to="/admin/publications"
                    className="px-5 py-2.5 rounded-lg bg-secondary text-on-secondary font-label-md text-label-md hover:bg-secondary-container"
                  >
                    {" View in Manage Publications "}
                  </Link>
                </div>
              </div>
            </div>
          </SourceDialog>
        </div>
      </div>
    </main>
  );
}
