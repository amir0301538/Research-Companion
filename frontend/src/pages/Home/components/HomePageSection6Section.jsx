import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";

export default function Section6Section() {
  const page = usePage();
  return (
    <section className="w-full bg-surface-container-lowest pt-12 pb-12 mt-space-md">
      <div className="max-w-[1440px] mx-auto px-margin-desktop">
        <div className="grid grid-cols-12 gap-gutter mb-12">
          <div className="col-span-12 md:col-span-4 flex flex-col items-start pr-space-lg">
            <div className="flex items-center gap-space-sm mb-space-sm">
              <img
                alt="Research Companion Logo"
                src="/favicon.svg"
                className="h-8 w-8 object-contain"
              />
              <span className="font-headline-sm text-headline-sm text-primary font-bold">
                {"Research Companion"}
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
              {
                " Discover Research. Explore Knowledge. Find Your Direction. An academic portal mitigating literature fatigue for early-career scholars. "
              }
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container font-label-sm text-label-sm text-on-surface-variant">
              <span className="w-2 h-2 rounded-full bg-on-tertiary-container"></span>
              <span>{"Dataset Release v1.2 • Active"}</span>
            </div>
          </div>
          <div className="col-span-6 md:col-span-3 lg:col-span-2 lg:col-start-6">
            <h5 className="font-title-md text-title-md text-primary font-semibold mb-space-md">
              {"Explore"}
            </h5>
            <ul className="space-y-space-sm font-body-sm text-body-sm text-on-surface-variant">
              <li>
                <a
                  href="#search-preview"
                  className="hover:text-primary transition-colors"
                >
                  {"Research Areas"}
                </a>
              </li>
              <li>
                <a
                  href="#search-preview"
                  className="hover:text-primary transition-colors"
                >
                  {"Scholar Profiles"}
                </a>
              </li>
              <li>
                <a
                  href="#search-preview"
                  className="hover:text-primary transition-colors"
                >
                  {"Publications Library"}
                </a>
              </li>
              <li>
                <a
                  href="#search-preview"
                  className="hover:text-primary transition-colors"
                >
                  {"University Benchmarks"}
                </a>
              </li>
            </ul>
          </div>
          <div className="col-span-6 md:col-span-3 lg:col-span-2">
            <h5 className="font-title-md text-title-md text-primary font-semibold mb-space-md">
              {"Platform"}
            </h5>
            <ul className="space-y-space-sm font-body-sm text-body-sm text-on-surface-variant">
              <li>
                <a
                  href="#how-it-works"
                  className="hover:text-primary transition-colors"
                >
                  {"How It Works"}
                </a>
              </li>
              <li>
                <a
                  href="#search-preview"
                  className="hover:text-primary transition-colors"
                >
                  {"Analytical Engine"}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  className="hover:text-primary transition-colors"
                  onClick={() =>
                    page.act("demo", { label: "Data Collection Policy" })
                  }
                >
                  {"Data Collection Policy"}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="hover:text-primary transition-colors"
                  onClick={() =>
                    page.act("demo", { label: "API Documentation" })
                  }
                >
                  {"API Documentation"}
                </button>
              </li>
            </ul>
          </div>
          <div className="col-span-12 md:col-span-2">
            <h5 className="font-title-md text-title-md text-primary font-semibold mb-space-md">
              {"Account"}
            </h5>
            <ul className="space-y-space-sm font-body-sm text-body-sm text-on-surface-variant">
              <li>
                <button
                  type="button"
                  className="hover:text-primary transition-colors"
                  onClick={() => page.act("demo", { label: "Scholar Sign In" })}
                >
                  {"Scholar Sign In"}
                </button>
              </li>
              <li>
                <Link
                  to="/register"
                  className="hover:text-primary transition-colors"
                >
                  {"Create Account"}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  className="hover:text-primary transition-colors"
                  onClick={() =>
                    page.act("demo", { label: "Faculty Verification" })
                  }
                >
                  {"Faculty Verification"}
                </button>
              </li>
              <li>
                <Link
                  to="/admin/login"
                  className="inline-flex items-center gap-1 text-secondary font-label-md text-label-md font-semibold hover:underline"
                >
                  <Icon
                    name="admin_panel_settings"
                    className="material-symbols-outlined text-[14px]"
                  />
                  <span>{"Admin Login"}</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-space-sm font-body-sm text-body-sm text-on-surface-variant">
          <div>
            <span>
              {"© 2026 Research Companion. University Final Year Project."}
            </span>
          </div>
          <div className="flex items-center gap-space-lg">
            <button
              type="button"
              className="hover:text-primary transition-colors"
              onClick={() => page.act("demo", { label: "Privacy Policy" })}
            >
              {"Privacy Policy"}
            </button>
            <button
              type="button"
              className="hover:text-primary transition-colors"
              onClick={() => page.act("demo", { label: "Terms of Use" })}
            >
              {"Terms of Use"}
            </button>
            <button
              type="button"
              className="hover:text-primary transition-colors"
              onClick={() =>
                page.act("demo", { label: "Academic Ethics Statement" })
              }
            >
              {"Academic Ethics Statement"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
