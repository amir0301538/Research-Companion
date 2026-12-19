import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function AccountSecurityCredentialsSection() {
  const page = usePage();
  return (
    <div
      id="panel-security"
      className="tab-panel flex flex-col gap-space-lg"
      hidden={page.tab !== "panel-security"}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
        <div className="lg:col-span-8 bg-surface-container-lowest rounded-xl p-space-lg shadow-sm space-y-space-lg">
          <div>
            <h3 className="font-headline-sm text-headline-sm text-primary">
              {"Account Security & Credentials"}
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              {
                " Ensure your intellectual assets, synthesis notes, and API tokens remain protected. "
              }
            </p>
          </div>
          <form
            className="space-y-space-md"
            onSubmit={(event) => {
              event.preventDefault();
              page.submit();
            }}
          >
            <div className="space-y-space-md max-w-xl">
              <div className="space-y-1.5">
                <label
                  htmlFor="currentPassword"
                  className="block font-label-md text-label-md text-on-surface"
                >
                  {"Current Password"}
                </label>
                <div className="relative">
                  <Icon
                    name="key"
                    className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]"
                  />
                  <input
                    id="currentPassword"
                    placeholder="••••••••••••"
                    required
                    className="w-full h-11 pl-10 pr-10 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md outline-none focus:bg-surface-container focus:ring-2 focus:ring-secondary/20 transition-all"
                    type={
                      page.visiblePasswords["currentPassword"]
                        ? "text"
                        : "password"
                    }
                    value={page.values["currentPassword"] ?? ""}
                    onChange={(event) =>
                      page.setField("currentPassword", event.target.value)
                    }
                    name="currentPassword"
                  />
                  <button
                    aria-label="Visibility"
                    data-for="currentPassword"
                    className="password-toggle absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface"
                    type="button"
                    onClick={() => page.togglePassword("currentPassword")}
                  >
                    <Icon
                      name="visibility"
                      className="material-symbols-outlined text-[18px]"
                    />
                  </button>
                </div>
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="newPassword"
                  className="block font-label-md text-label-md text-on-surface"
                >
                  {"New Secure Password"}
                </label>
                <div className="relative">
                  <Icon
                    name="lock"
                    className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]"
                  />
                  <input
                    id="newPassword"
                    placeholder="At least 12 characters"
                    required
                    className="w-full h-11 pl-10 pr-10 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md outline-none focus:bg-surface-container focus:ring-2 focus:ring-secondary/20 transition-all"
                    type={
                      page.visiblePasswords["newPassword"] ? "text" : "password"
                    }
                    value={page.values["newPassword"] ?? ""}
                    onChange={(event) =>
                      page.setField("newPassword", event.target.value)
                    }
                    name="newPassword"
                  />
                  <button
                    aria-label="Visibility"
                    data-for="newPassword"
                    className="password-toggle absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface"
                    type="button"
                    onClick={() => page.togglePassword("newPassword")}
                  >
                    <Icon
                      name="visibility"
                      className="material-symbols-outlined text-[18px]"
                    />
                  </button>
                </div>
                <div className="space-y-1 pt-1">
                  <div className="flex items-center justify-between text-label-sm font-label-sm">
                    <span className="text-on-surface-variant">
                      {"Complexity Assessment"}
                    </span>
                    <span
                      id="strengthLabel"
                      className="text-secondary font-semibold"
                    >
                      {"Strong"}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden flex">
                    <div
                      id="meter1"
                      className="h-full w-1/4 bg-secondary transition-all"
                    ></div>
                    <div
                      id="meter2"
                      className="h-full w-1/4 bg-secondary transition-all"
                    ></div>
                    <div
                      id="meter3"
                      className="h-full w-1/4 bg-secondary transition-all"
                    ></div>
                    <div
                      id="meter4"
                      className="h-full w-1/4 bg-secondary transition-all"
                    ></div>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {
                      "Must feature uppercase letters, numerals, and an academic symbol."
                    }
                  </p>
                </div>
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="confirmPassword"
                  className="block font-label-md text-label-md text-on-surface"
                >
                  {"Confirm New Password"}
                </label>
                <div className="relative">
                  <Icon
                    name="check_circle"
                    className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]"
                  />
                  <input
                    id="confirmPassword"
                    placeholder="Re-type new password"
                    required
                    className="w-full h-11 pl-10 pr-10 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md outline-none focus:bg-surface-container focus:ring-2 focus:ring-secondary/20 transition-all"
                    type={
                      page.visiblePasswords["confirmPassword"]
                        ? "text"
                        : "password"
                    }
                    value={page.values["confirmPassword"] ?? ""}
                    onChange={(event) =>
                      page.setField("confirmPassword", event.target.value)
                    }
                    name="confirmPassword"
                  />
                  <button
                    aria-label="Visibility"
                    data-for="confirmPassword"
                    className="password-toggle absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface"
                    type="button"
                    onClick={() => page.togglePassword("confirmPassword")}
                  >
                    <Icon
                      name="visibility"
                      className="material-symbols-outlined text-[18px]"
                    />
                  </button>
                </div>
              </div>
            </div>
            <div className="pt-space-md flex items-center justify-between">
              <div
                id="pwdToast"
                className="hidden text-secondary font-label-md text-label-md items-center gap-1"
              >
                <Icon
                  name="verified_user"
                  className="material-symbols-outlined text-[18px]"
                />
                <span>{"Password updated and propagated across devices"}</span>
              </div>
              <button
                className="ml-auto px-6 py-2.5 rounded-lg bg-secondary text-on-secondary hover:bg-secondary/95 font-label-md text-label-md shadow-sm transition-all flex items-center gap-1.5"
                type="button"
                onClick={() =>
                  page.act("save", {
                    label: "security_update_good Update Password",
                  })
                }
              >
                <Icon
                  name="security_update_good"
                  className="material-symbols-outlined text-[18px]"
                />
                <span>{"Update Password"}</span>
              </button>
            </div>
          </form>
        </div>
        <div className="lg:col-span-4 space-y-space-md">
          <div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm space-y-space-sm">
            <div className="flex items-center gap-space-xs text-error font-title-md text-title-md">
              <Icon
                name="logout"
                className="material-symbols-outlined text-[20px]"
              />
              <span>{"Account Sign Out"}</span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              {
                " Explicitly terminate this authentication cycle. Saved reading buffers and offline citation states will be committed to the central store. "
              }
            </p>
            <div className="pt-2">
              <button
                type="button"
                className="w-full inline-flex items-center justify-center gap-space-xs px-4 py-2.5 rounded-lg bg-error text-on-error hover:bg-error/90 font-label-md text-label-md shadow-sm transition-all"
                onClick={() => page.act("logout")}
              >
                <Icon
                  name="power_settings_new"
                  className="material-symbols-outlined text-[18px]"
                />
                <span>{"Log Out of ScholarSphere"}</span>
              </button>
            </div>
          </div>
          <div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm space-y-space-sm">
            <div className="flex items-center justify-between">
              <div className="font-title-md text-title-md text-on-surface">
                {"Two-Factor Authentication"}
              </div>
              <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-semibold">
                {"Enabled"}
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {
                " Hardware key and Authenticator App validation active via University Single Sign-On gateway. "
              }
            </p>
            <div className="pt-1">
              <button
                className="text-secondary font-label-md text-label-md hover:underline inline-flex items-center gap-1"
                type="button"
                onClick={() =>
                  page.act("demo", {
                    label: "Configure 2FA Devices chevron_right",
                  })
                }
              >
                <span>{"Configure 2FA Devices"}</span>
                <Icon
                  name="chevron_right"
                  className="material-symbols-outlined text-[16px]"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
