import AcademicSourceLink from '../../../components/common/AcademicSourceLink';
import PublicationArea from "../../../components/common/PublicationArea";
import FavouriteButton from "../../../components/ui/FavouriteButton";
import RelatedRecords from "../../../components/cards/RelatedRecords";
import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";

export default function PublicationInformationSection() {
  const page = usePage();
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
      <div className="lg:col-span-8 flex flex-col gap-space-lg">
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
          <div className="flex items-center justify-between pb-space-sm mb-space-sm">
            <div className="flex items-center gap-space-xs">
              <Icon
                name="table_chart"
                className="material-symbols-outlined text-primary text-[20px]"
              />
              <h2 className="font-title-md text-title-md text-primary font-bold">
                {page.entityText("Publication Information")}
              </h2>
            </div>
            <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">
              {page.entityText("Record Metadata")}
            </span>
          </div>
          <div className="flex flex-col rounded-lg bg-surface-container-low/50 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-3 p-3.5 bg-surface-container-lowest transition-colors hover:bg-surface-container-low/40">
              <div className="font-label-md text-label-md text-on-surface-variant font-medium">
                {page.entityText("Publication Title")}
              </div>
              <div className="md:col-span-2 font-body-md text-body-md text-primary font-semibold">
                {page.entity?.title}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 p-3.5 bg-surface-container-low/30 transition-colors hover:bg-surface-container-low/60">
              <div className="font-label-md text-label-md text-on-surface-variant font-medium">
                {page.entityText("Authors / Linked Scholars")}
              </div>
              <div className="md:col-span-2 font-body-md text-body-md text-on-surface-variant italic">
                {page.entity?.linkedScholars?.length ? page.entity.linkedScholars.map((scholar,i)=><span key={scholar.id}>{i>0?", ":""}<Link className="text-secondary font-semibold hover:underline" to={`/researchers/${scholar.id}`}>{scholar.name}</Link></span>) : page.entity?.researcherName || "No linked scholar information"}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 p-3.5 bg-surface-container-lowest transition-colors hover:bg-surface-container-low/40">
              <div className="font-label-md text-label-md text-on-surface-variant font-medium">
                {page.entityText("Publication Year")}
              </div>
              <div className="md:col-span-2 font-body-md text-body-md text-outline italic">
                {page.entity?.year ?? "Not available"}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 p-3.5 bg-surface-container-low/30 transition-colors hover:bg-surface-container-low/60">
              <div className="font-label-md text-label-md text-on-surface-variant font-medium">
                {page.entityText("Publication Venue")}
              </div>
              <div className="md:col-span-2 font-body-md text-body-md text-outline italic">
                {page.entity?.venue ?? "Not available"}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 p-3.5 bg-surface-container-lowest transition-colors hover:bg-surface-container-low/40 items-center">
              <div className="font-label-md text-label-md text-on-surface-variant font-medium flex items-center gap-1">
                <span>{page.entityText("Citation Count")}</span>
                <div className="group relative cursor-pointer inline-flex">
                  <Icon
                    name="help"
                    className="material-symbols-outlined text-[15px] text-outline"
                  />
                  <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block w-64 p-2.5 bg-inverse-surface text-inverse-on-surface font-body-sm text-body-sm rounded-lg shadow-xl z-20 pointer-events-none">
                    {page.entityText(
                      " Citation metrics reflect public records indexed across connected scholarly databases. ",
                    )}
                  </div>
                </div>
              </div>
              <div className="md:col-span-2 font-body-md text-body-md text-outline italic">
                {page.entity?.citations ?? "Not recorded"}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 p-3.5 bg-surface-container-low/30 transition-colors hover:bg-surface-container-low/60 items-center">
              <div className="font-label-md text-label-md text-on-surface-variant font-medium">
                {page.entityText("Assigned Research Area")}
              </div>
              <div className="md:col-span-2 font-body-md text-body-md flex items-center gap-2">
                <span className="text-secondary font-medium">
                  {page.entity.areaName ||
                    (page.entity.areaId
                      ? "Research area assigned"
                      : "Unclassified")}
                </span>
                <span className="inline-flex px-2 py-0.5 rounded text-[10px] font-label-sm uppercase bg-surface-container-high text-on-surface-variant">
                  {page.entity.areaId ? "Assigned" : "Unclassified"}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 p-3.5 bg-surface-container-lowest transition-colors hover:bg-surface-container-low/40">
              <div className="font-label-md text-label-md text-on-surface-variant font-medium">
                {page.entityText("Data Source")}
              </div>
              <div className="md:col-span-2 font-body-md text-body-md text-primary font-medium flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-secondary-container"></span>
                {page.entityText(" Google Scholar ")}
              </div>
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
          <div className="flex items-center gap-space-xs">
            <Icon
              name="subject"
              className="material-symbols-outlined text-primary text-[20px]"
            />
            <h2 className="font-title-md text-title-md text-primary font-bold">
              {page.entityText("Abstract")}
            </h2>
          </div>
          <div className="rounded-xl bg-surface-container-low p-space-md flex flex-col md:flex-row items-start gap-space-md">
            <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-on-surface-variant shrink-0">
              <Icon
                name="find_in_page"
                className="material-symbols-outlined text-[22px]"
              />
            </div>
            <div className="flex-1 flex flex-col gap-space-sm">
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                {page.entityText(
                  " An abstract is not available in the current dataset. You may be able to read the abstract or full publication through its original source. ",
                )}
              </p>
              <div className="pt-space-xs">
                <AcademicSourceLink record={page.entity} scholar={false} className="rc-button secondary" />
              </div>
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
          <div>
            <div className="flex items-center gap-space-xs">
              <Icon
                name="person_search"
                className="material-symbols-outlined text-primary text-[20px]"
              />
              <h2 className="font-title-md text-title-md text-primary font-bold">
                {page.entityText("Associated Scholars")}
              </h2>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              {page.entityText(
                "Explore researchers linked to this publication.",
              )}
            </p>
          </div>
          <div className="rounded-xl bg-surface-container-low px-space-md">
            <RelatedRecords type="researchers" />
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-space-xs">
              <Icon
                name="category"
                className="material-symbols-outlined text-primary text-[20px]"
              />
              <h2 className="font-title-md text-title-md text-primary font-bold">
                {page.entityText("Research Area")}
              </h2>
            </div>
          </div>
          <div className="p-space-md rounded-xl bg-surface-container-low">
            <PublicationArea record={page.entity} />
          </div>
        </div>
      </div>
      <div className="lg:col-span-4 flex flex-col gap-space-lg">
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-space-xs">
              <Icon
                name="format_quote"
                className="material-symbols-outlined text-secondary text-[20px]"
              />
              <h3 className="font-title-md text-title-md text-primary font-bold">
                {page.entityText("Citation Information")}
              </h3>
            </div>
            <div className="group relative cursor-help">
              <Icon
                name="info"
                className="material-symbols-outlined text-[18px] text-outline"
              />
              <div className="absolute right-0 top-full mt-2 hidden group-hover:block w-64 p-3 bg-inverse-surface text-inverse-on-surface font-body-sm text-body-sm rounded-lg shadow-xl z-30">
                {page.entityText(
                  " Citations indicate how often a publication has been cited in the available source data. Citations alone do not determine research quality. ",
                )}
              </div>
            </div>
          </div>
          <div className="flex items-baseline gap-space-xs pt-space-xs">
            <span className="font-headline-lg text-headline-lg text-on-surface font-bold">
              {page.entity?.citations ?? "Not recorded"}
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
            {page.entityText(
              " Citation metrics have not yet synced from the primary index provider for this record. ",
            )}
          </p>
          <div className="pt-space-xs">
            <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden flex">
              <div className="w-0 bg-secondary transition-all"></div>
              <div className="w-full bg-outline-variant/30"></div>
            </div>
            <div className="flex justify-between font-label-sm text-label-sm text-outline mt-1.5">
              <span>{page.entityText("Direct Citations: 0")}</span>
              <span>{page.entityText("Index Status: Unresolved")}</span>
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-space-xs">
              <Icon
                name="insights"
                className="material-symbols-outlined text-primary text-[20px]"
              />
              <h3 className="font-title-md text-title-md text-primary font-bold">
                {page.entityText("Publication Performance")}
              </h3>
            </div>
            <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-surface-container-low text-secondary font-medium">
              {page.entityText("BETA")}
            </span>
          </div>
          <div className="flex flex-col gap-space-sm">
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low font-body-sm text-body-sm">
              <span className="text-on-surface-variant">
                {page.entityText("Citation Count")}
              </span>
              <span className="font-semibold text-outline italic">
                {page.entity?.citations ?? "Not recorded"}
              </span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low font-body-sm text-body-sm">
              <span className="text-on-surface-variant">
                {page.entityText("Journal Impact Factor")}
              </span>
              <span className="font-semibold text-outline italic">
                {page.entityText("Not available")}
              </span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low font-body-sm text-body-sm">
              <span className="text-on-surface-variant">
                {page.entityText("Performance Score")}
              </span>
              <span className="font-semibold text-outline italic">
                {page.entityText("Not calculated")}
              </span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low font-body-sm text-body-sm">
              <span className="text-on-surface-variant">
                {page.entityText("Area Recommendation Rank")}
              </span>
              <span className="font-semibold text-outline italic">
                {page.entityText("Not calculated")}
              </span>
            </div>
          </div>
          <div className="p-3 rounded-lg bg-surface-container-high/60 flex items-start gap-2.5">
            <Icon
              name="analytics"
              className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5"
            />
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              {page.entityText(
                " Publication performance scores will be available after the approved scoring method is implemented. ",
              )}
            </p>
          </div>
          <button
            className="w-full inline-flex items-center justify-center gap-space-xs py-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-primary font-label-md text-label-md transition-colors shadow-sm"
            type="button"
            onClick={() => page.go("/recommendations")}
          >
            <Icon
              name="recommend"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{page.entityText("View Recommendations")}</span>
          </button>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
          <div className="flex items-center gap-space-xs">
            <Icon
              name="bookmark"
              className="material-symbols-outlined text-secondary text-[20px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            />
            <h3 className="font-title-md text-title-md text-primary font-bold">
              {page.entityText("Save This Publication")}
            </h3>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            {page.entityText(
              " Keep this publication in your favourites and return to it during your research journey. ",
            )}
          </p>
          <FavouriteButton
            type="publications"
            className="w-full inline-flex items-center justify-center gap-space-xs py-2.5 rounded-lg bg-primary-container text-on-primary font-label-md text-label-md shadow-sm hover:bg-primary transition-all"
          />
          <button
            type="button"
            className="inline-flex items-center justify-center gap-1 font-label-md text-label-md text-secondary hover:text-primary transition-colors text-center pt-1"
            onClick={() =>
              page.act("demo", {
                label: "View My Favourite Publications arrow_forward",
              })
            }
          >
            <span>{page.entityText("View My Favourite Publications")}</span>
            <Icon
              name="arrow_forward"
              className="material-symbols-outlined text-[16px]"
            />
          </button>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-sm">
          <div className="flex items-center gap-space-xs pb-1">
            <Icon
              name="verified_user"
              className="material-symbols-outlined text-primary text-[18px]"
            />
            <h3 className="font-label-md text-label-md text-primary font-bold uppercase tracking-wider">
              {page.entityText("About This Record")}
            </h3>
          </div>
          <div className="space-y-space-sm font-body-sm text-body-sm text-on-surface-variant">
            <div className="flex flex-col gap-0.5">
              <span className="font-semibold text-on-surface">
                {page.entityText("Data Source")}
              </span>
              <span>{page.entityText("Google Scholar index pipeline.")}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-semibold text-on-surface">
                {page.entityText("Completeness Standard")}
              </span>
              <span>
                {page.entityText(
                  "Metadata attributes are parsed asynchronously to protect intellectual integrity. Fields showing ‘Not available’ indicate missing attributes in provider data.",
                )}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-semibold text-on-surface">
                {page.entityText("Transparency Note")}
              </span>
              <span>
                {page.entityText(
                  "Records undergo automated validation prior to citation graph inclusion.",
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
