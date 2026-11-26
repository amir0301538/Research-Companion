import Icon from "../../../components/common/Icon";

export default function PublicationResearchAreaCoverageSection() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg mb-space-xl">
      <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-space-md">
            <div className="flex items-center gap-space-sm">
              <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
                <Icon
                  name="pie_chart"
                  className="material-symbols-outlined text-[18px]"
                />
              </div>
              <div>
                <h3 className="font-title-md text-title-md text-primary">
                  {"Publication Research-Area Coverage"}
                </h3>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  {"Taxonomy mapping completeness"}
                </span>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm">
              {" Action Needed "}
            </span>
          </div>
          <div className="space-y-space-sm mb-space-lg">
            <div className="flex justify-between items-center font-label-md text-label-md">
              <span className="font-semibold text-primary">
                {"Classification Progress"}
              </span>
              <span className="text-on-surface-variant">
                {"0% Classified (0 of 178 publications)"}
              </span>
            </div>
            <div className="w-full h-3 rounded-full bg-surface-container overflow-hidden flex">
              <div
                className="bg-secondary h-full transition-all"
                style={{ width: "0%" }}
              ></div>
              <div className="bg-surface-dim h-full w-full"></div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-space-sm mb-space-md">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-container-low font-body-sm text-body-sm">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              <span className="text-on-surface-variant">{"Assigned:"}</span>
              <span className="font-semibold text-primary">{"0"}</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-container-low font-body-sm text-body-sm">
              <span className="w-2 h-2 rounded-full bg-outline"></span>
              <span className="text-on-surface-variant">
                {"Awaiting Classification:"}
              </span>
              <span className="font-semibold text-primary">{"178"}</span>
            </div>
          </div>
        </div>
        <div className="p-space-md rounded-xl bg-surface-container-low text-on-surface-variant flex items-start gap-3 mt-4">
          <Icon
            name="info"
            className="material-symbols-outlined text-secondary text-[20px] flex-shrink-0 mt-0.5"
          />
          <p className="font-body-sm text-body-sm leading-relaxed">
            {
              " Research-area-specific publication analytics will become available once publications have been assigned to appropriate research areas via taxonomy classification runs. "
            }
          </p>
        </div>
      </div>
      <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-space-md">
            <div className="flex items-center gap-space-sm">
              <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
                <Icon
                  name="verified_user"
                  className="material-symbols-outlined text-[18px]"
                />
              </div>
              <div>
                <h3 className="font-title-md text-title-md text-primary">
                  {"Academic Metadata Coverage & Integrity"}
                </h3>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  {"Ingestion telemetry & completeness audit"}
                </span>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-secondary font-label-sm text-label-sm">
              {" Telemetry Monitored "}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm mb-space-md">
            <div className="p-3 rounded-xl bg-surface-container-low flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-surface-container-highest text-secondary flex items-center justify-center flex-shrink-0">
                <Icon
                  name="format_quote"
                  className="material-symbols-outlined text-[18px]"
                />
              </div>
              <div className="min-w-0">
                <div className="font-title-md text-title-md text-primary font-bold">
                  {"42 publications"}
                </div>
                <div className="font-body-sm text-body-sm text-on-surface-variant truncate">
                  {"Unavailable citation counts"}
                </div>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-surface-container-low flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-surface-container-highest text-secondary flex items-center justify-center flex-shrink-0">
                <Icon
                  name="menu_book"
                  className="material-symbols-outlined text-[18px]"
                />
              </div>
              <div className="min-w-0">
                <div className="font-title-md text-title-md text-primary font-bold">
                  {"8 publications"}
                </div>
                <div className="font-body-sm text-body-sm text-on-surface-variant truncate">
                  {"Unavailable venue info"}
                </div>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-surface-container-low flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-surface-container-highest text-secondary flex items-center justify-center flex-shrink-0">
                <Icon
                  name="calendar_today"
                  className="material-symbols-outlined text-[18px]"
                />
              </div>
              <div className="min-w-0">
                <div className="font-title-md text-title-md text-primary font-bold">
                  {"1 publication"}
                </div>
                <div className="font-body-sm text-body-sm text-on-surface-variant truncate">
                  {"Unavailable pub year"}
                </div>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-surface-container-low flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-error-container/40 text-error flex items-center justify-center flex-shrink-0">
                <Icon
                  name="warning"
                  className="material-symbols-outlined text-[18px]"
                />
              </div>
              <div className="min-w-0">
                <div className="font-title-md text-title-md text-error font-bold">
                  {"4 records"}
                </div>
                <div className="font-body-sm text-body-sm text-on-surface-variant truncate">
                  {"Future years requiring review"}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="p-space-md rounded-xl bg-surface-container-low text-on-surface-variant flex items-start gap-3 mt-4">
          <Icon
            name="shield"
            className="material-symbols-outlined text-secondary text-[20px] flex-shrink-0 mt-0.5"
          />
          <p className="font-body-sm text-body-sm leading-relaxed">
            {
              " Analytics use available validated information and transparently indicate missing values without converting missing citations to zero, preventing analytical skew. "
            }
          </p>
        </div>
      </div>
    </section>
  );
}
