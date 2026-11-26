import Icon from "../../../components/common/Icon";

export default function Section1Section() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-space-md">
      <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            {"Total Imported"}
          </span>
          <span className="p-2 rounded-lg bg-surface-container-high text-secondary">
            <Icon
              name="library_books"
              className="material-symbols-outlined text-[20px]"
            />
          </span>
        </div>
        <div className="mt-4 flex items-baseline gap-2">
          <span className="font-headline-xl text-headline-xl text-primary font-bold">
            {"178"}
          </span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {"articles loaded"}
          </span>
        </div>
        <div className="mt-3 flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant">
          <Icon
            name="sync"
            className="material-symbols-outlined text-[16px] text-secondary"
          />
          <span>{"Google Scholar crawl ingest complete"}</span>
        </div>
      </div>
      <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            {"Assigned Papers"}
          </span>
          <span className="p-2 rounded-lg bg-tertiary-container text-tertiary-fixed">
            <Icon
              name="task_alt"
              className="material-symbols-outlined text-[20px]"
            />
          </span>
        </div>
        <div className="mt-4 flex items-baseline gap-2">
          <span className="font-headline-xl text-headline-xl text-primary font-bold">
            {"0"}
          </span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {"verified domains"}
          </span>
        </div>
        <div className="mt-3 flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant">
          <Icon
            name="pending"
            className="material-symbols-outlined text-[16px] text-outline"
          />
          <span>{"0.0% batch processing depth"}</span>
        </div>
      </div>
      <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            {"Awaiting Discipline"}
          </span>
          <span className="p-2 rounded-lg bg-error-container text-on-error-container">
            <Icon
              name="rule"
              className="material-symbols-outlined text-[20px]"
            />
          </span>
        </div>
        <div className="mt-4 flex items-baseline gap-2">
          <span className="font-headline-xl text-headline-xl text-error font-bold">
            {"178"}
          </span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {"urgent backlog"}
          </span>
        </div>
        <div className="mt-3 flex items-center gap-1.5 font-label-sm text-label-sm text-error">
          <Icon
            name="priority_high"
            className="material-symbols-outlined text-[16px]"
          />
          <span>{"Manual intervention requested"}</span>
        </div>
      </div>
      <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            {"Classification Coverage"}
          </span>
          <span className="p-2 rounded-lg bg-surface-container text-secondary">
            <Icon
              name="pie_chart"
              className="material-symbols-outlined text-[20px]"
            />
          </span>
        </div>
        <div className="mt-4 flex items-baseline gap-2">
          <span className="font-headline-xl text-headline-xl text-on-surface font-bold">
            {"0%"}
          </span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {"target 100%"}
          </span>
        </div>
        <div className="mt-3 w-full bg-surface-container-high rounded-full h-1.5 overflow-hidden">
          <div className="bg-secondary h-1.5 rounded-full w-[0%]"></div>
        </div>
      </div>
    </div>
  );
}
