import Icon from "../../../components/common/Icon";

export default function DatasetStructureOverviewSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md mb-space-xl">
      <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-space-md">
            <div>
              <h3 className="font-headline-sm text-headline-sm text-primary">
                {"Dataset Structure Overview"}
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {"Inventory breakdown across primary normalized entities"}
              </p>
            </div>
            <div className="group relative cursor-help">
              <Icon
                name="info"
                className="material-symbols-outlined text-[20px] text-outline"
              />
              <div className="absolute right-0 top-6 w-64 p-2.5 rounded-lg bg-inverse-surface text-inverse-on-surface font-body-sm text-body-sm shadow-xl hidden group-hover:block z-20">
                {
                  " 385 represents the grand sum of individual physical rows populated across the 6 core functional academic tables. "
                }
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <div
              className="table-scroll"
              tabIndex={0}
              role="region"
              aria-label="Scrollable data table"
            >
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm uppercase">
                    <th className="py-2.5 px-3 rounded-l-lg">
                      {"Entity Classification"}
                    </th>
                    <th className="py-2.5 px-3">{"Table Identifier"}</th>
                    <th className="py-2.5 px-3 text-right rounded-r-lg">
                      {"Record Count"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-transparent font-body-sm text-body-sm text-on-surface">
                  <tr className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="py-2.5 px-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-secondary"></span>
                      <span>{"Universities"}</span>
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[12px] text-on-surface-variant">
                      {"UNIVERSITIES"}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-right text-primary">
                      {"4"}
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="py-2.5 px-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-secondary"></span>
                      <span>{"Research Areas"}</span>
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[12px] text-on-surface-variant">
                      {"RESEARCH_AREAS"}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-right text-primary">
                      {"10"}
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="py-2.5 px-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-secondary"></span>
                      <span>{"Scholars"}</span>
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[12px] text-on-surface-variant">
                      {"SCHOLARS"}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-right text-primary">
                      {"4"}
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="py-2.5 px-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-secondary"></span>
                      <span>{"Publications"}</span>
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[12px] text-on-surface-variant">
                      {"PUBLICATIONS"}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-right text-primary">
                      {"178"}
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="py-2.5 px-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim"></span>
                      <span>{"Scholar-Publication Relationships"}</span>
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[12px] text-on-surface-variant">
                      {"SCHOLAR_PUBLICATIONS"}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-right text-primary">
                      {"178"}
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="py-2.5 px-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim"></span>
                      <span>{"Scholar-Research-Area Relationships"}</span>
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[12px] text-on-surface-variant">
                      {"SCHOLAR_RESEARCH_AREAS"}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-right text-primary">
                      {"11"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="mt-space-md pt-3 flex items-center justify-between bg-surface-container-low p-3 rounded-lg">
          <div className="flex items-center gap-2">
            <Icon
              name="view_module"
              className="material-symbols-outlined text-[18px] text-secondary"
            />
            <span className="font-title-md text-title-md text-primary">
              {"Total Imported Records"}
            </span>
          </div>
          <span className="font-headline-sm text-headline-sm text-primary font-bold">
            {"385 Rows"}
          </span>
        </div>
      </div>
      <div className="lg:col-span-5 bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-space-sm">
            <h3 className="font-headline-sm text-headline-sm text-primary">
              {"Database Schema Status"}
            </h3>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-high text-secondary font-label-sm text-label-sm font-semibold">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              {" Normalized (3NF) "}
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
            {
              " Direct relational health and architectural specifications for the Oracle staging database. "
            }
          </p>
          <div className="space-y-space-sm">
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface">
              <div className="flex items-center gap-2 text-on-surface-variant font-label-md text-label-md">
                <Icon
                  name="terminal"
                  className="material-symbols-outlined text-[18px]"
                />
                <span>{"Database Engine"}</span>
              </div>
              <span className="font-title-md text-title-md text-primary">
                {"Oracle Database Enterprise"}
              </span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface">
              <div className="flex items-center gap-2 text-on-surface-variant font-label-md text-label-md">
                <Icon
                  name="schema"
                  className="material-symbols-outlined text-[18px]"
                />
                <span>{"Assigned Schema"}</span>
              </div>
              <span className="font-mono text-body-sm text-on-surface bg-surface-container px-2 py-0.5 rounded">
                {"RESEARCH_COMPANION"}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-1">
              <div className="bg-surface p-2.5 rounded-lg text-center">
                <div className="font-headline-md text-headline-md text-primary font-bold">
                  {"16"}
                </div>
                <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                  {"Total Tables"}
                </div>
              </div>
              <div className="bg-surface p-2.5 rounded-lg text-center">
                <div className="font-headline-md text-headline-md text-primary font-bold">
                  {"16"}
                </div>
                <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                  {"Primary Keys"}
                </div>
              </div>
              <div className="bg-surface p-2.5 rounded-lg text-center">
                <div className="font-headline-md text-headline-md text-secondary font-bold">
                  {"22"}
                </div>
                <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                  {"Foreign Keys"}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-space-md p-3 rounded-lg bg-surface-container flex items-center gap-space-sm">
          <Icon
            name="verified"
            className="material-symbols-outlined text-[20px] text-tertiary-fixed-dim"
          />
          <div className="text-body-sm font-body-sm text-on-surface">
            {" Schema Established & Fully Enforced via Foreign Keys. "}
          </div>
        </div>
      </div>
    </div>
  );
}
