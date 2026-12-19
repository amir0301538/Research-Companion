import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";

export default function Section2Section() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
      <div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group">
        <div>
          <div className="flex items-center justify-between mb-space-sm">
            <div className="w-10 h-10 rounded-lg bg-secondary-fixed/40 flex items-center justify-center text-secondary group-hover:scale-105 transition-transform">
              <Icon
                name="explore"
                className="material-symbols-outlined text-[22px]"
              />
            </div>
            <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-surface-container text-on-surface-variant">
              {"Active Lens"}
            </span>
          </div>
          <div className="flex items-baseline gap-space-xs">
            <span className="font-headline-xl text-headline-xl text-primary font-bold">
              {"3"}
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              {"disciplines configured"}
            </span>
          </div>
          <div className="font-title-md text-title-md text-on-surface mt-1">
            {"Research Interests"}
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
            {
              " Algorithmic topics steering custom literature digests and grant recommendation engines. "
            }
          </p>
        </div>
        <div className="mt-space-md pt-space-sm">
          <Link
            to="/interests"
            className="inline-flex items-center gap-1 text-secondary font-label-md text-label-md hover:underline"
          >
            <span>{"Manage Interests"}</span>
            <Icon
              name="arrow_forward"
              className="material-symbols-outlined text-[16px]"
            />
          </Link>
        </div>
      </div>
      <div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group">
        <div>
          <div className="flex items-center justify-between mb-space-sm">
            <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-on-primary-container group-hover:scale-105 transition-transform">
              <Icon
                name="group"
                className="material-symbols-outlined text-[22px]"
              />
            </div>
            <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-surface-container text-on-surface-variant">
              {"Citations Watch"}
            </span>
          </div>
          <div className="flex items-baseline gap-space-xs">
            <span className="font-headline-xl text-headline-xl text-primary font-bold">
              {"0"}
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              {"tracked researchers"}
            </span>
          </div>
          <div className="font-title-md text-title-md text-on-surface mt-1">
            {"Favourite Scholars"}
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
            {
              " Followed principal investigators and domain specialists with publication notifications. "
            }
          </p>
        </div>
        <div className="mt-space-md pt-space-sm">
          <Link
            to="/favourites"
            className="inline-flex items-center gap-1 text-secondary font-label-md text-label-md hover:underline"
          >
            <span>{"View Saved Scholars"}</span>
            <Icon
              name="arrow_forward"
              className="material-symbols-outlined text-[16px]"
            />
          </Link>
        </div>
      </div>
      <div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group">
        <div>
          <div className="flex items-center justify-between mb-space-sm">
            <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-on-primary-container group-hover:scale-105 transition-transform">
              <Icon
                name="bookmark_added"
                className="material-symbols-outlined text-[22px]"
              />
            </div>
            <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-surface-container text-on-surface-variant">
              {"Reading Shelf"}
            </span>
          </div>
          <div className="flex items-baseline gap-space-xs">
            <span className="font-headline-xl text-headline-xl text-primary font-bold">
              {"0"}
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              {"curated papers"}
            </span>
          </div>
          <div className="font-title-md text-title-md text-on-surface mt-1">
            {"Favourite Publications"}
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
            {
              " Archived literature, preprints, and survey artifacts saved for upcoming peer syntheses. "
            }
          </p>
        </div>
        <div className="mt-space-md pt-space-sm">
          <Link
            to="/favourites"
            className="inline-flex items-center gap-1 text-secondary font-label-md text-label-md hover:underline"
          >
            <span>{"View Saved Publications"}</span>
            <Icon
              name="arrow_forward"
              className="material-symbols-outlined text-[16px]"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
