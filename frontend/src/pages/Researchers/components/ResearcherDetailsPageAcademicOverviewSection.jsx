import ResearchFocus from "../../../components/ui/ResearchFocus";
import {RelatedScholars,CitationPublicationChart} from "../../../components/ui/ScholarProfileInsights";
import AcademicSourceLink from '../../../components/common/AcademicSourceLink';
import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import RelatedRecords from "../../../components/cards/RelatedRecords";
import { usePage } from "../../../hooks/PageContext";

export default function AcademicOverviewSection({counts,focus}) {
  const page = usePage();
  function openTab(tab) {
    page.setTab(tab);
    document.getElementById("scholar-profile-tabs")?.scrollIntoView({block:"start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
  }
  return (
    <div className="rc-profile-overview">
      <div className="rc-profile-overview-pair">
        <section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
          <div className="flex items-center justify-between pb-space-sm mb-space-md">
            <div className="flex items-center gap-2">
              <Icon
                name="feed"
                className="material-symbols-outlined text-[20px] text-secondary"
              />
              <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                {page.entityText("Academic Overview")}
              </h2>
            </div>
            <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">
              {page.entityText("Bibliographic Summary")}
            </span>
          </div>
          <div className="overflow-x-auto">
            <div
              className="table-scroll"
              tabIndex={0}
              role="region"
              aria-label="Scrollable data table"
            >
              <table className="w-full text-left">
                <tbody className="font-body-md text-body-md divide-y-0">
                  <tr className="bg-surface-container-low/50">
                    <td className="py-3 px-4 font-label-md text-label-md text-on-surface-variant font-semibold w-1/3">
                      {page.entityText("Full Name")}
                    </td>
                    <td className="py-3 px-4 text-on-surface font-medium">
                      {page.entity?.name}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-label-md text-label-md text-on-surface-variant font-semibold">
                      {page.entityText("Affiliated Institution")}
                    </td>
                    <td className="py-3 px-4 text-on-surface font-medium flex items-center gap-2">
                      <span>{page.entity?.universityName}</span>
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-label-sm bg-surface-container text-secondary">
                        {page.entityText("Verified Record")}
                      </span>
                    </td>
                  </tr>
                  <tr className="bg-surface-container-low/50">
                    <td className="py-3 px-4 font-label-md text-label-md text-on-surface-variant font-semibold">
                      {page.entityText("Scholar Status")}
                    </td>
                    <td className="py-3 px-4 text-on-surface">
                      <span className="inline-flex items-center gap-1 font-label-sm text-label-sm font-semibold text-secondary bg-surface-container-high px-2 py-0.5 rounded-full">
                        {page.entityText(" Expert Level ")}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-label-md text-label-md text-on-surface-variant font-semibold">
                      {page.entityText("Linked Publications")}
                    </td>
                    <td className="py-3 px-4 text-on-surface font-semibold">
                      {counts.publications == null ? "Count unavailable" : `${counts.publications} linked publication records`}
                    </td>
                  </tr>
                  <tr className="bg-surface-container-low/50">
                    <td className="py-3 px-4 font-label-md text-label-md text-on-surface-variant font-semibold">
                      {page.entityText("Overall Citations")}
                    </td>
                    <td className="py-3 px-4 text-on-surface font-semibold">
                      {page.entity?.citations == null ? "Not recorded" : Number(page.entity.citations).toLocaleString()}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-label-md text-label-md text-on-surface-variant font-semibold">
                      {page.entityText("H-index Metric")}
                    </td>
                    <td className="py-3 px-4 text-on-surface font-semibold">
                      {page.entity?.hIndex ?? "Not recorded"}
                    </td>
                  </tr>
                  <tr className="bg-surface-container-low/50">
                    <td className="py-3 px-4 font-label-md text-label-md text-on-surface-variant font-semibold">
                      {page.entityText("Associated Research Areas")}
                    </td>
                    <td className="py-3 px-4 text-on-surface font-semibold">
                      {`${counts.areas} associated research areas`}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-label-md text-label-md text-on-surface-variant font-semibold">
                      {page.entityText("Primary Ingestion Source")}
                    </td>
                    <td className="py-3 px-4 text-on-surface">
                      <span className="inline-flex items-center gap-1 font-body-sm text-body-sm text-on-surface-variant">
                        <Icon
                          name="sync"
                          className="material-symbols-outlined text-[16px] text-outline"
                        />
                        {page.entityText(" Google Scholar Repository ")}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <div className="flex flex-col gap-space-lg min-w-0">        <section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
          <div className="flex items-center gap-2 mb-space-md">
            <Icon
              name="domain"
              className="material-symbols-outlined text-[20px] text-secondary"
            />
            <h3 className="font-title-md text-title-md text-on-surface font-semibold">
              {page.entityText("University Affiliation")}
            </h3>
          </div>
          <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-space-sm mb-space-md">
            <div className="flex items-center gap-space-sm">
              <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary flex-shrink-0">
                <Icon
                  name="apartment"
                  className="material-symbols-outlined text-[26px]"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-title-md text-title-md text-on-surface font-bold truncate">
                  {page.entity?.universityName}
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  {page.entityText("Higher Education Institution")}
                </span>
              </div>
            </div>
            <p className="font-body-sm text-body-sm text-outline">
              {page.entityText(
                " Faculty profile and academic department records maintained under institutional registry. ",
              )}
            </p>
          </div>
          <Link
            to={"/universities/" + page.entity.universityId}
            className="w-full py-2.5 px-4 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md font-semibold transition-colors shadow-sm flex items-center justify-center gap-2"
          >
            <Icon
              name="business"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{page.entityText("View University")}</span>
          </Link>
        </section>        <section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
          <div className="flex items-center justify-between mb-space-md">
            <div className="flex items-center gap-2">
              <Icon
                name="source"
                className="material-symbols-outlined text-[20px] text-secondary"
              />
              <h3 className="font-title-md text-title-md text-on-surface font-semibold">
                {page.entityText("Research Data Source")}
              </h3>
            </div>
            <span className="font-label-sm text-label-sm text-on-tertiary-container font-semibold bg-surface-container px-2 py-0.5 rounded">
              {page.entityText("Verified Public")}
            </span>
          </div>
          <div className="space-y-space-sm">
            <div className="flex items-start gap-3">
              <Icon
                name="travel_explore"
                className="material-symbols-outlined text-[20px] text-secondary flex-shrink-0 mt-0.5"
              />
              <div>
                <span className="font-label-md text-label-md text-on-surface font-semibold block">
                  {page.entityText("Google Scholar")}
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  {page.entityText(
                    " Aggregated public bibliographic metrics, citation velocity, and co-authorship indices. ",
                  )}
                </p>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-surface-container-low font-body-sm text-body-sm text-outline">
              {page.entityText(
                " Bibliographic metadata is processed strictly from publicly indexed sources. No private personal data is collected or indexed. ",
              )}
            </div>
            <AcademicSourceLink record={page.entity} scholar={true} className="rc-button secondary" />
          </div>
        </section></div>
      </div>
      <div className="rc-profile-overview-pair">
        <ResearchFocus key={page.entity?.id} type="researchers" id={page.entity?.id} result={focus} compact />
        <CitationPublicationChart state={focus} />
      </div>
      <div className="rc-profile-related">
        <section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
          <div className="flex items-center justify-between mb-space-md">
            <div className="flex items-center gap-2">
              <Icon
                name="category"
                className="material-symbols-outlined text-[20px] text-secondary"
              />
              <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                {`${counts.areas} Associated Research Areas`}
              </h2>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-1 font-label-md text-label-md text-secondary hover:text-primary transition-colors font-medium"
              onClick={() => openTab("areas")}
            >
              <span>{page.entityText("View All Research Areas")}</span>
              <Icon
                name="chevron_right"
                className="material-symbols-outlined text-[16px]"
              />
            </button>
          </div>
          <div className="bg-surface-container-low p-space-md rounded-xl mb-space-md">
            <div className="flex items-start gap-3">
              <Icon
                name="info"
                className="material-symbols-outlined text-secondary text-[20px] flex-shrink-0 mt-0.5"
              />
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                {`${counts.areas} research areas are linked to this scholar.`}
              </p>
            </div>
          </div>
          <RelatedRecords type="researchAreas" />
        </section>
        <RelatedScholars state={focus} />
      </div>
      <section className="rc-scholar-publications bg-surface-container-lowest rounded-xl p-space-lg shadow-sm lg:col-span-12 min-w-0">
        <div className="rc-scholar-publications-heading">
          <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold"><Icon name="article" /> Recent Publications</h2>
          <button type="button" className="rc-scholar-action" onClick={() => openTab("publications")}><span>View All{counts.publications == null ? "" : ` ${counts.publications}`} Publications</span><Icon name="arrow_forward" /></button>
        </div>
        <RelatedRecords type="publications" pageSize={4} />
      </section>
    </div>
  );
}
