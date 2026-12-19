import Icon from "../../../components/common/Icon";

export default function AnalyticalCapabilitiesTemporarilyBlockedSection() {
  return (
    <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md mb-space-md">
        <div className="flex flex-col gap-1">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold">
            {"Downstream Pipeline Gateways"}
          </span>
          <h2 className="font-title-md text-title-md text-primary font-bold">
            {"Analytical Capabilities Temporarily Blocked"}
          </h2>
        </div>
        <div className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm">
          <span>
            {"Prerequisite threshold: "}
            <strong>{"100% Area Coverage"}</strong>
          </span>
        </div>
      </div>
      <div className="space-y-2 mb-space-lg">
        <div className="flex justify-between items-center font-label-sm text-label-sm">
          <span className="text-on-surface font-medium">
            {"Dataset Integrity Horizon"}
          </span>
          <span className="text-on-surface-variant">
            {"0 of 178 Assigned (0%)"}
          </span>
        </div>
        <div className="w-full bg-surface-container-high rounded-full h-3 overflow-hidden p-0.5">
          <div className="bg-secondary h-2 rounded-full w-[0%] transition-all duration-500"></div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
        <div className="p-space-md rounded-lg bg-surface-container-low flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Icon
                name="trending_up"
                className="material-symbols-outlined text-[20px] text-on-surface-variant"
              />
              <span className="font-title-md text-sm font-semibold text-on-surface">
                {"Research Trends"}
              </span>
            </div>
            <span className="px-2 py-0.5 rounded bg-error-container text-on-error-container font-label-sm text-[10px] uppercase font-bold tracking-wider">
              {" Blocked "}
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {
              " Annual velocity charts and emerging methodology graphs require discipline segregation to compute domain momentum. "
            }
          </p>
        </div>
        <div className="p-space-md rounded-lg bg-surface-container-low flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Icon
                name="leaderboard"
                className="material-symbols-outlined text-[20px] text-on-surface-variant"
              />
              <span className="font-title-md text-sm font-semibold text-on-surface">
                {"Influential Rankings"}
              </span>
            </div>
            <span className="px-2 py-0.5 rounded bg-error-container text-on-error-container font-label-sm text-[10px] uppercase font-bold tracking-wider">
              {" Blocked "}
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {
              " H-index weightings, field-normalized impact scores, and top faculty rankings cannot be calculated without area bounds. "
            }
          </p>
        </div>
        <div className="p-space-md rounded-lg bg-surface-container-low flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Icon
                name="psychology"
                className="material-symbols-outlined text-[20px] text-on-surface-variant"
              />
              <span className="font-title-md text-sm font-semibold text-on-surface">
                {"Personal Recommendations"}
              </span>
            </div>
            <span className="px-2 py-0.5 rounded bg-error-container text-on-error-container font-label-sm text-[10px] uppercase font-bold tracking-wider">
              {" Blocked "}
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {
              " Graduate literature discovery feeds rely on semantic distance matrices calculated from discrete parent disciplines. "
            }
          </p>
        </div>
      </div>
    </div>
  );
}
