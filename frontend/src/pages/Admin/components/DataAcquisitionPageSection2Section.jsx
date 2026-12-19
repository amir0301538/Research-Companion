import Icon from "../../../components/common/Icon";

export default function Section2Section() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
      <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">
            {"Imported Scholars"}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container-low flex items-center justify-center text-secondary">
            <Icon
              name="school"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
        </div>
        <div className="mt-space-md">
          <div className="font-headline-xl text-headline-xl text-primary font-bold leading-none">
            {"4"}
          </div>
          <div className="font-body-sm text-body-sm text-on-surface-variant mt-2 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
            {" Verified corpus baseline profiles "}
          </div>
        </div>
      </div>
      <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">
            {"Imported Publications"}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container-low flex items-center justify-center text-secondary">
            <Icon
              name="menu_book"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
        </div>
        <div className="mt-space-md">
          <div className="font-headline-xl text-headline-xl text-primary font-bold leading-none">
            {"178"}
          </div>
          <div className="font-body-sm text-body-sm text-on-surface-variant mt-2 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-outline"></span>
            {" Awaiting domain taxonomy tags "}
          </div>
        </div>
      </div>
      <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">
            {"Represented HEIs"}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container-low flex items-center justify-center text-secondary">
            <Icon
              name="account_balance"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
        </div>
        <div className="mt-space-md">
          <div className="font-headline-xl text-headline-xl text-primary font-bold leading-none">
            {"4"}
          </div>
          <div className="font-body-sm text-body-sm text-on-surface-variant mt-2 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
            {" Chartered Pakistani Universities "}
          </div>
        </div>
      </div>
      <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">
            {"CLI Pipeline"}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container-low flex items-center justify-center text-secondary">
            <Icon
              name="play_circle"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
        </div>
        <div className="mt-space-md">
          <div className="font-headline-xl text-headline-xl text-secondary font-bold leading-none">
            {"Available"}
          </div>
          <div className="font-body-sm text-body-sm text-on-surface-variant mt-2 flex items-center gap-1 truncate font-mono text-[11px]">
            {" py run_scraper.py "}
          </div>
        </div>
      </div>
    </div>
  );
}
