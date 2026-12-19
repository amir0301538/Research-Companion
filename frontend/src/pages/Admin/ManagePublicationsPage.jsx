import Section1Section from "./components/ManagePublicationsPageSection1Section";
import Section2Section from "./components/ManagePublicationsPageSection2Section";
import PublicationRecordsSection from "./components/ManagePublicationsPagePublicationRecordsSection";
import Section4Section from "./components/ManagePublicationsPageSection4Section";
import EditPublicationRecordSection from "./components/ManagePublicationsPageEditPublicationRecordSection";
import Icon from "../../components/common/Icon";
import { usePage } from "../../hooks/PageContext";

export default function ManagePublicationsPage() {
  const page = usePage();
  return (
    <main className="relative pt-16 bg-surface min-h-screen px-space-lg pb-space-xl">
      <div className="flex flex-col w-full">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md mb-space-lg">
          <div>
            <div className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md mb-1">
              <span className="hover:text-secondary cursor-pointer transition-colors">
                {"Admin Dashboard"}
              </span>
              <Icon
                name="chevron_right"
                className="material-symbols-outlined text-[14px]"
              />
              <span className="text-primary font-semibold">
                {"Manage Publications"}
              </span>
              <span className="ml-space-sm px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[10px] font-bold uppercase tracking-wider">
                {"Admin Portal"}
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
              {"Manage Publications"}
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl mt-1">
              {
                " Maintain academic publication records, scholar associations, research-area assignments, and bibliographic metadata across institutional repositories. "
              }
            </p>
          </div>
          <div className="flex items-center gap-space-sm shrink-0">
            <button
              className="px-space-md py-2.5 rounded-xl bg-surface-container-lowest text-primary shadow-sm hover:bg-surface-container font-label-md text-label-md flex items-center gap-2 transition-all"
              type="button"
              onClick={() => page.openDialog("edit-drawer-modal")}
            >
              <Icon
                name="upload_file"
                className="material-symbols-outlined text-[18px] text-secondary"
              />
              <span>{"Import Publications"}</span>
            </button>
            <button
              className="px-space-md py-2.5 rounded-xl bg-secondary text-on-secondary shadow-md hover:brightness-105 active:scale-95 font-label-md text-label-md flex items-center gap-2 transition-all"
              type="button"
              onClick={() => page.openDialog("edit-drawer-modal")}
            >
              <Icon
                name="post_add"
                className="material-symbols-outlined text-[18px]"
              />
              <span>{"+ Add Publication"}</span>
            </button>
          </div>
        </div>
        <Section1Section />
        <div className="mb-space-lg p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-space-md">
          <div className="flex items-start gap-space-md">
            <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center text-secondary shrink-0 mt-0.5">
              <Icon
                name="troubleshoot"
                className="material-symbols-outlined text-[22px]"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-title-md text-title-md text-primary">
                  {"Publication Metadata Requires Review"}
                </h2>
                <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                  {"System Audit"}
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                <span className="font-medium text-primary">{"42"}</span>
                {" missing citation counts • "}
                <span className="font-medium text-primary">{"8"}</span>
                {" missing publication venues • "}
                <span className="font-medium text-primary">{"1"}</span>
                {" missing publication year • "}
                <span className="font-medium text-error">{"4"}</span>
                {" publication records dated "}
                <span className="font-mono font-semibold">{"2027"}</span>
                {" requiring review • "}
                <span className="font-medium text-secondary">{"All 178"}</span>
                {" publications awaiting research-area assignment. "}
              </p>
              <p className="text-[11px] text-on-surface-variant mt-1 italic">
                {
                  " * Records may feature multiple anomalies simultaneously; telemetry indicates unique incidence rates. "
                }
              </p>
            </div>
          </div>
          <div className="flex items-center gap-space-xs shrink-0 w-full lg:w-auto justify-end">
            <button
              className="px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md transition-colors"
              type="button"
              onClick={() => page.act("demo", { label: "Review Data Quality" })}
            >
              {" Review Data Quality "}
            </button>
            <button
              className="px-3 py-1.5 rounded-lg bg-secondary text-on-secondary hover:brightness-105 font-label-md text-label-md transition-all shadow-sm"
              type="button"
              onClick={() => page.act("demo", { label: "Classify Areas" })}
            >
              {" Classify Areas "}
            </button>
          </div>
        </div>
        <Section2Section />
        <PublicationRecordsSection />
        <Section4Section />
        <EditPublicationRecordSection />
      </div>
    </main>
  );
}
