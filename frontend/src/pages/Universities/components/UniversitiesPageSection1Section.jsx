import Icon from "../../../components/common/Icon";
import { useDatasetOverview } from "../../../hooks/useDatasetOverview";

export default function Section1Section() {
  const overview = useDatasetOverview();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter mb-space-xl">
      <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between group hover:bg-surface-bright transition-all">
        <div className="flex items-center justify-between mb-space-md">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">
            {"Institutions"}
          </span>
          <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary group-hover:bg-primary group-hover:text-on-primary transition-colors">
            <Icon
              name="account_balance"
              className="material-symbols-outlined text-[22px]"
            />
          </div>
        </div>
        <div>
          <div className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
            {overview?.universities ?? "—"}
          </div>
          <div className="font-body-md text-body-md text-on-surface-variant mt-0.5">
            {"Universities"}
          </div>
        </div>
        <div className="mt-space-md pt-space-sm flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant">
          <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
          {" Verified institutional records "}
        </div>
      </div>
      <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between group hover:bg-surface-bright transition-all">
        <div className="flex items-center justify-between mb-space-md">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">
            {"Faculty & Fellows"}
          </span>
          <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary group-hover:bg-primary group-hover:text-on-primary transition-colors">
            <Icon
              name="group"
              className="material-symbols-outlined text-[22px]"
            />
          </div>
        </div>
        <div>
          <div className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
            {overview?.researchers ?? "—"}
          </div>
          <div className="font-body-md text-body-md text-on-surface-variant mt-0.5">
            {"Associated Scholars"}
          </div>
        </div>
        <div className="mt-space-md pt-space-sm flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant">
          <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
          {" Primary affiliate mapping "}
        </div>
      </div>
      <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between group hover:bg-surface-bright transition-all">
        <div className="flex items-center justify-between mb-space-md">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">
            {"Citable Corpus"}
          </span>
          <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary group-hover:bg-primary group-hover:text-on-primary transition-colors">
            <Icon
              name="auto_stories"
              className="material-symbols-outlined text-[22px]"
            />
          </div>
        </div>
        <div>
          <div className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
            {overview?.publications ?? "—"}
          </div>
          <div className="font-body-md text-body-md text-on-surface-variant mt-0.5">
            {"Linked Publication Records"}
          </div>
        </div>
        <div className="mt-space-md pt-space-sm flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant">
          <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
            {" Indexed publications "}
        </div>
      </div>
      <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between group hover:bg-surface-bright transition-all">
        <div className="flex items-center justify-between mb-space-md">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">
            {"Specializations"}
          </span>
          <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary group-hover:bg-primary group-hover:text-on-primary transition-colors">
            <Icon
              name="layers"
              className="material-symbols-outlined text-[22px]"
            />
          </div>
        </div>
        <div>
          <div className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
            {overview?.researchAreas ?? "—"}
          </div>
          <div className="font-body-md text-body-md text-on-surface-variant mt-0.5">
            {"Research Areas in Dataset"}
          </div>
        </div>
        <div className="mt-space-md pt-space-sm flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant">
          <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
          {" Disciplinary classifications "}
        </div>
      </div>
    </div>
  );
}
