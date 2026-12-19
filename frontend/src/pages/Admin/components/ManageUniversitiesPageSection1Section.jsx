import Icon from "../../../components/common/Icon";

export default function Section1Section() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md mb-space-md">
      <div className="relative overflow-hidden rounded-xl bg-surface-container-lowest p-space-lg shadow-sm group hover:shadow-md transition-all">
        <div className="flex items-start justify-between">
          <div>
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant block mb-1">
              {"Represented Universities"}
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-headline-xl text-headline-xl text-primary font-bold">
                {"4"}
              </span>
              <span className="font-label-sm text-label-sm text-on-tertiary-container font-semibold">
                {"100% Ingested"}
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
              {"Verified HEI records in system"}
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-surface-container-low flex items-center justify-center text-secondary">
            <Icon
              name="corporate_fare"
              className="material-symbols-outlined text-[24px]"
            />
          </div>
        </div>
        <div className="mt-4 w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-secondary h-full rounded-full"
            style={{ width: "100%" }}
          ></div>
        </div>
      </div>
      <div className="relative overflow-hidden rounded-xl bg-surface-container-lowest p-space-lg shadow-sm group hover:shadow-md transition-all">
        <div className="flex items-start justify-between">
          <div>
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant block mb-1">
              {"Associated Scholars"}
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-headline-xl text-headline-xl text-primary font-bold">
                {"4"}
              </span>
              <span className="font-label-sm text-label-sm text-secondary font-semibold">
                {"1.0 per HEI"}
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
              {"Primary cohort representative faculty"}
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-surface-container-low flex items-center justify-center text-secondary">
            <Icon
              name="group"
              className="material-symbols-outlined text-[24px]"
            />
          </div>
        </div>
        <div className="mt-4 w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-secondary-container h-full rounded-full"
            style={{ width: "45%" }}
          ></div>
        </div>
      </div>
      <div className="relative overflow-hidden rounded-xl bg-surface-container-lowest p-space-lg shadow-sm group hover:shadow-md transition-all">
        <div className="flex items-start justify-between">
          <div>
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant block mb-1">
              {"Linked Publication Records"}
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-headline-xl text-headline-xl text-primary font-bold">
                {"178"}
              </span>
              <span className="font-label-sm text-label-sm text-on-tertiary-container font-semibold">
                {"+14 this cycle"}
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
              {"Aggregated bibliographic corpus"}
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-surface-container-low flex items-center justify-center text-secondary">
            <Icon
              name="menu_book"
              className="material-symbols-outlined text-[24px]"
            />
          </div>
        </div>
        <div className="mt-4 w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-primary h-full rounded-full"
            style={{ width: "82%" }}
          ></div>
        </div>
      </div>
      <div className="relative overflow-hidden rounded-xl bg-surface-container-lowest p-space-lg shadow-sm group hover:shadow-md transition-all">
        <div className="flex items-start justify-between">
          <div>
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant block mb-1">
              {"Research Areas in Dataset"}
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-headline-xl text-headline-xl text-primary font-bold">
                {"10"}
              </span>
              <span className="font-label-sm text-label-sm text-secondary font-semibold">
                {"Active Taxonomy"}
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
              {"Distinct research clusters"}
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-surface-container-low flex items-center justify-center text-secondary">
            <Icon
              name="layers"
              className="material-symbols-outlined text-[24px]"
            />
          </div>
        </div>
        <div className="mt-4 w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-tertiary h-full rounded-full"
            style={{ width: "60%" }}
          ></div>
        </div>
      </div>
    </div>
  );
}
