import Section1Section from "./components/ManageResearchersPageSection1Section";
import Section2Section from "./components/ManageResearchersPageSection2Section";
import Section3Section from "./components/ManageResearchersPageSection3Section";
import EditScholarRecordSection from "./components/ManageResearchersPageEditScholarRecordSection";
import Icon from "../../components/common/Icon";
import { usePage } from "../../hooks/PageContext";

export default function ManageResearchersPage() {
  const page = usePage();
  return (
    <main className="relative pt-16 bg-surface min-h-screen px-space-lg pb-space-xl">
      <div className="flex flex-col w-full space-y-space-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md pt-space-xs">
          <div className="space-y-space-xs">
            <div className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
              <span>{"Admin Workspace"}</span>
              <Icon
                name="chevron_right"
                className="material-symbols-outlined text-[14px]"
              />
              <span className="text-secondary font-title-md text-title-md">
                {"Manage Scholars"}
              </span>
            </div>
            <div className="flex items-baseline gap-space-sm">
              <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                {"Manage Scholars"}
              </h1>
              <span className="px-space-xs py-0.5 rounded bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
                {"Admin v2.4"}
              </span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
              {
                " Maintain academic researcher profiles, scholarly metadata, university affiliations, and research-area associations. "
              }
            </p>
          </div>
          <div className="flex items-center gap-space-sm shrink-0">
            <button
              id="collectBtn"
              className="flex items-center gap-space-xs px- space-md py-2.5 rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container font-title-md text-title-md shadow-sm transition-all duration-150"
              type="button"
              onClick={() => page.act("export")}
            >
              <Icon
                name="cloud_download"
                className="material-symbols-outlined text-secondary text-[20px]"
              />
              <span>{"Collect from Google Scholar"}</span>
            </button>
            <button
              id="openNewDrawerBtn"
              className="flex items-center gap-space-xs px-space-lg py-2.5 rounded-lg bg-primary-container text-on-primary hover:bg-primary font-title-md text-title-md shadow-md hover:shadow-lg transition-all duration-150"
              type="button"
              onClick={() => page.act("create", { type: "researchers" })}
            >
              <Icon
                name="person_add"
                className="material-symbols-outlined text-[20px]"
              />
              <span>{"Add Scholar"}</span>
            </button>
          </div>
        </div>
        <Section1Section />
        <Section2Section />
        <Section3Section />
        <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm flex flex-col md:flex-row gap-space-md items-start">
          <div className="w-10 h-10 rounded-lg bg-error-container text-error flex items-center justify-center shrink-0">
            <Icon
              name="gavel"
              className="material-symbols-outlined text-[24px]"
            />
          </div>
          <div className="space-y-1">
            <h3 className="font-title-md text-title-md text-primary">
              {"Scholar Deletion & Foreign Key Integrity Constraints"}
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              {
                " Deleting an academic scholar profile requires prior unlinking of bibliographic entries (e.g. 145 publications for Prof. Khan), cataloged area mappings, and active recommendation graph cache. Cascading hard deletes are intentionally prevented by system policy to preserve publication citation trails and multi-author metadata consistency across datasets. "
              }
            </p>
          </div>
        </div>
        <EditScholarRecordSection />
      </div>
    </main>
  );
}
