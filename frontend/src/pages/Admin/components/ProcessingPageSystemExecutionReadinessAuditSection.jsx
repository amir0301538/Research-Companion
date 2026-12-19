import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";

export default function SystemExecutionReadinessAuditSection() {
  return (
    <div className="relative overflow-hidden rounded-xl bg-surface-container-lowest p-space-lg shadow-sm mb-space-xl">
      <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full bg-secondary/5 pointer-events-none"></div>
      <div className="flex flex-col gap-space-md relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
          <div className="flex items-center gap-space-sm">
            <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
              <Icon
                name="verified_user"
                className="material-symbols-outlined text-[20px]"
              />
            </div>
            <div>
              <h2 className="font-title-md text-title-md text-on-surface leading-snug">
                {"System Execution Readiness Audit"}
              </h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {
                  "Live relational synchronization status across analytical modules"
                }
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-error-container/60 text-on-error-container font-label-sm text-label-sm">
            <span className="w-2 h-2 rounded-full bg-error animate-pulse"></span>
            {" Execution Gated: Prerequisite Unmet "}
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 bg-surface-container-low p-2 rounded-lg text-left">
          <div className="p-2 rounded bg-surface-container-lowest">
            <span className="font-label-sm text-[10px] uppercase text-on-surface-variant/80 block">
              {"Oracle Schema"}
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <Icon
                name="check_circle"
                className="material-symbols-outlined text-[15px] text-[#0D9488]"
              />
              <span className="font-label-md text-label-md text-on-surface">
                {"16 Tables Sync"}
              </span>
            </div>
          </div>
          <div className="p-2 rounded bg-surface-container-lowest">
            <span className="font-label-sm text-[10px] uppercase text-on-surface-variant/80 block">
              {"Initial Dataset"}
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <Icon
                name="check_circle"
                className="material-symbols-outlined text-[15px] text-[#0D9488]"
              />
              <span className="font-label-md text-label-md text-on-surface">
                {"385 Rows Active"}
              </span>
            </div>
          </div>
          <div className="p-2 rounded bg-surface-container-lowest">
            <span className="font-label-sm text-[10px] uppercase text-on-surface-variant/80 block">
              {"Classification"}
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <Icon
                name="pending_actions"
                className="material-symbols-outlined text-[15px] text-error"
              />
              <span className="font-label-md text-label-md text-error font-semibold">
                {"0 / 178 Assigned"}
              </span>
            </div>
          </div>
          <div className="p-2 rounded bg-surface-container-lowest">
            <span className="font-label-sm text-[10px] uppercase text-on-surface-variant/80 block">
              {"Analytics Engine"}
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <Icon
                name="tune"
                className="material-symbols-outlined text-[15px] text-secondary"
              />
              <span className="font-label-md text-label-md text-on-surface">
                {"Baseline Ready"}
              </span>
            </div>
          </div>
          <div className="p-2 rounded bg-surface-container-lowest">
            <span className="font-label-sm text-[10px] uppercase text-on-surface-variant/80 block">
              {"Rankings Math"}
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <Icon
                name="cancel"
                className="material-symbols-outlined text-[15px] text-outline"
              />
              <span className="font-label-md text-label-md text-on-surface-variant">
                {"Not Configured"}
              </span>
            </div>
          </div>
          <div className="p-2 rounded bg-surface-container-lowest">
            <span className="font-label-sm text-[10px] uppercase text-on-surface-variant/80 block">
              {"Rec Pipelines"}
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <Icon
                name="cancel"
                className="material-symbols-outlined text-[15px] text-outline"
              />
              <span className="font-label-md text-label-md text-on-surface-variant">
                {"Not Configured"}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-start gap-space-sm p-space-md rounded-lg bg-surface-container">
          <Icon
            name="info"
            className="material-symbols-outlined text-[20px] text-secondary mt-0.5"
          />
          <div className="flex-1">
            <p className="font-body-sm text-body-sm text-on-surface">
              <strong className="font-semibold text-primary">
                {"Algorithmic Gate Enforced:"}
              </strong>
              {
                " Area-specific research intelligence requires publication-area attribution before executing algorithmic scoring. Direct manual generation is currently disabled pending classification to preserve data integrity and prevent blank relational aggregates. "
              }
            </p>
          </div>
          <Link
            to="/admin/assignments"
            className="whitespace-nowrap font-label-sm text-label-sm text-secondary hover:underline inline-flex items-center gap-1"
          >
            {" Resolve Assignments "}
            <Icon
              name="arrow_forward"
              className="material-symbols-outlined text-[14px]"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
