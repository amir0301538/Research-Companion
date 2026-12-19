import Icon from "../../../components/common/Icon";

export default function Section3Section() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md mb-space-xl">
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between relative overflow-hidden group">
        <div className="flex items-start justify-between">
          <span className="font-label-md text-label-md font-semibold text-on-surface-variant">
            {"Scholars Ranked"}
          </span>
          <Icon
            name="person_search"
            className="material-symbols-outlined text-outline text-[20px]"
          />
        </div>
        <div className="my-3">
          <span className="font-headline-md text-headline-md text-primary font-bold">
            {"Not calculated"}
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-body-sm text-body-sm text-on-surface-variant">
          <span className="w-2 h-2 rounded-full bg-outline-variant"></span>
          <span>{"Area-specific influence scoring pending"}</span>
        </div>
      </div>
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between relative overflow-hidden group">
        <div className="flex items-start justify-between">
          <span className="font-label-md text-label-md font-semibold text-on-surface-variant">
            {"Area Publications"}
          </span>
          <Icon
            name="auto_stories"
            className="material-symbols-outlined text-secondary text-[20px]"
          />
        </div>
        <div className="my-3 flex items-baseline gap-1">
          <span className="font-headline-md text-headline-md text-primary font-bold">
            {"0"}
          </span>
          <span className="font-title-md text-title-md text-outline">
            {"of collected records"}
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-body-sm text-body-sm text-on-surface-variant">
          <div className="w-16 h-1.5 bg-surface-container rounded-full overflow-hidden">
            <div className="w-0 h-full bg-secondary"></div>
          </div>
          <span>{"Taxonomy classification in queue"}</span>
        </div>
      </div>
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between relative overflow-hidden group">
        <div className="flex items-start justify-between">
          <span className="font-label-md text-label-md font-semibold text-on-surface-variant">
            {"Area-Specific Citations"}
          </span>
          <Icon
            name="format_quote"
            className="material-symbols-outlined text-outline text-[20px]"
          />
        </div>
        <div className="my-3">
          <span className="font-headline-md text-headline-md text-primary font-bold">
            {"Not calculated"}
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-body-sm text-body-sm text-on-surface-variant">
          <span className="w-2 h-2 rounded-full bg-outline-variant"></span>
          <span>{"Requires classified area publication citations"}</span>
        </div>
      </div>
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between relative overflow-hidden group">
        <div className="flex items-start justify-between">
          <span className="font-label-md text-label-md font-semibold text-on-surface-variant">
            {"Highest Influence Score"}
          </span>
          <Icon
            name="grade"
            className="material-symbols-outlined text-outline text-[20px]"
          />
        </div>
        <div className="my-3">
          <span className="font-headline-md text-headline-md text-primary font-bold">
            {"Not calculated"}
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-body-sm text-body-sm text-on-surface-variant">
          <span className="w-2 h-2 rounded-full bg-outline-variant"></span>
          <span>{"Approved ranking algorithm pending execution"}</span>
        </div>
      </div>
    </div>
  );
}
