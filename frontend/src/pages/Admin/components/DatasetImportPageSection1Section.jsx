import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function Section1Section() {
  const page = usePage();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md mb-space-lg">
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            {"Universities"}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
            <Icon
              name="account_balance"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
        </div>
        <div className="mt-space-md">
          <div className="font-headline-lg text-headline-lg text-primary font-bold">
            {"4"}
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
            {"HEIS schema table"}
          </p>
        </div>
        <div className="mt-space-sm pt-space-xs flex items-center gap-1 font-label-sm text-label-sm text-on-tertiary-container">
          <Icon
            name="verified"
            className="material-symbols-outlined text-[14px]"
          />
          <span>{"Illustrative domain coverage"}</span>
        </div>
      </div>
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            {"Scholars"}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
            <Icon
              name="school"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
        </div>
        <div className="mt-space-md">
          <div className="font-headline-lg text-headline-lg text-primary font-bold">
            {"4"}
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
            {"Primary researchers"}
          </p>
        </div>
        <div className="mt-space-sm pt-space-xs flex items-center gap-1 font-label-sm text-label-sm text-secondary">
          <Icon name="link" className="material-symbols-outlined text-[14px]" />
          <span>{"Mapped to 4 Universities"}</span>
        </div>
      </div>
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            {"Publications"}
          </span>
          <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
            <Icon
              name="menu_book"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
        </div>
        <div className="mt-space-md">
          <div className="font-headline-lg text-headline-lg text-primary font-bold">
            {"178"}
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
            {"Indexed paper entities"}
          </p>
        </div>
        <div className="mt-space-sm pt-space-xs flex items-center gap-1 font-label-sm text-label-sm text-on-surface-variant">
          <Icon name="sync" className="material-symbols-outlined text-[14px]" />
          <span>{"Illustrative source coverage"}</span>
        </div>
      </div>
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between relative overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            {"Total Imported Records"}
          </span>
          <div className="w-8 h-8 rounded-lg bg-primary-container text-on-primary flex items-center justify-center">
            <Icon
              name="layers"
              className="material-symbols-outlined text-[18px]"
            />
          </div>
        </div>
        <div className="mt-space-md">
          <div className="flex items-baseline gap-2">
            <span className="font-headline-lg text-headline-lg text-primary font-bold">
              {"385"}
            </span>
            <span className="font-label-sm text-label-sm text-on-tertiary-container font-semibold">
              {"Source example total"}
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
            {"Across 6 relational tables"}
          </p>
        </div>
        <div className="mt-space-sm pt-space-xs">
          <button
            className="font-label-sm text-label-sm text-secondary hover:underline flex items-center gap-1"
            type="button"
            onClick={() => page.openDialog("breakdown-drawer")}
          >
            <span>{"View Relational Breakdown"}</span>
            <Icon
              name="arrow_forward"
              className="material-symbols-outlined text-[14px]"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
