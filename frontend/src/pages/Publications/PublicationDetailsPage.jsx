import PublicationTitleFromDatabaseSection from "./components/PublicationDetailsPagePublicationTitleFromDatabaseSection";
import PublicationInformationSection from "./components/PublicationDetailsPagePublicationInformationSection";
import Icon from "../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../hooks/PageContext";

export default function PublicationDetailsPage() {
  const page = usePage();
  return (
    <main className="flex-1 pt-[72px] bg-background w-full px-margin-desktop py-space-xl">
      <div className="flex flex-col w-full">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md mb-space-lg">
          <div className="flex items-center gap-space-xs font-body-sm text-body-sm text-on-surface-variant">
            <button
              type="button"
              className="hover:text-secondary transition-colors"
              onClick={() => page.act("demo", { label: "Dashboard" })}
            >
              {page.entityText("Dashboard")}
            </button>
            <Icon
              name="chevron_right"
              className="material-symbols-outlined text-[16px] text-outline"
            />
            <button
              type="button"
              className="hover:text-secondary transition-colors"
              onClick={() => page.act("demo", { label: "Publications" })}
            >
              {page.entityText("Publications")}
            </button>
            <Icon
              name="chevron_right"
              className="material-symbols-outlined text-[16px] text-outline"
            />
            <span className="font-medium text-on-surface">
              {page.entityText("Publication Details")}
            </span>
          </div>
          <Link
            to="/publications"
            className="inline-flex items-center gap-space-xs self-start md:self-auto px-3.5 py-1.5 rounded-lg bg-surface-container-lowest text-on-surface font-label-md text-label-md shadow-sm hover:bg-surface-container transition-colors"
          >
            <Icon
              name="arrow_back"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{page.entityText("Back to Publications")}</span>
          </Link>
        </div>
        <PublicationTitleFromDatabaseSection />
        <PublicationInformationSection />
        <div className="w-full bg-surface-container-lowest rounded-xl p-space-lg shadow-sm mt-space-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-space-md gap-space-sm border-b border-surface-container-high/40">
            <div className="flex items-center gap-space-xs">
              <Icon
                name="auto_stories"
                className="material-symbols-outlined text-primary text-[22px]"
              />
              <h2 className="font-title-md text-title-md text-primary font-bold">
                {page.entityText("Related Publications")}
              </h2>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-space-xs font-label-md text-label-md text-secondary hover:text-primary transition-colors"
              onClick={() => page.act("search")}
            >
              <span>{page.entityText("Publication Search")}</span>
              <Icon
                name="search"
                className="material-symbols-outlined text-[16px]"
              />
            </button>
          </div>
          <div className="py-space-xl flex flex-col items-center justify-center text-center max-w-lg mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-surface-container-high flex items-center justify-center text-secondary mb-space-md shadow-sm">
              <Icon
                name="hub"
                className="material-symbols-outlined text-[28px]"
              />
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary font-semibold mb-space-xs">
              {page.entityText(" Taxonomy Mapping Required ")}
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-space-lg">
              {page.entityText(
                " Related publications are not available until this publication has an assigned research area. ",
              )}
            </p>
            <Link
              to="/publications"
              className="inline-flex items-center gap-space-xs px-5 py-2.5 rounded-lg bg-secondary text-on-secondary font-label-md text-label-md shadow-sm hover:opacity-95 transition-all"
            >
              <Icon
                name="library_books"
                className="material-symbols-outlined text-[18px]"
              />
              <span>{page.entityText("Browse All Publications")}</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
