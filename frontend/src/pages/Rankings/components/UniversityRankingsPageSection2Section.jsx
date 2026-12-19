import Icon from "../../../components/common/Icon";

export default function Section2Section() {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
      <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm relative group hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-3">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">
            {"Universities Ranked"}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
            <Icon
              name="corporate_fare"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
        </div>
        <div className="font-headline-md text-headline-md text-on-surface mb-1 font-semibold text-outline">
          {"Not calculated"}
        </div>
        <div className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
          <Icon
            name="pending"
            className="material-symbols-outlined text-[14px] text-outline"
          />
          {" Area-specific institutional scoring pending "}
        </div>
      </div>
      <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm relative group hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-3">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">
            {"Relevant Scholars"}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
            <Icon
              name="school"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
        </div>
        <div className="font-headline-md text-headline-md text-on-surface mb-1 font-semibold text-outline">
          {"Not calculated"}
        </div>
        <div className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
          <Icon
            name="person_search"
            className="material-symbols-outlined text-[14px] text-outline"
          />
          {" Scholars linked to selected discipline "}
        </div>
      </div>
      <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm relative group hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-3">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">
            {"Area Publications"}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
            <Icon
              name="article"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
        </div>
        <div className="flex items-baseline gap-1.5 mb-1">
          <span className="font-headline-md text-headline-md text-primary font-bold">
            {"0"}
          </span>
          <span className="font-title-md text-title-md text-outline">
            {"of collected records"}
          </span>
        </div>
        <div className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
          <Icon
            name="hourglass_empty"
            className="material-symbols-outlined text-[14px] text-outline"
          />
          {" Unique publications awaiting classification "}
        </div>
      </div>
      <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm relative group hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-3">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">
            {"Area-Specific Citations"}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
            <Icon
              name="format_quote"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
        </div>
        <div className="font-headline-md text-headline-md text-on-surface mb-1 font-semibold text-outline">
          {"Not calculated"}
        </div>
        <div className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
          <Icon
            name="fact_check"
            className="material-symbols-outlined text-[14px] text-outline"
          />
          {" Citation tally from verified area papers "}
        </div>
      </div>
    </section>
  );
}
