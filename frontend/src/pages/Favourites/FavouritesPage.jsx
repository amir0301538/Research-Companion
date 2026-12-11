import Icon from "../../components/common/Icon";
import { Link } from "react-router-dom";
import FavouritesCollection from "../../pages/Favourites/components/FavouritesCollection";
import { usePage } from "../../hooks/PageContext";

export default function FavouritesPage() {
  const page = usePage();
  return (
    <main className="flex-1 pt-[72px] bg-background w-full px-margin-desktop py-space-xl">
      <div className="flex flex-col w-full">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md mb-space-xl">
          <div className="flex flex-col gap-space-xs">
            <div className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
              <Link
                to="/dashboard"
                className="hover:text-primary transition-colors"
              >
                {"Dashboard"}
              </Link>
              <Icon
                name="chevron_right"
                className="material-symbols-outlined text-[14px] text-outline-variant"
              />
              <span className="text-on-surface-variant">
                {"Personalization"}
              </span>
              <Icon
                name="chevron_right"
                className="material-symbols-outlined text-[14px] text-outline-variant"
              />
              <span className="text-secondary font-semibold">
                {"Favourites"}
              </span>
            </div>
            <div className="flex items-center gap-space-sm mt-1">
              <div className="w-10 h-10 rounded-xl bg-primary-container text-on-primary flex items-center justify-center shadow-sm">
                <Icon
                  name="bookmark"
                  className="material-symbols-outlined text-[24px]"
                />
              </div>
              <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                {"My Favourites"}
              </h1>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl mt-0.5">
              {
                " Keep your important research resources organized and easily accessible throughout your academic research journey. "
              }
            </p>
          </div>
          <div className="flex items-center self-start md:self-auto flex-shrink-0">
            <Link
              to="/research-areas"
              className="flex items-center gap-space-xs px-5 py-2.5 rounded-lg bg-secondary text-on-secondary font-title-md text-title-md hover:bg-secondary/90 transition-all shadow-sm"
            >
              <Icon
                name="explore"
                className="material-symbols-outlined text-[20px]"
              />
              <span>{"Discover More Resources"}</span>
            </Link>
          </div>
        </div>
        <div className="flex flex-col gap-space-md mb-space-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
            <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex items-start gap-space-md relative overflow-hidden group">
              <div className="w-12 h-12 rounded-xl bg-surface-container-low text-secondary flex items-center justify-center flex-shrink-0">
                <Icon
                  name="groups"
                  className="material-symbols-outlined text-[26px]"
                />
              </div>
              <div className="flex flex-col flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">
                    {"Favourite Scholars"}
                  </span>
                  <span className="font-label-sm text-label-sm bg-surface-container-low text-secondary px-2 py-0.5 rounded-full font-medium">
                    {"Personal List"}
                  </span>
                </div>
                <div className="flex items-baseline gap-space-xs mt-1">
                  <span className="font-headline-xl text-headline-xl text-primary font-bold leading-none">
                    {page.favouriteCounts.researchers}
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    {"scholars archived"}
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
                  {"Scholars saved to your personal reading list"}
                </p>
              </div>
            </div>
            <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex items-start gap-space-md relative overflow-hidden group">
              <div className="w-12 h-12 rounded-xl bg-surface-container-low text-on-tertiary-container flex items-center justify-center flex-shrink-0">
                <Icon
                  name="menu_book"
                  className="material-symbols-outlined text-[26px]"
                />
              </div>
              <div className="flex flex-col flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">
                    {"Favourite Publications"}
                  </span>
                  <span className="font-label-sm text-label-sm bg-surface-container-low text-on-tertiary-container px-2 py-0.5 rounded-full font-medium">
                    {"Reading Queue"}
                  </span>
                </div>
                <div className="flex items-baseline gap-space-xs mt-1">
                  <span className="font-headline-xl text-headline-xl text-primary font-bold leading-none">
                    {page.favouriteCounts.publications}
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    {"publications cited"}
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
                  {"Research publications saved for reference"}
                </p>
              </div>
            </div>
          </div>
          <div className="px-space-md py-space-sm rounded-xl bg-surface-container-low text-on-surface-variant flex items-center gap-space-sm shadow-sm">
            <Icon
              name="verified_user"
              className="material-symbols-outlined text-secondary text-[20px] flex-shrink-0"
            />
            <p className="font-body-sm text-body-sm leading-relaxed">
              <strong className="font-semibold text-primary">
                {"Repository Note:"}
              </strong>
              {
                " Favourites are personal to your scholar account. Adding or removing favourites does not alter the underlying academic repository. "
              }
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between gap-space-md mb-space-lg">
          <div
            role="tablist"
            className="flex items-center bg-surface-container-low p-1.5 rounded-xl"
          >
            <button
              aria-selected={page.tab === "tab-scholars-content"}
              id="tab-btn-scholars"
              role="tab"
              className="flex items-center gap-space-xs px-5 py-2.5 rounded-lg bg-surface-container-lowest text-primary font-title-md text-title-md shadow-sm transition-all"
              type="button"
              onClick={() => { page.setField("page",1); page.setTab("tab-scholars-content"); }}
              aria-pressed={page.tab === "tab-scholars-content"}
              data-page-tab="true"
            >
              <Icon
                name="groups"
                className="material-symbols-outlined text-[18px] text-secondary"
              />
              <span>{"Favourite Scholars"}</span>
              <span className="font-label-sm text-label-sm bg-surface-container px-2 py-0.5 rounded-full text-secondary font-bold ml-1">
                {page.favouriteCounts.researchers}
              </span>
            </button>
            <button
              aria-selected={page.tab === "tab-publications-content"}
              id="tab-btn-publications"
              role="tab"
              className="flex items-center gap-space-xs px-5 py-2.5 rounded-lg text-on-surface-variant hover:text-on-surface font-title-md text-title-md transition-all"
              type="button"
              onClick={() => { page.setField("page",1); page.setTab("tab-publications-content"); }}
              aria-pressed={page.tab === "tab-publications-content"}
              data-page-tab="true"
            >
              <Icon
                name="menu_book"
                className="material-symbols-outlined text-[18px]"
              />
              <span>{"Favourite Publications"}</span>
              <span className="font-label-sm text-label-sm bg-surface-container-high px-2 py-0.5 rounded-full text-on-surface-variant font-bold ml-1">
                {page.favouriteCounts.publications}
              </span>
            </button>
          </div>
          <div className="hidden sm:flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant">
            <Icon
              name="sync"
              className="material-symbols-outlined text-[16px] text-secondary"
            />
            <span>{"Saved to your account"}</span>
          </div>
        </div>
        <div className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm mb-space-xl flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-space-md">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Icon
                name="search"
                className="material-symbols-outlined text-outline text-[20px]"
              />
            </div>
            <input
              id="favourites-search"
              placeholder="Search your saved scholars or publications"
              type="text"
              className="w-full pl-10 pr-10 py-2.5 bg-surface-container-low rounded-xl font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/30 transition-all"
              value={page.values["q"] ?? ""}
              onChange={(event) => page.setField("q", event.target.value)}
              name="q"
            />
            <button
              aria-label="Clear saved-item search"
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-outline hover:text-primary transition-colors"
              type="button"
              onClick={() => page.setField("q","")}
            >
              <Icon
                name="close"
                className="material-symbols-outlined text-[18px]"
              />
            </button>
          </div>
          <div className="flex items-center flex-wrap sm:flex-nowrap gap-space-md">
            <div className="flex items-center gap-2 bg-surface-container-low px-3 py-1.5 rounded-xl">
              <span className="font-label-sm text-label-sm uppercase font-semibold text-outline">
                {"Sort:"}
              </span>
              <select
                className="bg-transparent font-title-md text-title-md text-primary focus:outline-none cursor-pointer pr-2"
                value={page.values["sort"] ?? "recent"}
                onChange={(event) => page.setField("sort", event.target.value)}
                aria-label="Sort"
                name="sort"
              >
                <option value="recent">{"Recently Saved"}</option>
                <option value="oldest">{"Oldest Saved"}</option>
                <option value="name">{"Name A–Z"}</option>
                <option value="citations">{"Highest Citations"}</option>
                {page.tab === "tab-scholars-content" && <option value="h-index">Highest H-index</option>}
              </select>
            </div>
            <div className="flex items-center bg-surface-container-low p-1 rounded-xl">
              <button
                id="grid-view-btn"
                title="Grid View"
                className="p-1.5 rounded-lg bg-surface-container-lowest text-primary shadow-sm"
                type="button"
                onClick={() => page.setView("grid")}
                aria-label="Grid View"
              >
                <Icon
                  name="grid_view"
                  className="material-symbols-outlined text-[20px]"
                />
              </button>
              <button
                id="list-view-btn"
                title="List View"
                className="p-1.5 rounded-lg text-outline hover:text-primary transition-colors"
                type="button"
                onClick={() => page.setView("list")}
                aria-label="List View"
              >
                <Icon
                  name="view_list"
                  className="material-symbols-outlined text-[20px]"
                />
              </button>
            </div>
            <button
              className="px-3.5 py-2 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container-low font-label-md text-label-md transition-colors flex items-center gap-1"
              type="button"
              onClick={() => page.reset()}
            >
              <Icon
                name="restart_alt"
                className="material-symbols-outlined text-[16px]"
              />
              <span>{"Clear Search"}</span>
            </button>
          </div>
        </div>
        <div hidden={page.tab !== "tab-scholars-content"}>
          <FavouritesCollection type="researchers" />
        </div>
        <div hidden={page.tab !== "tab-publications-content"}>
          <FavouritesCollection type="publications" />
        </div>
        <div className="mt-space-xl p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm">
          <div className="flex items-center gap-space-sm mb-space-md">
            <div className="w-8 h-8 rounded-lg bg-surface-container text-primary flex items-center justify-center">
              <Icon
                name="shield"
                className="material-symbols-outlined text-[20px]"
              />
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
              {"Understanding Personalization & Favourites"}
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
            <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-space-xs">
              <div className="flex items-center gap-space-xs text-secondary font-title-md text-title-md">
                <Icon
                  name="lock"
                  className="material-symbols-outlined text-[20px]"
                />
                <span>{"Private to Your Account"}</span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                {
                  " Favourites are never made public without your explicit consent. Your reading priorities and intellectual directions remain secure in your private scholarly workspace. "
                }
              </p>
            </div>
            <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-space-xs">
              <div className="flex items-center gap-space-xs text-secondary font-title-md text-title-md">
                <Icon
                  name="category"
                  className="material-symbols-outlined text-[20px]"
                />
                <span>{"Supported Entities"}</span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                {
                  " Research Companion currently supports saving Favourite Scholars and Favourite Publications. Research areas and topical disciplines are managed independently via your Research Interests. "
                }
              </p>
            </div>
            <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-space-xs">
              <div className="flex items-center gap-space-xs text-secondary font-title-md text-title-md">
                <Icon
                  name="database"
                  className="material-symbols-outlined text-[20px]"
                />
                <span>{"Preserved Repository Integrity"}</span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                {
                  " Removing an item from your favourites list only updates your personal collection and has zero effect on the researcher's verified bibliographic records or campus affiliation metrics. "
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
