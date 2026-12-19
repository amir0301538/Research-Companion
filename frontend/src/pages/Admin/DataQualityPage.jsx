import Section1Section from "./components/DataQualityPageSection1Section";
import MissingCitationCountsSection from "./components/DataQualityPageMissingCitationCountsSection";
import Section3Section from "./components/DataQualityPageSection3Section";
import Section4Section from "./components/DataQualityPageSection4Section";
import ResearchCompanionDataQualityPrinciplesSection from "./components/DataQualityPageResearchCompanionDataQualityPrinciplesSection";
import Icon from "../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../hooks/PageContext";

export default function DataQualityPage() {
  const page = usePage();
  return (
    <main className="relative pt-[72px] min-h-screen bg-surface-container-low">
      <div className="w-full max-w-[1440px] mx-auto p-space-lg lg:p-space-xl">
        <div className="flex flex-col w-full">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md mb-space-lg">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-on-surface-variant font-label-md text-label-md">
                <span className="hover:text-secondary cursor-pointer">
                  {"Admin Dashboard"}
                </span>
                <Icon
                  name="chevron_right"
                  className="material-symbols-outlined text-[14px] text-outline"
                />
                <span className="text-on-surface font-semibold">
                  {"Data Quality Review"}
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm ml-2">
                  {"Audit Cycle Q2-2025"}
                </span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                {"Data Quality Review"}
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl">
                {
                  " Identify incomplete academic metadata, investigate inconsistent records, and improve the reliability of research information across the ingestion graph. "
                }
              </p>
            </div>
            <div className="flex items-center gap-space-sm self-start lg:self-center">
              <Link
                to="/admin/import"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container font-label-md text-label-md shadow-sm transition-all"
              >
                <Icon
                  name="file_upload"
                  className="material-symbols-outlined text-[18px] text-on-surface-variant"
                />
                <span>{"View Dataset Import"}</span>
              </Link>
              <button
                id="refreshAuditBtn"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary-container text-on-primary hover:bg-primary font-label-md text-label-md shadow-sm transition-all"
                type="button"
                onClick={() =>
                  page.act("demo", { label: "sync Refresh Data Quality Audit" })
                }
              >
                <Icon
                  name="sync"
                  className="material-symbols-outlined text-[18px]"
                />
                <span>{"Refresh Data Quality Audit"}</span>
              </button>
            </div>
          </div>
          <Section1Section />
          <MissingCitationCountsSection />
          <div className="flex items-center gap-2 overflow-x-auto border-b border-outline-variant/40 pb-px mb-space-lg">
            <button
              className="px-4 py-2.5 border-b-2 border-primary text-primary font-label-md text-label-md flex items-center gap-2 flex-shrink-0"
              type="button"
              onClick={() =>
                page.act("demo", { label: "All Issues 234 instances" })
              }
            >
              <span>{"All Issues"}</span>
              <span className="px-2 py-0.5 rounded-full bg-primary-container text-on-primary font-label-sm text-[11px]">
                {"234 instances"}
              </span>
            </button>
            <button
              className="px-4 py-2.5 border-b-2 border-transparent text-on-surface-variant hover:text-on-surface font-label-md text-label-md flex items-center gap-2 flex-shrink-0 transition-colors"
              type="button"
              onClick={() => page.act("demo", { label: "Missing Metadata 51" })}
            >
              <span>{"Missing Metadata"}</span>
              <span className="px-2 py-0.5 rounded-full bg-surface-container font-label-sm text-[11px]">
                {"51"}
              </span>
            </button>
            <button
              className="px-4 py-2.5 border-b-2 border-transparent text-on-surface-variant hover:text-on-surface font-label-md text-label-md flex items-center gap-2 flex-shrink-0 transition-colors"
              type="button"
              onClick={() =>
                page.act("demo", { label: "Publication Year Review 5" })
              }
            >
              <span>{"Publication Year Review"}</span>
              <span className="px-2 py-0.5 rounded-full bg-surface-container font-label-sm text-[11px]">
                {"5"}
              </span>
            </button>
            <button
              className="px-4 py-2.5 border-b-2 border-transparent text-on-surface-variant/50 hover:text-on-surface-variant font-label-md text-label-md flex items-center gap-2 flex-shrink-0 transition-colors"
              type="button"
              onClick={() =>
                page.act("demo", { label: "Potential Duplicates 0" })
              }
            >
              <span>{"Potential Duplicates"}</span>
              <span className="px-2 py-0.5 rounded-full bg-surface-container-high font-label-sm text-[11px]">
                {"0"}
              </span>
            </button>
            <button
              className="px-4 py-2.5 border-b-2 border-transparent text-on-surface-variant/50 hover:text-on-surface-variant font-label-md text-label-md flex items-center gap-2 flex-shrink-0 transition-colors"
              type="button"
              onClick={() =>
                page.act("demo", { label: "Relationship Integrity 0" })
              }
            >
              <span>{"Relationship Integrity"}</span>
              <span className="px-2 py-0.5 rounded-full bg-surface-container-high font-label-sm text-[11px]">
                {"0"}
              </span>
            </button>
            <button
              className="px-4 py-2.5 border-b-2 border-transparent text-on-surface-variant hover:text-on-surface font-label-md text-label-md flex items-center gap-2 flex-shrink-0 transition-colors"
              type="button"
              onClick={() =>
                page.act("demo", { label: "Research Area Issues 1" })
              }
            >
              <span>{"Research Area Issues"}</span>
              <span className="px-2 py-0.5 rounded-full bg-surface-container font-label-sm text-[11px]">
                {"1"}
              </span>
            </button>
          </div>
          <Section3Section />
          <Section4Section />
          <ResearchCompanionDataQualityPrinciplesSection />
        </div>
      </div>
    </main>
  );
}
