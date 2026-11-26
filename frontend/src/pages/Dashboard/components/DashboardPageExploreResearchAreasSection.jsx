import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";

export default function ExploreResearchAreasSection() {
  const page = usePage();
  return (
    <section className="flex flex-col gap-space-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
        <div>
          <h2 className="font-headline-sm text-headline-sm text-primary">
            {"Explore Research Areas"}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {
              "Preview landmark areas foundational to the regional computational scholarship corpus."
            }
          </p>
        </div>
        <Link
          to="/research-areas"
          className="font-label-md text-label-md text-secondary hover:text-secondary-container inline-flex items-center gap-1 self-start sm:self-auto"
        >
          <span>{"View all areas"}</span>
          <Icon
            name="arrow_forward"
            className="material-symbols-outlined text-[16px]"
          />
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
        <div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-space-sm">
              <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                <Icon
                  name="smart_toy"
                  className="material-symbols-outlined text-[24px]"
                />
              </div>
              <button
                title="Bookmark Area"
                className="p-1 rounded-md text-outline hover:text-secondary hover:bg-surface-container transition-colors"
                type="button"
                onClick={() =>
                  page.favourite("researchers", "artificial-intelligence")
                }
                aria-label="Bookmark Area"
              >
                <Icon
                  name="bookmark_add"
                  className="material-symbols-outlined text-[20px]"
                />
              </button>
            </div>
            <h3 className="font-title-md text-title-md text-primary mb-1">
              {"Artificial Intelligence"}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md line-clamp-2">
              {
                " Machine learning architectures, deep reinforcement, algorithmic logic, and autonomous intelligence synthesis. "
              }
            </p>
            <div className="flex flex-wrap gap-1 mb-space-md">
              <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant">
                {"Neural Nets"}
              </span>
              <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant">
                {"RL"}
              </span>
            </div>
          </div>
          <div className="pt-space-sm">
            <Link
              to="/research-areas"
              className="w-full inline-flex items-center justify-center gap-1 py-2 px-3 rounded-lg bg-surface-container-low hover:bg-secondary hover:text-on-secondary text-primary font-label-sm text-label-sm transition-all"
            >
              <span>{"Explore Area"}</span>
              <Icon
                name="chevron_right"
                className="material-symbols-outlined text-[16px]"
              />
            </Link>
          </div>
        </div>
        <div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-space-sm">
              <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                <Icon
                  name="precision_manufacturing"
                  className="material-symbols-outlined text-[24px]"
                />
              </div>
              <button
                title="Bookmark Area"
                className="p-1 rounded-md text-outline hover:text-secondary hover:bg-surface-container transition-colors"
                type="button"
                onClick={() => page.favourite("researchers", "robotics")}
                aria-label="Bookmark Area"
              >
                <Icon
                  name="bookmark_add"
                  className="material-symbols-outlined text-[20px]"
                />
              </button>
            </div>
            <h3 className="font-title-md text-title-md text-primary mb-1">
              {"Robotics"}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md line-clamp-2">
              {
                " Mechatronic mechanisms, cyber-physical interfaces, kinematics, and spatial tactile navigation systems. "
              }
            </p>
            <div className="flex flex-wrap gap-1 mb-space-md">
              <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant">
                {"Kinematics"}
              </span>
              <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant">
                {"Control"}
              </span>
            </div>
          </div>
          <div className="pt-space-sm">
            <Link
              to="/research-areas"
              className="w-full inline-flex items-center justify-center gap-1 py-2 px-3 rounded-lg bg-surface-container-low hover:bg-secondary hover:text-on-secondary text-primary font-label-sm text-label-sm transition-all"
            >
              <span>{"Explore Area"}</span>
              <Icon
                name="chevron_right"
                className="material-symbols-outlined text-[16px]"
              />
            </Link>
          </div>
        </div>
        <div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-space-sm">
              <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                <Icon
                  name="hub"
                  className="material-symbols-outlined text-[24px]"
                />
              </div>
              <button
                title="Bookmark Area"
                className="p-1 rounded-md text-outline hover:text-secondary hover:bg-surface-container transition-colors"
                type="button"
                onClick={() => page.favourite("researchers", "data-science")}
                aria-label="Bookmark Area"
              >
                <Icon
                  name="bookmark_add"
                  className="material-symbols-outlined text-[20px]"
                />
              </button>
            </div>
            <h3 className="font-title-md text-title-md text-primary mb-1">
              {"Data Science"}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md line-clamp-2">
              {
                " Scalable data engineering, statistical inference pipelines, semantic processing, and computational graphing. "
              }
            </p>
            <div className="flex flex-wrap gap-1 mb-space-md">
              <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant">
                {"Analytics"}
              </span>
              <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant">
                {"Pipelines"}
              </span>
            </div>
          </div>
          <div className="pt-space-sm">
            <Link
              to="/research-areas"
              className="w-full inline-flex items-center justify-center gap-1 py-2 px-3 rounded-lg bg-surface-container-low hover:bg-secondary hover:text-on-secondary text-primary font-label-sm text-label-sm transition-all"
            >
              <span>{"Explore Area"}</span>
              <Icon
                name="chevron_right"
                className="material-symbols-outlined text-[16px]"
              />
            </Link>
          </div>
        </div>
        <div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-space-sm">
              <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                <Icon
                  name="shield"
                  className="material-symbols-outlined text-[24px]"
                />
              </div>
              <button
                title="Bookmark Area"
                className="p-1 rounded-md text-outline hover:text-secondary hover:bg-surface-container transition-colors"
                type="button"
                onClick={() => page.favourite("researchers", "cyber-security")}
                aria-label="Bookmark Area"
              >
                <Icon
                  name="bookmark_add"
                  className="material-symbols-outlined text-[20px]"
                />
              </button>
            </div>
            <h3 className="font-title-md text-title-md text-primary mb-1">
              {"Cyber Security"}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md line-clamp-2">
              {
                " Cryptographic primitives, cloud perimeter defense, penetration vectors, and decentralized zero-trust networks. "
              }
            </p>
            <div className="flex flex-wrap gap-1 mb-space-md">
              <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant">
                {"Crypto"}
              </span>
              <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant">
                {"Zero-Trust"}
              </span>
            </div>
          </div>
          <div className="pt-space-sm">
            <Link
              to="/research-areas"
              className="w-full inline-flex items-center justify-center gap-1 py-2 px-3 rounded-lg bg-surface-container-low hover:bg-secondary hover:text-on-secondary text-primary font-label-sm text-label-sm transition-all"
            >
              <span>{"Explore Area"}</span>
              <Icon
                name="chevron_right"
                className="material-symbols-outlined text-[16px]"
              />
            </Link>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-space-xs text-outline px-1">
        <Icon
          name="science"
          className="material-symbols-outlined text-[16px]"
        />
        <p className="font-body-sm text-body-sm">
          {
            "Illustrative research-area options; production options will come from the database."
          }
        </p>
      </div>
    </section>
  );
}
