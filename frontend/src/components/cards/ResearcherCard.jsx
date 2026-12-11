import AcademicSourceLink from "../common/AcademicSourceLink";
import ScholarAvatar from "../common/ScholarAvatar";
import Icon from "../../components/common/Icon";
import { usePage } from "../../hooks/PageContext";
import { formatNumber } from "../../utils/format";

export default function ResearcherCard({ record }) {
  const page = usePage();
  const active = page.isFavourite("researchers", record.id);
  return (
    <div className="group relative flex flex-col justify-between rounded-xl bg-surface-container-lowest p-space-lg shadow-sm hover:shadow-md transition-all">
      <div className="space-y-space-md">
        <div className="flex items-start justify-between gap-space-sm">
          <div className="flex items-start gap-space-sm min-w-0">
            <ScholarAvatar
              record={record}
              shape="square"
              className="shadow-sm"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-title-md text-title-md text-primary font-bold truncate group-hover:text-secondary transition-colors">
                  {record.name}
                </h3>
              </div>
              <div className="flex items-center gap-1.5 text-on-surface-variant font-body-sm text-body-sm mt-0.5 truncate">
                <Icon
                  name="apartment"
                  className="material-symbols-outlined text-[16px] text-outline flex-shrink-0"
                />
                <span className="truncate">{record.universityName}</span>
              </div>
            </div>
          </div>
          <button
            aria-label="Bookmark scholar"
            className="bookmark-btn p-2 rounded-lg text-outline hover:text-secondary hover:bg-surface-container-low transition-colors"
            type="button"
            onClick={() => page.favourite("researchers", record.id)}
            aria-pressed={active}
          >
            <Icon
              name="bookmark"
              className="material-symbols-outlined text-[20px]"
              style={{ fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0" }}
            />
          </button>
        </div>
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <span className="rc-status-chip inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-label-sm text-label-sm font-semibold">
            <span className="rc-status-dot w-1.5 h-1.5 rounded-full"></span>
            {record.status}
          </span>
          <span className="rc-area-count-chip inline-flex items-center gap-1 font-label-sm text-label-sm px-2 py-0.5 rounded">
            <Icon
              name="category"
              className="material-symbols-outlined text-[14px] text-secondary"
            />
            {`${record.areaIds.length} Research Areas`}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 p-3 rounded-lg bg-surface-container-low/75">
          <div className="flex flex-col items-center justify-center text-center">
            <span className="font-headline-sm text-headline-sm text-primary font-bold">
              {record.publications}
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              {"Publications"}
            </span>
          </div>
          <div className="flex flex-col items-center justify-center text-center">
            <span className="font-headline-sm text-headline-sm text-primary font-bold">
              {formatNumber(record.citations)}
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              {"Citations"}
            </span>
          </div>
          <div className="flex flex-col items-center justify-center text-center">
            <span className="font-headline-sm text-headline-sm text-secondary font-bold">
              {record.hIndex}
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              {"H-index"}
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <span className="px-2 py-0.5 rounded text-label-sm font-label-sm bg-surface-container text-on-surface-variant">
            {record.areaNames?.[0] || "No areas assigned"}
          </span>
          <span className="px-2 py-0.5 rounded text-label-sm font-label-sm bg-surface-container text-on-surface-variant">
            {record.areaNames?.[1] || "No additional area"}
          </span>
          <span className="px-2 py-0.5 rounded text-label-sm font-label-sm bg-surface-container text-on-surface-variant">
            {`+${Math.max(0, record.areaIds.length - 2)} more`}
          </span>
        </div>
      </div>
      <div className="pt-space-md mt-space-md">
        <button
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-secondary text-on-secondary font-title-md text-title-md hover:brightness-105 active:scale-[0.99] transition-all shadow-sm"
          type="button"
          onClick={() => page.go("/researchers/" + record.id)}
        >
          <span>{"View Profile"}</span>
          <Icon
            name="arrow_forward"
            className="material-symbols-outlined text-[18px]"
          />
        </button>
        <AcademicSourceLink record={record} scholar className="text-xs py-2" />
      </div>
    </div>
  );
}
