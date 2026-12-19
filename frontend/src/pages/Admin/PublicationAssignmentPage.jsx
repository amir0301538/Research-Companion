import Section1Section from "./components/PublicationAssignmentPageSection1Section";
import AnalyticalCapabilitiesTemporarilyBlockedSection from "./components/PublicationAssignmentPageAnalyticalCapabilitiesTemporarilyBlockedSection";
import AutonomousDeepReinforcementMultiAgentFlightFormationsSection from "./components/PublicationAssignmentPageAutonomousDeepReinforcementMultiAgentFlightFormationsSection";
import Content5StepClassificationGovernanceFrameworkSection from "./components/PublicationAssignmentPageContent5StepClassificationGovernanceFrameworkSection";
import Icon from "../../components/common/Icon";
import SourceDialog from "../../components/ui/SourceDialog";
import { Link } from "react-router-dom";
import { usePage } from "../../hooks/PageContext";

export default function PublicationAssignmentPage() {
  const page = usePage();
  return (
    <main className="relative pt-[72px] min-h-screen bg-surface-container-low">
      <div className="w-full max-w-[1440px] mx-auto p-space-lg lg:p-space-xl">
        <div className="flex flex-col w-full gap-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider">
                <span>{"Admin Dashboard"}</span>
                <Icon
                  name="chevron_right"
                  className="material-symbols-outlined text-[14px]"
                />
                <span className="text-secondary font-semibold">
                  {"Publication Area Assignment"}
                </span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
                {" Publication Research-Area Assignment "}
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl">
                {
                  " Review publication metadata and assign appropriate academic research areas to support reliable research analytics, thematic citation velocity, and downstream recommendation engines. "
                }
              </p>
            </div>
            <div className="flex items-center gap-space-sm flex-shrink-0">
              <button
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors font-label-md text-label-md"
                type="button"
                onClick={() =>
                  page.act("explain", {
                    label: "help_center How Classification Works",
                  })
                }
              >
                <Icon
                  name="help_center"
                  className="material-symbols-outlined text-[18px]"
                />
                <span>{"How Classification Works"}</span>
              </button>
              <Link
                to="/admin/research-areas"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-container text-on-primary hover:opacity-95 shadow-sm transition-all font-label-md text-label-md"
              >
                <Icon
                  name="account_tree"
                  className="material-symbols-outlined text-[18px]"
                />
                <span>{"Manage Research Areas"}</span>
              </Link>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-xl bg-surface-container-lowest p-space-lg shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md relative z-10">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-surface-container-highest text-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon
                    name="architecture"
                    className="material-symbols-outlined text-[24px]"
                  />
                </div>
                <div className="flex flex-col gap-1 max-w-4xl">
                  <div className="flex items-center gap-2">
                    <span className="font-title-md text-title-md text-primary font-bold">
                      {"Operational Baseline Notice"}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-[11px] tracking-wide uppercase">
                      {" Phase 1 Ingestion "}
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    {
                      " Automated machine learning classification pipelines are awaiting approved linguistic taxonomy calibration. Publications currently require "
                    }
                    <strong>{"supervised manual classification"}</strong>
                    {
                      ". Note: While affiliated scholars may hold multiple areas of expertise, every confirmed publication must map to "
                    }
                    <strong>{"strictly one definitive research area"}</strong>
                    {" to maintain statistical integrity. "}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap lg:flex-nowrap items-center gap-2 flex-shrink-0">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  <span className="w-2 h-2 rounded-full bg-error"></span>
                  <span>
                    {"Engine: "}
                    <span className="font-semibold text-on-surface">
                      {"Unconfigured"}
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  <span className="w-2 h-2 rounded-full bg-outline"></span>
                  <span>
                    {"NLP Pipeline: "}
                    <span className="font-semibold text-on-surface">
                      {"Pending Approval"}
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-tertiary-container text-tertiary-fixed font-label-sm text-label-sm">
                  <span className="w-2 h-2 rounded-full bg-tertiary-fixed"></span>
                  <span>
                    {"Supervised Review: "}
                    <span className="font-semibold text-on-primary">
                      {"Active"}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
          <Section1Section />
          <AnalyticalCapabilitiesTemporarilyBlockedSection />
          <AutonomousDeepReinforcementMultiAgentFlightFormationsSection />
          <Content5StepClassificationGovernanceFrameworkSection />
          <SourceDialog
            id="governance-modal"
            title="Academic Classification Framework"
          >
            <div
              id="governance-modal"
              className="flex items-center justify-center bg-primary/60 backdrop-blur-sm"
            >
              <div className="w-full max-w-2xl bg-surface-container-lowest rounded-xl p-space-xl shadow-xl flex flex-col gap-space-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon
                      name="school"
                      className="material-symbols-outlined text-secondary text-[24px]"
                    />
                    <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                      {"Academic Classification Framework"}
                    </h3>
                  </div>
                  <button
                    aria-label="Close"
                    className="p-1 rounded-lg hover:bg-surface-container text-on-surface-variant"
                    type="button"
                    onClick={() => page.closeDialog()}
                  >
                    <Icon
                      name="close"
                      className="material-symbols-outlined text-[20px]"
                    />
                  </button>
                </div>
                <div className="space-y-3 font-body-md text-body-md text-on-surface">
                  <p>
                    {" In "}
                    <strong>{"ScholarSphere"}</strong>
                    {
                      ", publication classification maintains a rigorous distinction between "
                    }
                    <em>{"scholar affiliation"}</em>
                    {" and "}
                    <em>{"publication classification"}</em>
                    {": "}
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-body-sm font-body-sm text-on-surface-variant">
                    <li>
                      <strong>{"Scholars have N Research Areas:"}</strong>
                      {
                        " A faculty researcher may actively publish across diverse domains such as Cloud Computing, Applied AI, and Healthcare Informatics."
                      }
                    </li>
                    <li>
                      <strong>
                        {"Publications have exactly 1 Research Area:"}
                      </strong>
                      {
                        " For statistical reproducibility, every publication must be attributed to an exclusive primary research discipline. This prevents duplicate citation weighting in comparative charts."
                      }
                    </li>
                    <li>
                      <strong>{"Pending Engine Integration:"}</strong>
                      {
                        " Once NLP taxonomy classification is verified, candidates will be automatically tagged with a confidence coefficient for one-click admin confirmation."
                      }
                    </li>
                  </ul>
                </div>
                <div className="p-space-md rounded-lg bg-surface-container-low flex items-center justify-between">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    {"Need to modify cataloged research disciplines?"}
                  </span>
                  <Link
                    to="/admin/research-areas"
                    className="font-label-sm text-label-sm text-secondary hover:underline font-semibold"
                  >
                    {" Open Discipline Catalog "}
                  </Link>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    className="px-4 py-2 rounded-lg bg-primary text-on-primary font-label-md text-label-md font-semibold hover:opacity-95"
                    type="button"
                    onClick={() =>
                      page.act("demo", { label: "Understood & Return" })
                    }
                  >
                    {" Understood & Return "}
                  </button>
                </div>
              </div>
            </div>
          </SourceDialog>
          <div
            id="assignment-toast"
            className="fixed bottom-6 right-6 z-50 transform translate-y-24 opacity-0 transition-all duration-300 pointer-events-none"
          >
            <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary-container text-on-primary shadow-lg border border-secondary/20">
              <Icon
                name="check_circle"
                className="material-symbols-outlined text-secondary-fixed text-[20px]"
              />
              <span className="font-body-md text-body-md text-on-primary">
                {"Classification saved successfully."}
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
