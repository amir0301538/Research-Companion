import Section1Section from "./components/AdminDashboardPageSection1Section";
import DatasetStructureOverviewSection from "./components/AdminDashboardPageDatasetStructureOverviewSection";
import PublicationClassificationSection from "./components/AdminDashboardPagePublicationClassificationSection";
import ResearchProcessingPipelineSection from "./components/AdminDashboardPageResearchProcessingPipelineSection";
import PublicationsByUniversitySection from "./components/AdminDashboardPagePublicationsByUniversitySection";
import QuickOperationsWorkbenchSection from "./components/AdminDashboardPageQuickOperationsWorkbenchSection";
import Icon from "../../components/common/Icon";
import { usePage } from "../../hooks/PageContext";

export default function AdminDashboardPage() {
  const page = usePage();
  return (
    <main className="relative pt-16 bg-surface min-h-screen px-space-lg pb-space-xl">
      <div className="flex flex-col w-full">
        <div className="relative w-full overflow-hidden">
          <div className="absolute -top-24 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -top-12 left-1/3 w-72 h-72 bg-tertiary-fixed-dim/10 rounded-full blur-2xl pointer-events-none"></div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
            <div className="space-y-space-xs">
              <div className="flex items-center gap-space-xs text-secondary font-label-sm text-label-sm uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                <span>{"System Administration"}</span>
                <span className="text-outline-variant">{"/"}</span>
                <span className="text-on-surface-variant">
                  {"Core Operations"}
                </span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                {"Admin Dashboard"}
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
                {
                  " Monitor academic research data, manage dataset quality, and oversee research-processing operations. "
                }
              </p>
            </div>
            <div className="flex items-center gap-space-sm shrink-0">
              <button
                className="inline-flex items-center gap-space-xs px-4 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface font-label-md text-label-md shadow-sm hover:bg-surface-container transition-all"
                type="button"
                onClick={() => page.go("/admin/researchers")}
              >
                <Icon
                  name="group"
                  className="material-symbols-outlined text-[18px] text-secondary"
                />
                <span>{"Manage Scholars"}</span>
              </button>
              <button
                className="inline-flex items-center gap-space-xs px-4 py-2.5 rounded-lg bg-primary-container text-on-primary font-label-md text-label-md shadow-sm hover:opacity-95 transition-all"
                type="button"
                onClick={() => page.go("/admin/import")}
              >
                <Icon
                  name="upload_file"
                  className="material-symbols-outlined text-[18px] text-secondary-fixed"
                />
                <span>{"Import Dataset"}</span>
              </button>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-primary-container via-[#1b2b4e] to-primary-container text-on-primary p-space-lg mb-space-xl shadow-md">
            <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
              <Icon
                name="database"
                className="material-symbols-outlined text-[190px]"
              />
            </div>
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
              <div className="flex items-start gap-space-md">
                <div className="w-12 h-12 rounded-xl bg-surface-container-lowest/10 backdrop-blur flex items-center justify-center shrink-0">
                  <Icon
                    name="database"
                    className="material-symbols-outlined text-tertiary-fixed text-[26px]"
                  />
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-secondary/30 text-secondary-fixed font-label-sm text-label-sm mb-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary-fixed animate-pulse"></span>
                    {" Oracle DBMS Active Instance "}
                  </div>
                  <h2 className="font-headline-sm text-headline-sm text-on-primary">
                    {
                      " Welcome, Administrator — Research Data Management Portal "
                    }
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-primary-container mt-1 max-w-3xl">
                    {" Connected to enterprise repository "}
                    <span className="font-title-md text-on-primary">
                      {"RESEARCH_COMPANION"}
                    </span>
                    {
                      ". Currently managing 16 synchronized relation tables, 22 foreign keys, and 385 imported academic records across Pakistani higher-education cohorts. "
                    }
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-space-lg self-start lg:self-center pl-space-md lg:pl-0">
                <div className="text-right">
                  <div className="font-label-sm text-label-sm text-on-primary-container uppercase tracking-wider">
                    {"Sync Integrity"}
                  </div>
                  <div className="font-title-md text-title-md text-tertiary-fixed font-semibold">
                    {"99.2% Normalized"}
                  </div>
                </div>
                <div className="h-8 w-px bg-surface-container-highest/20"></div>
                <div className="text-right">
                  <div className="font-label-sm text-label-sm text-on-primary-container uppercase tracking-wider">
                    {"Storage Engine"}
                  </div>
                  <div className="font-title-md text-title-md text-on-primary font-semibold">
                    {"Future Oracle target (demo)"}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Section1Section />
          <DatasetStructureOverviewSection />
          <PublicationClassificationSection />
          <ResearchProcessingPipelineSection />
          <PublicationsByUniversitySection />
          <QuickOperationsWorkbenchSection />
        </div>
      </div>
    </main>
  );
}
