import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function ExploreMoreResearchAreasSection() {
  const page = usePage();
  return (
    <div className="space-y-space-md">
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <h3 className="font-headline-sm text-headline-sm text-on-surface">
            {"Explore More Research Areas"}
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {
              " Ten core academic domains registered across participating institutions. "
            }
          </p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-1 font-label-md text-label-md text-secondary hover:underline"
          onClick={() =>
            page.act("demo", { label: "View All 10 Areas arrow_forward" })
          }
        >
          <span>{"View All 10 Areas"}</span>
          <Icon
            name="arrow_forward"
            className="material-symbols-outlined text-[16px]"
          />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
        <div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-space-md">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-lg bg-secondary-container/15 text-secondary flex items-center justify-center">
                <Icon
                  name="psychology"
                  className="material-symbols-outlined text-[20px]"
                />
              </div>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-container-low text-outline font-label-sm text-label-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-outline-variant"></span>
                <span>{"Baseline pending"}</span>
              </span>
            </div>
            <div className="space-y-1">
              <h4 className="font-title-md text-title-md text-on-surface">
                {"Artificial Intelligence"}
              </h4>
              <div className="flex items-center gap-1 text-on-surface-variant font-body-sm text-body-sm">
                <Icon
                  name="school"
                  className="material-symbols-outlined text-[14px]"
                />
                <span>{"48 Identified Scholars"}</span>
              </div>
            </div>
            <div className="p-2 rounded-lg bg-surface-container-low font-body-sm text-body-sm text-on-surface-variant flex items-center justify-between">
              <span>{"Status:"}</span>
              <span className="font-medium text-outline">
                {"0 classified (pending)"}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 pt-2">
            <button
              className="flex-1 py-2 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md text-center transition-colors"
              type="button"
              onClick={() => page.go("/research-areas/artificial-intelligence")}
            >
              {" Explore Area "}
            </button>
            <button
              title="Add to Interests"
              className="p-2 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-secondary transition-colors"
              type="button"
              onClick={() =>
                page.favourite("researchers", "artificial-intelligence")
              }
              aria-label="Add to Interests"
            >
              <Icon
                name="bookmark_add"
                className="material-symbols-outlined text-[18px]"
              />
            </button>
          </div>
        </div>
        <div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-space-md">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-lg bg-tertiary-container/15 text-on-tertiary-container flex items-center justify-center">
                <Icon
                  name="security"
                  className="material-symbols-outlined text-[20px]"
                />
              </div>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-container-low text-outline font-label-sm text-label-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-outline-variant"></span>
                <span>{"Baseline pending"}</span>
              </span>
            </div>
            <div className="space-y-1">
              <h4 className="font-title-md text-title-md text-on-surface">
                {"Cyber Security"}
              </h4>
              <div className="flex items-center gap-1 text-on-surface-variant font-body-sm text-body-sm">
                <Icon
                  name="school"
                  className="material-symbols-outlined text-[14px]"
                />
                <span>{"32 Identified Scholars"}</span>
              </div>
            </div>
            <div className="p-2 rounded-lg bg-surface-container-low font-body-sm text-body-sm text-on-surface-variant flex items-center justify-between">
              <span>{"Status:"}</span>
              <span className="font-medium text-outline">
                {"0 classified (pending)"}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 pt-2">
            <button
              className="flex-1 py-2 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md text-center transition-colors"
              type="button"
              onClick={() => page.go("/research-areas/cyber-security")}
            >
              {" Explore Area "}
            </button>
            <button
              title="Add to Interests"
              className="p-2 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-secondary transition-colors"
              type="button"
              onClick={() => page.favourite("researchers", "cyber-security")}
              aria-label="Add to Interests"
            >
              <Icon
                name="bookmark_add"
                className="material-symbols-outlined text-[18px]"
              />
            </button>
          </div>
        </div>
        <div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-space-md">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-lg bg-primary-fixed text-primary flex items-center justify-center">
                <Icon
                  name="smart_toy"
                  className="material-symbols-outlined text-[20px]"
                />
              </div>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-container-low text-outline font-label-sm text-label-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-outline-variant"></span>
                <span>{"Baseline pending"}</span>
              </span>
            </div>
            <div className="space-y-1">
              <h4 className="font-title-md text-title-md text-on-surface">
                {"Robotics & Automation"}
              </h4>
              <div className="flex items-center gap-1 text-on-surface-variant font-body-sm text-body-sm">
                <Icon
                  name="school"
                  className="material-symbols-outlined text-[14px]"
                />
                <span>{"24 Identified Scholars"}</span>
              </div>
            </div>
            <div className="p-2 rounded-lg bg-surface-container-low font-body-sm text-body-sm text-on-surface-variant flex items-center justify-between">
              <span>{"Status:"}</span>
              <span className="font-medium text-outline">
                {"0 classified (pending)"}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 pt-2">
            <button
              className="flex-1 py-2 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md text-center transition-colors"
              type="button"
              onClick={() => page.go("/research-areas/robotics")}
            >
              {" Explore Area "}
            </button>
            <button
              title="Add to Interests"
              className="p-2 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-secondary transition-colors"
              type="button"
              onClick={() => page.favourite("researchers", "robotics")}
              aria-label="Add to Interests"
            >
              <Icon
                name="bookmark_add"
                className="material-symbols-outlined text-[18px]"
              />
            </button>
          </div>
        </div>
        <div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-space-md">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-lg bg-surface-container text-on-surface-variant flex items-center justify-center">
                <Icon
                  name="dataset"
                  className="material-symbols-outlined text-[20px]"
                />
              </div>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-container-low text-outline font-label-sm text-label-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-outline-variant"></span>
                <span>{"Baseline pending"}</span>
              </span>
            </div>
            <div className="space-y-1">
              <h4 className="font-title-md text-title-md text-on-surface">
                {"Data Science & Analytics"}
              </h4>
              <div className="flex items-center gap-1 text-on-surface-variant font-body-sm text-body-sm">
                <Icon
                  name="school"
                  className="material-symbols-outlined text-[14px]"
                />
                <span>{"41 Identified Scholars"}</span>
              </div>
            </div>
            <div className="p-2 rounded-lg bg-surface-container-low font-body-sm text-body-sm text-on-surface-variant flex items-center justify-between">
              <span>{"Status:"}</span>
              <span className="font-medium text-outline">
                {"0 classified (pending)"}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 pt-2">
            <button
              className="flex-1 py-2 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md text-center transition-colors"
              type="button"
              onClick={() => page.go("/research-areas/data-science")}
            >
              {" Explore Area "}
            </button>
            <button
              title="Add to Interests"
              className="p-2 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-secondary transition-colors"
              type="button"
              onClick={() => page.favourite("researchers", "data-science")}
              aria-label="Add to Interests"
            >
              <Icon
                name="bookmark_add"
                className="material-symbols-outlined text-[18px]"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
