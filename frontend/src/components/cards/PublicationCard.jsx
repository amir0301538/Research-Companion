import AcademicSourceLink from "../common/AcademicSourceLink";
import Icon from "../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../hooks/PageContext";
import PublicationArea from "../common/PublicationArea";

export default function PublicationCard({ record }) {
  const page = usePage();
  return (
    <article className="bg-surface-container-lowest rounded-2xl p-space-md shadow-sm hover:shadow-md transition-shadow group flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm font-medium">
              {record.id.toUpperCase()}
            </span>
            <PublicationArea record={record} />
          </div>
        </div>
        <h3 className="font-title-md text-title-md text-primary font-bold group-hover:text-secondary transition-colors">
          {record.title}
        </h3>
        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {"Linked scholars:"}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-surface-container-high text-primary font-label-sm text-label-sm font-medium">
            <Icon
              name="person"
              className="material-symbols-outlined text-[14px] text-secondary"
            />
            {record.linkedScholars?.length ? record.linkedScholars.map((scholar,i)=><span key={scholar.id}>{i>0?", ":""}<Link className="hover:underline" to={`/researchers/${scholar.id}`}>{scholar.name}</Link></span>) : record.researcherName || "No linked scholar information"}
          </span>

        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-3 pt-3 bg-surface-container-low/40 rounded-xl p-3">
          <div>
            <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider block">
              {"Year"}
            </span>
            <span className="font-body-md text-body-md text-primary font-semibold">
              {record.year ?? "Not available"}
            </span>
          </div>
          <div>
            <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider block">
              {"Publication Venue"}
            </span>
            <span
              title={record.venue || "Not available"}
              className="font-body-md text-body-md text-primary font-medium truncate block"
            >
              {record.venue ?? "Not available"}
            </span>
          </div>
          <div>
            <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider block">
              {"Citations"}
            </span>
            <span className="inline-flex items-center gap-1 font-body-md text-body-md text-secondary font-semibold">
              <Icon
                name="format_quote"
                className="material-symbols-outlined text-[16px]"
              />
              {record.citations == null ? "Not recorded" : Number(record.citations).toLocaleString("en-US") + " citations"}
            </span>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between pt-4 mt-2">
        <div className="flex items-center gap-2">
          <Link
            to={"/publications/" + record.id}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary hover:bg-primary-container text-on-primary rounded-xl font-label-md text-label-md font-semibold transition-colors"
          >
            <span>{"View Details"}</span>
            <Icon
              name="chevron_right"
              className="material-symbols-outlined text-[16px]"
            />
          </Link>
          <AcademicSourceLink
            record={record}
            scholar={false}
            className="px-3 py-2 rounded-lg"
          />
        </div>
        <button
          title="Bookmark publication"
          className="p-2 rounded-xl text-outline hover:text-secondary hover:bg-surface-container-high transition-colors"
          type="button"
          onClick={() => page.favourite("publications", record.id)}
          aria-pressed={page.isFavourite("publications", record.id)}
          aria-label="Bookmark publication"
        >
          <Icon
            name="bookmark_border"
            className="material-symbols-outlined text-[20px]"
          />
        </button>
      </div>
    </article>
  );
}
