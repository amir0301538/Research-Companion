import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";

export default function PersonalDetailsSection() {
  const page = usePage();
  return (
    <div
      id="panel-personal"
      className="tab-panel flex flex-col gap-space-lg"
      hidden={page.tab !== "panel-personal"}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
        <div className="lg:col-span-8 bg-surface-container-lowest rounded-xl p-space-lg shadow-sm space-y-space-lg">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-primary">
                {"Personal Details"}
              </h3>
              <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                {" Autosaved locally "}
              </span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              {
                " View and update the primary affiliation and contact identity registered across your workspace. "
              }
            </p>
          </div>
          <form
            id="profileForm"
            className="space-y-space-md"
            onSubmit={(event) => {
              event.preventDefault();
              page.submit();
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
              <div className="space-y-1.5">
                <label
                  htmlFor="fullName"
                  className="block font-label-md text-label-md text-on-surface"
                >
                  {" Full Name "}
                  <span className="text-error">{"*"}</span>
                </label>
                <div className="relative">
                  <Icon
                    name="person"
                    className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]"
                  />
                  <input
                    id="fullName"
                    required
                    type="text"
                    className="w-full h-11 pl-10 pr-4 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md outline-none focus:bg-surface-container focus:ring-2 focus:ring-secondary/20 transition-all"
                    value={page.values["fullName"] ?? "Research Scholar"}
                    onChange={(event) =>
                      page.setField("fullName", event.target.value)
                    }
                    name="fullName"
                  />
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {"Displayed as your author identity on cooperative notes."}
                </p>
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="emailAddr"
                  className="flex items-center justify-between font-label-md text-label-md text-on-surface"
                >
                  <span>
                    {"Institutional Email "}
                    <span className="text-error">{"*"}</span>
                  </span>
                  <span className="flex items-center gap-0.5 text-secondary font-label-sm text-label-sm">
                    <Icon
                      name="lock"
                      className="material-symbols-outlined text-[14px]"
                    />
                    {" Locked "}
                  </span>
                </label>
                <div className="relative">
                  <Icon
                    name="mark_email_read"
                    className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]"
                  />
                  <input
                    id="emailAddr"
                    readOnly
                    type="email"
                    className="w-full h-11 pl-10 pr-4 rounded-lg bg-surface-container text-on-surface-variant font-body-md text-body-md cursor-not-allowed select-none outline-none"
                    value={page.values["emailAddr"] ?? "scholar@academic.edu"}
                    onChange={(event) =>
                      page.setField("emailAddr", event.target.value)
                    }
                    name="emailAddr"
                  />
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
                  <span>
                    {
                      "Email verified via SSO. Contact your institutional dean to transfer credentials."
                    }
                  </span>
                </p>
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="institutionSelect"
                  className="block font-label-md text-label-md text-on-surface"
                >
                  {" University or Research Facility "}
                  <span className="text-error">{"*"}</span>
                </label>
                <div className="relative">
                  <Icon
                    name="account_balance"
                    className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]"
                  />
                  <select
                    id="institutionSelect"
                    className="w-full h-11 pl-10 pr-8 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md outline-none appearance-none focus:bg-surface-container focus:ring-2 focus:ring-secondary/20 transition-all cursor-pointer"
                    value={
                      page.values["institutionSelect"] ?? "Hamdard University"
                    }
                    onChange={(event) =>
                      page.setField("institutionSelect", event.target.value)
                    }
                    name="institutionSelect"
                  >
                    <option value="Hamdard University">
                      {"Hamdard University"}
                    </option>
                    <option value="Riphah International University">
                      {"Riphah International University"}
                    </option>
                    <option value="NUST">
                      {"National University of Sciences & Technology (NUST)"}
                    </option>
                    <option value="Air University">
                      {"Air University Islamabad"}
                    </option>
                    <option value="LUMS">
                      {"Lahore University of Management Sciences (LUMS)"}
                    </option>
                    <option value="Not listed">
                      {"Other / Independent Scholar"}
                    </option>
                  </select>
                  <Icon
                    name="expand_more"
                    className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px] pointer-events-none"
                  />
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {
                    "Links your repository access to subscribed electronic journals."
                  }
                </p>
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="accountRole"
                  className="block font-label-md text-label-md text-on-surface"
                >
                  {" Scholar Classification "}
                </label>
                <div className="relative">
                  <Icon
                    name="shield_person"
                    className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]"
                  />
                  <input
                    disabled
                    id="accountRole"
                    type="text"
                    className="w-full h-11 pl-10 pr-4 rounded-lg bg-surface-container text-on-surface-variant font-body-md text-body-md cursor-not-allowed select-none outline-none"
                    value={page.values["accountRole"] ?? "Scholar"}
                    onChange={(event) =>
                      page.setField("accountRole", event.target.value)
                    }
                    name="accountRole"
                  />
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {
                    "Default status with unconstrained citation graph navigation."
                  }
                </p>
              </div>
            </div>
            <div className="pt-space-md flex flex-wrap items-center justify-between gap-space-sm">
              <div
                id="saveToast"
                className="hidden text-secondary font-label-md text-label-md items-center gap-1"
              >
                <Icon
                  name="done_all"
                  className="material-symbols-outlined text-[18px]"
                />
                <span>{"Settings successfully updated"}</span>
              </div>
              <div className="flex items-center gap-space-sm ml-auto">
                <button
                  className="px-4 py-2.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md transition-all"
                  type="button"
                  onClick={() => page.closeDialog()}
                >
                  {" Cancel "}
                </button>
                <button
                  id="saveSubmitBtn"
                  className="px-6 py-2.5 rounded-lg bg-secondary text-on-secondary hover:bg-secondary/95 font-label-md text-label-md shadow-sm transition-all flex items-center gap-1.5"
                  type="button"
                  onClick={() =>
                    page.act("save", { label: "save Save Changes" })
                  }
                >
                  <Icon
                    name="save"
                    className="material-symbols-outlined text-[18px]"
                  />
                  <span>{"Save Changes"}</span>
                </button>
              </div>
            </div>
          </form>
        </div>
        <div className="lg:col-span-4 space-y-space-md">
          <div className="rounded-xl bg-surface-container p-space-md relative overflow-hidden shadow-sm">
            <div className="flex items-start gap-space-sm">
              <div className="w-8 h-8 rounded-lg bg-secondary text-on-secondary flex items-center justify-center shrink-0 mt-0.5">
                <Icon
                  name="policy"
                  className="material-symbols-outlined text-[18px]"
                />
              </div>
              <div className="space-y-1">
                <h4 className="font-title-md text-title-md text-primary">
                  {"Personal Account vs. Academic Profile"}
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  {
                    " Your Research Companion account is used to manage personal preferences, saved reading lists, and recommendations. "
                  }
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  {
                    " Academic researcher profiles contain collected scholarly metadata such as publications, citations, H-index, and research-area associations. Updating your personal account or selecting research interests does not automatically modify external academic research records. "
                  }
                </p>
              </div>
            </div>
            <div className="mt-space-md pt-space-xs flex justify-end">
              <Link
                to="/researchers"
                className="inline-flex items-center gap-1 text-secondary font-label-md text-label-md hover:underline"
              >
                <span>{"View Verified Researcher Directory"}</span>
                <Icon
                  name="open_in_new"
                  className="material-symbols-outlined text-[16px]"
                />
              </Link>
            </div>
          </div>
          <div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm space-y-space-sm">
            <div className="flex items-center justify-between">
              <div className="font-title-md text-title-md text-on-surface">
                {"Institutional Access Tier"}
              </div>
              <Icon
                name="workspace_premium"
                className="material-symbols-outlined text-secondary text-[20px]"
              />
            </div>
            <div className="p-3 rounded-lg bg-surface-container-low flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-primary-container text-on-primary flex items-center justify-center font-bold text-headline-sm">
                {" HU "}
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-label-md text-label-md text-primary truncate">
                  {"Hamdard University Hub"}
                </div>
                <div className="font-body-sm text-body-sm text-on-surface-variant truncate">
                  {"Full OpenAthens & EZProxy Route"}
                </div>
              </div>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {
                " Full DOI resolving granted for IEEE Xplore, ScienceDirect, and SpringerLink portals. "
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
