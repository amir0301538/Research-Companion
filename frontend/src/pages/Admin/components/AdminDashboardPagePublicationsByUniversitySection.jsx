import Icon from "../../../components/common/Icon";

export default function PublicationsByUniversitySection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md mb-space-xl">
      <div className="lg:col-span-6 bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-headline-sm text-headline-sm text-primary">
              {"Publications by University"}
            </h3>
            <span className="text-on-surface-variant font-label-sm text-label-sm">
              {"Sample N=178"}
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
            {
              " Distribution across indexed Pakistani higher education institutes. "
            }
          </p>
          <div className="space-y-space-md pt-2">
            <div>
              <div className="flex justify-between items-center text-body-sm mb-1 font-medium">
                <span className="text-on-surface">{"Hamdard University"}</span>
                <span className="text-primary font-bold">
                  {"145 "}
                  <span className="text-on-surface-variant font-normal text-[12px]">
                    {"(81.5%)"}
                  </span>
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-surface-container overflow-hidden">
                <div
                  className="h-full bg-secondary rounded-full"
                  style={{ width: "81.5%" }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center text-body-sm mb-1 font-medium">
                <span className="text-on-surface">
                  {"National University of Sciences & Technology (NUST)"}
                </span>
                <span className="text-primary font-bold">
                  {"17 "}
                  <span className="text-on-surface-variant font-normal text-[12px]">
                    {"(9.5%)"}
                  </span>
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-surface-container overflow-hidden">
                <div
                  className="h-full bg-primary-container rounded-full"
                  style={{ width: "9.5%" }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center text-body-sm mb-1 font-medium">
                <span className="text-on-surface">{"Air University"}</span>
                <span className="text-primary font-bold">
                  {"13 "}
                  <span className="text-on-surface-variant font-normal text-[12px]">
                    {"(7.3%)"}
                  </span>
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-surface-container overflow-hidden">
                <div
                  className="h-full bg-secondary-container rounded-full"
                  style={{ width: "7.3%" }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center text-body-sm mb-1 font-medium">
                <span className="text-on-surface">
                  {"Riphah International University"}
                </span>
                <span className="text-primary font-bold">
                  {"3 "}
                  <span className="text-on-surface-variant font-normal text-[12px]">
                    {"(1.7%)"}
                  </span>
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-surface-container overflow-hidden">
                <div
                  className="h-full bg-outline rounded-full"
                  style={{ width: "1.7%" }}
                ></div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-space-lg p-2.5 rounded-lg bg-surface-container-low text-on-surface-variant font-body-sm text-body-sm flex items-start gap-2">
          <Icon
            name="info"
            className="material-symbols-outlined text-[16px] text-secondary mt-0.5 shrink-0"
          />
          <span>
            {
              "Coverage reflects current initial exploratory import records, not total institutional historical research output."
            }
          </span>
        </div>
      </div>
      <div className="lg:col-span-6 bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-headline-sm text-headline-sm text-primary">
              {"Scholars & Research Areas"}
            </h3>
            <span className="text-on-surface-variant font-label-sm text-label-sm">
              {"4 Principal Scholars"}
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
            {
              " Count of primary research domains mapped to each scholar profile. "
            }
          </p>
          <div className="pt-2">
            <div className="grid grid-cols-4 gap-space-sm items-end h-44 px-2 pb-2 bg-surface rounded-lg">
              <div className="flex flex-col items-center h-full justify-end group">
                <span className="font-bold text-headline-sm text-primary group-hover:scale-110 transition-transform mb-1">
                  {"5"}
                </span>
                <div
                  className="w-full max-w-[48px] bg-secondary rounded-t-lg transition-all"
                  style={{ height: "85%" }}
                ></div>
                <span
                  title="Dr. Umar Shahbaz Khan"
                  className="mt-2 text-center font-label-sm text-label-sm text-on-surface truncate w-full"
                >
                  {"Dr. U. S. Khan"}
                </span>
              </div>
              <div className="flex flex-col items-center h-full justify-end group">
                <span className="font-bold text-headline-sm text-primary group-hover:scale-110 transition-transform mb-1">
                  {"3"}
                </span>
                <div
                  className="w-full max-w-[48px] bg-secondary-container rounded-t-lg transition-all"
                  style={{ height: "55%" }}
                ></div>
                <span
                  title="Dr. Mansoor Ahmed Khan"
                  className="mt-2 text-center font-label-sm text-label-sm text-on-surface truncate w-full"
                >
                  {"Dr. M. A. Khan"}
                </span>
              </div>
              <div className="flex flex-col items-center h-full justify-end group">
                <span className="font-bold text-headline-sm text-primary group-hover:scale-110 transition-transform mb-1">
                  {"2"}
                </span>
                <div
                  className="w-full max-w-[48px] bg-primary-container rounded-t-lg transition-all"
                  style={{ height: "38%" }}
                ></div>
                <span
                  title="Dr. Takreem Haider"
                  className="mt-2 text-center font-label-sm text-label-sm text-on-surface truncate w-full"
                >
                  {"Dr. T. Haider"}
                </span>
              </div>
              <div className="flex flex-col items-center h-full justify-end group">
                <span className="font-bold text-headline-sm text-primary group-hover:scale-110 transition-transform mb-1">
                  {"1"}
                </span>
                <div
                  className="w-full max-w-[48px] bg-surface-tint rounded-t-lg transition-all"
                  style={{ height: "20%" }}
                ></div>
                <span
                  title="Dr. Muhammad Sajid Qureshi"
                  className="mt-2 text-center font-label-sm text-label-sm text-on-surface truncate w-full"
                >
                  {"Dr. M. S. Qureshi"}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-space-lg flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm pt-2">
          <span>{"Active Cross-Discipline Mappings: 11 Links"}</span>
          <span className="text-secondary font-medium">
            {"Avg: 2.75 Areas/Scholar"}
          </span>
        </div>
      </div>
    </div>
  );
}
