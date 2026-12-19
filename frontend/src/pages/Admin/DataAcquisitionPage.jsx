import GoogleScholarCollectionPipelineArchitectureSection from "./components/DataAcquisitionPageGoogleScholarCollectionPipelineArchitectureSection";
import Section2Section from "./components/DataAcquisitionPageSection2Section";
import AcademicExtractionPipelineSequenceSection from "./components/DataAcquisitionPageAcademicExtractionPipelineSequenceSection";
import CollectScholarProfileDataSection from "./components/DataAcquisitionPageCollectScholarProfileDataSection";
import ExtractedRecordsStagingPreviewSection from "./components/DataAcquisitionPageExtractedRecordsStagingPreviewSection";
import Icon from "../../components/common/Icon";
import SourceDialog from "../../components/ui/SourceDialog";
import { usePage } from "../../hooks/PageContext";

export default function DataAcquisitionPage() {
  const page = usePage();
  return (
    <main className="relative pt-16 bg-surface min-h-screen px-space-lg pb-space-xl">
      <div className="flex flex-col w-full">
        <div className="max-w-[1440px] w-full mx-auto space-y-space-lg">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md pb-space-xs">
            <div className="space-y-space-xs max-w-3xl">
              <div className="flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant">
                <span>{"Admin Dashboard"}</span>
                <Icon
                  name="chevron_right"
                  className="material-symbols-outlined text-[14px]"
                />
                <span className="text-secondary font-title-md">
                  {"Google Scholar Data Acquisition"}
                </span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                {" Google Scholar Data Acquisition "}
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                {
                  " Collect publicly available academic scholar and publication metadata, review extracted records, and prepare validated research data for import. "
                }
              </p>
            </div>
            <div className="flex items-center gap-space-sm shrink-0">
              <button
                id="btn-how-it-works"
                className="px-space-md py-2.5 rounded-lg bg-surface-container-lowest text-on-surface shadow-sm hover:bg-surface-container font-label-md text-label-md flex items-center gap-space-xs transition-colors"
                type="button"
                onClick={() =>
                  page.act("explain", {
                    label: "info How Data Collection Works",
                  })
                }
              >
                <Icon
                  name="info"
                  className="material-symbols-outlined text-[18px] text-secondary"
                />
                <span>{"How Data Collection Works"}</span>
              </button>
              <button
                id="btn-import-dataset"
                className="px-space-md py-2.5 rounded-lg bg-primary-container text-on-primary shadow-sm hover:bg-primary font-label-md text-label-md flex items-center gap-space-xs transition-colors"
                type="button"
                onClick={() =>
                  page.act("demo", {
                    label: "cloud_upload Import Existing Dataset",
                  })
                }
              >
                <Icon
                  name="cloud_upload"
                  className="material-symbols-outlined text-[18px] text-tertiary-fixed"
                />
                <span>{"Import Existing Dataset"}</span>
              </button>
            </div>
          </div>
          <GoogleScholarCollectionPipelineArchitectureSection />
          <Section2Section />
          <AcademicExtractionPipelineSequenceSection />
          <CollectScholarProfileDataSection />
          <ExtractedRecordsStagingPreviewSection />
        </div>
        <SourceDialog id="workflow-dialog" title="Research Companion">
          <div
            id="workflow-dialog"
            className="backdrop:bg-primary/50 rounded-xl p-0 shadow-2xl max-w-2xl w-full m-auto bg-surface-container-lowest text-on-surface"
          >
            <div className="p-space-lg space-y-space-md">
              <div className="flex items-center justify-between pb-space-xs">
                <div className="flex items-center gap-space-xs text-primary font-headline-sm text-headline-sm">
                  <Icon
                    name="account_tree"
                    className="material-symbols-outlined text-secondary text-[24px]"
                  />
                  <span>{"Google Scholar Acquisition Pipeline"}</span>
                </div>
                <button
                  aria-label="Close"
                  id="btn-close-dialog"
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors"
                  type="button"
                  onClick={() => page.closeDialog()}
                >
                  <Icon
                    name="close"
                    className="material-symbols-outlined text-[20px]"
                  />
                </button>
              </div>
              <div className="space-y-space-md font-body-md text-body-md text-on-surface-variant leading-relaxed">
                <p>
                  {
                    " The ScholarSphere Google Scholar ingestion pipeline is built to systematically extract scholar citations, co-authorships, and metrics while adhering strictly to academic research attribution requirements. "
                  }
                </p>
                <div className="space-y-2 p-space-md rounded-lg bg-surface-container-low">
                  <div className="font-title-md text-body-md text-primary font-semibold">
                    {"Workflow Phases:"}
                  </div>
                  <ol className="list-decimal list-inside space-y-1.5 font-body-sm text-body-sm">
                    <li>
                      <strong>{"Session Initialization:"}</strong>
                      {
                        " Uses an isolated Chrome user profile to maintain verified session state."
                      }
                    </li>
                    <li>
                      <strong>{"Pagination Extraction:"}</strong>
                      {
                        " Asynchronously collects all publications under the author profile beyond the initial 20 rows."
                      }
                    </li>
                    <li>
                      <strong>{"Attribute Normalization:"}</strong>
                      {
                        " Strips extraneous formatting, identifies unique DOIs, and flags missing venue names."
                      }
                    </li>
                    <li>
                      <strong>{"Staging & Persistence:"}</strong>
                      {
                        " Buffers records in review status before execution into the main Oracle institutional schema."
                      }
                    </li>
                  </ol>
                </div>
              </div>
              <div className="flex justify-end pt-space-xs">
                <button
                  id="btn-dismiss-dialog"
                  className="px-space-md py-2 rounded-lg bg-primary-container text-on-primary font-label-md text-label-md"
                  type="button"
                  onClick={() => page.closeDialog()}
                >
                  {" Dismiss & Return to Workspace "}
                </button>
              </div>
            </div>
          </div>
        </SourceDialog>
      </div>
    </main>
  );
}
