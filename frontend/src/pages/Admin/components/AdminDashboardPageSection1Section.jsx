import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";

export default function Section1Section() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md mb-space-xl">
      <div className="relative bg-surface-container-lowest rounded-xl p-space-md shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-space-sm">
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
              {"Scholar Profiles"}
            </span>
            <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
              <Icon
                name="school"
                className="material-symbols-outlined text-[20px]"
              />
            </div>
          </div>
          <div className="flex items-baseline gap-space-xs">
            <span className="font-headline-xl text-headline-xl text-primary font-bold">
              {"4"}
            </span>
            <span className="font-label-sm text-label-sm text-on-tertiary-container bg-surface-container-high px-2 py-0.5 rounded-full">
              {"Profiles Live"}
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
            {"Imported academic scholar records"}
          </p>
        </div>
        <div className="mt-space-md pt-space-xs flex items-center justify-between">
          <Link
            to="/admin/researchers"
            className="font-label-md text-label-md text-secondary hover:text-primary transition-colors inline-flex items-center gap-1 group"
          >
            <span>{"Manage Scholars"}</span>
            <Icon
              name="arrow_forward"
              className="material-symbols-outlined text-[16px] group-hover:translate-x-0.5 transition-transform"
            />
          </Link>
          <span className="text-outline-variant font-label-sm text-label-sm">
            {"ID: SCH-004"}
          </span>
        </div>
      </div>
      <div className="relative bg-surface-container-lowest rounded-xl p-space-md shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-space-sm">
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
              {"Publications"}
            </span>
            <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
              <Icon
                name="menu_book"
                className="material-symbols-outlined text-[20px]"
              />
            </div>
          </div>
          <div className="flex items-baseline gap-space-xs">
            <span className="font-headline-xl text-headline-xl text-primary font-bold">
              {"178"}
            </span>
            <span className="font-label-sm text-label-sm text-secondary bg-surface-container-high px-2 py-0.5 rounded-full">
              {"Indexed"}
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
            {"Imported publication records"}
          </p>
        </div>
        <div className="mt-space-md pt-space-xs flex items-center justify-between">
          <Link
            to="/admin/publications"
            className="font-label-md text-label-md text-secondary hover:text-primary transition-colors inline-flex items-center gap-1 group"
          >
            <span>{"Manage Publications"}</span>
            <Icon
              name="arrow_forward"
              className="material-symbols-outlined text-[16px] group-hover:translate-x-0.5 transition-transform"
            />
          </Link>
          <span className="text-outline-variant font-label-sm text-label-sm">
            {"DOIs: 162"}
          </span>
        </div>
      </div>
      <div className="relative bg-surface-container-lowest rounded-xl p-space-md shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-space-sm">
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
              {"Universities"}
            </span>
            <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
              <Icon
                name="account_balance"
                className="material-symbols-outlined text-[20px]"
              />
            </div>
          </div>
          <div className="flex items-baseline gap-space-xs">
            <span className="font-headline-xl text-headline-xl text-primary font-bold">
              {"4"}
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container px-2 py-0.5 rounded-full">
              {"Campuses"}
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
            {"Higher education institutions represented"}
          </p>
        </div>
        <div className="mt-space-md pt-space-xs flex items-center justify-between">
          <Link
            to="/admin/universities"
            className="font-label-md text-label-md text-secondary hover:text-primary transition-colors inline-flex items-center gap-1 group"
          >
            <span>{"Manage Universities"}</span>
            <Icon
              name="arrow_forward"
              className="material-symbols-outlined text-[16px] group-hover:translate-x-0.5 transition-transform"
            />
          </Link>
          <span className="text-outline-variant font-label-sm text-label-sm">
            {"HEC Verified"}
          </span>
        </div>
      </div>
      <div className="relative bg-surface-container-lowest rounded-xl p-space-md shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-space-sm">
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
              {"Research Areas"}
            </span>
            <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
              <Icon
                name="hub"
                className="material-symbols-outlined text-[20px]"
              />
            </div>
          </div>
          <div className="flex items-baseline gap-space-xs">
            <span className="font-headline-xl text-headline-xl text-primary font-bold">
              {"10"}
            </span>
            <span className="font-label-sm text-label-sm text-on-tertiary-container bg-surface-container-high px-2 py-0.5 rounded-full">
              {"Domains"}
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
            {"Academic research-area records"}
          </p>
        </div>
        <div className="mt-space-md pt-space-xs flex items-center justify-between">
          <Link
            to="/admin/research-areas"
            className="font-label-md text-label-md text-secondary hover:text-primary transition-colors inline-flex items-center gap-1 group"
          >
            <span>{"Manage Research Areas"}</span>
            <Icon
              name="arrow_forward"
              className="material-symbols-outlined text-[16px] group-hover:translate-x-0.5 transition-transform"
            />
          </Link>
          <span className="text-outline-variant font-label-sm text-label-sm">
            {"Clusters: 3"}
          </span>
        </div>
      </div>
    </div>
  );
}
