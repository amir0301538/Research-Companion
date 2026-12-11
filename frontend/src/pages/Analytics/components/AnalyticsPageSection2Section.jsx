import Icon from "../../../components/common/Icon";
import { useDatasetOverview } from "../../../hooks/useDatasetOverview";

export default function Section2Section() {
  const overview = useDatasetOverview();
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-lg mb-space-xl">
      <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm hover:shadow-md transition-all group flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-space-sm">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">
              {"Publications"}
            </span>
            <div className="w-10 h-10 rounded-xl bg-surface-container-low text-secondary flex items-center justify-center group-hover:bg-secondary group-hover:text-on-secondary transition-colors">
              <Icon
                name="article"
                className="material-symbols-outlined text-[22px]"
              />
            </div>
          </div>
          <div className="font-headline-xl text-headline-xl text-primary font-bold tracking-tight mb-1">
            {overview?.publications ?? "—"}
          </div>
          <div className="font-title-md text-title-md text-on-surface font-semibold mb-space-xs">
            {"Imported Publications"}
          </div>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
          {
            " Unique publication records in current dataset across all indexations. "
          }
        </p>
      </div>
      <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm hover:shadow-md transition-all group flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-space-sm">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">
              {"Scholars"}
            </span>
            <div className="w-10 h-10 rounded-xl bg-surface-container-low text-secondary flex items-center justify-center group-hover:bg-secondary group-hover:text-on-secondary transition-colors">
              <Icon
                name="school"
                className="material-symbols-outlined text-[22px]"
              />
            </div>
          </div>
          <div className="font-headline-xl text-headline-xl text-primary font-bold tracking-tight mb-1">
            {overview?.researchers ?? "—"}
          </div>
          <div className="font-title-md text-title-md text-on-surface font-semibold mb-space-xs">
            {"Represented Scholars"}
          </div>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
          {" Academic scholar profiles currently available and cataloged. "}
        </p>
      </div>
      <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm hover:shadow-md transition-all group flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-space-sm">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">
              {"Universities"}
            </span>
            <div className="w-10 h-10 rounded-xl bg-surface-container-low text-secondary flex items-center justify-center group-hover:bg-secondary group-hover:text-on-secondary transition-colors">
              <Icon
                name="account_balance"
                className="material-symbols-outlined text-[22px]"
              />
            </div>
          </div>
          <div className="font-headline-xl text-headline-xl text-primary font-bold tracking-tight mb-1">
            {overview?.universities ?? "—"}
          </div>
          <div className="font-title-md text-title-md text-on-surface font-semibold mb-space-xs">
            {"Represented Universities"}
          </div>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
          {" Higher education institutions in active dataset repository. "}
        </p>
      </div>
      <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm hover:shadow-md transition-all group flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-space-sm">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">
              {"Taxonomy"}
            </span>
            <div className="w-10 h-10 rounded-xl bg-surface-container-low text-secondary flex items-center justify-center group-hover:bg-secondary group-hover:text-on-secondary transition-colors">
              <Icon
                name="category"
                className="material-symbols-outlined text-[22px]"
              />
            </div>
          </div>
          <div className="font-headline-xl text-headline-xl text-primary font-bold tracking-tight mb-1">
            {overview?.researchAreas ?? "—"}
          </div>
          <div className="font-title-md text-title-md text-on-surface font-semibold mb-space-xs">
            {"Available Research Areas"}
          </div>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
          {" Academic research-area records mapped in the platform taxonomy. "}
        </p>
      </div>
    </section>
  );
}
