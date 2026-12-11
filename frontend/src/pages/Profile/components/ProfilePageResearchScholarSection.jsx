import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";

export default function ResearchScholarSection() {
  const page = usePage();
  return (
    <div className="relative overflow-hidden rounded-xl bg-surface-container-lowest p-space-lg shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-space-lg">
      <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-secondary-fixed/30 blur-3xl pointer-events-none"></div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-space-lg relative z-10">
        <div className="relative shrink-0">
          <div className="w-20 h-20 rounded-full bg-primary-container text-on-primary font-headline-md text-headline-md flex items-center justify-center shadow-md select-none tracking-tight">
            {" RS "}
          </div>
          <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-secondary text-on-secondary flex items-center justify-center shadow-sm">
            <Icon
              name="verified"
              className="material-symbols-outlined text-[14px]"
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-space-xs sm:gap-space-sm">
            <h2 className="font-headline-md text-headline-md text-primary tracking-tight">
              {"Research Scholar"}
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary font-label-sm text-label-sm font-semibold tracking-wide">
              {" Early Career Fellow "}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm font-semibold tracking-wide flex items-center gap-1">
              <Icon
                name="check_circle"
                className="material-symbols-outlined text-[12px]"
              />
              {" Institutional Verified "}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-on-surface-variant font-body-sm text-body-sm">
            <div className="flex items-center gap-1">
              <Icon
                name="mail"
                className="material-symbols-outlined text-[16px] text-secondary"
              />
              <span>{"scholar@academic.edu"}</span>
            </div>
            <div className="flex items-center gap-1">
              <Icon
                name="account_balance"
                className="material-symbols-outlined text-[16px] text-on-surface-variant"
              />
              <span>{"Hamdard University (Affiliated)"}</span>
            </div>
            <div className="flex items-center gap-1">
              <Icon
                name="schedule"
                className="material-symbols-outlined text-[16px] text-on-surface-variant"
              />
              <span>{"Member since Oct 2023"}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap sm:flex-nowrap items-center gap-space-sm relative z-10 shrink-0">
        <button
          id="quickEditBtn"
          className="flex-1 sm:flex-none inline-flex items-center justify-center gap-space-xs px-4 py-2.5 rounded-lg bg-secondary text-on-secondary hover:bg-secondary/95 font-label-md text-label-md shadow-sm transition-all"
          type="button"
          onClick={() => page.act("demo", { label: "edit_note Edit Profile" })}
        >
          <Icon
            name="edit_note"
            className="material-symbols-outlined text-[18px]"
          />
          <span>{"Edit Profile"}</span>
        </button>
        <Link
          to="/interests"
          className="flex-1 sm:flex-none inline-flex items-center justify-center gap-space-xs px-4 py-2.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md transition-all"
        >
          <Icon
            name="local_offer"
            className="material-symbols-outlined text-[18px]"
          />
          <span>{"Manage Interests"}</span>
        </Link>
      </div>
    </div>
  );
}
