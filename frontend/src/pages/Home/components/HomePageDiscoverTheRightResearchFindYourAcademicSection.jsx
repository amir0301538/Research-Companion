import Icon from "../../../components/common/Icon";

export default function DiscoverTheRightResearchFindYourAcademicSection() {
  return (
    <div className="relative w-full overflow-hidden">
      <div className="absolute -top-40 right-10 w-96 h-96 bg-secondary-fixed/30 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute top-80 -left-20 w-80 h-80 bg-tertiary-fixed/20 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <section
        id="overview"
        className="max-w-[1440px] mx-auto px-margin-desktop pt-space-xl pb-24 scroll-mt-16"
      >
        <div className="grid grid-cols-12 gap-gutter items-center">
          <div className="col-span-12 lg:col-span-7 flex flex-col items-start pr-0 lg:pr-space-lg">
            <div className="inline-flex items-center gap-space-xs px-3 py-1.5 rounded-full bg-secondary/10 text-secondary mb-space-md">
              <Icon
                name="auto_awesome"
                className="material-symbols-outlined text-[15px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              />
              <span className="font-label-sm text-label-sm uppercase tracking-wider font-semibold">
                {"Academic Research Made Accessible"}
              </span>
            </div>
            <h1 className="font-headline-xl text-headline-xl text-primary tracking-tight mb-space-md leading-tight">
              {" Discover the Right "}
              <span className="text-secondary font-headline-xl text-headline-xl">
                {"Research"}
              </span>
              {"."}
              <br />
              {"Find Your "}
              <span className="text-secondary font-headline-xl text-headline-xl">
                {"Academic Direction"}
              </span>
              {". "}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-space-xl max-w-2xl">
              {
                " Research Companion helps novice research scholars explore academic fields, discover influential researchers, find relevant publications, and understand university research performance — all in one place. "
              }
            </p>
            <div className="flex flex-wrap items-center gap-space-md mb-space-xl">
              <a
                href="#search-preview"
                className="inline-flex items-center justify-center gap-space-sm px-6 py-3.5 rounded-xl bg-secondary text-on-secondary font-title-md text-title-md shadow-md hover:bg-secondary/90 transition-all hover:translate-y-[-1px]"
              >
                <span>{"Start Exploring"}</span>
                <Icon
                  name="arrow_forward"
                  className="material-symbols-outlined text-[18px]"
                />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-space-sm px-6 py-3.5 rounded-xl bg-surface-container-lowest text-on-surface font-title-md text-title-md shadow-sm hover:bg-surface-container-low transition-all"
              >
                <Icon
                  name="play_circle"
                  className="material-symbols-outlined text-[20px] text-secondary"
                />
                <span>{"See How It Works"}</span>
              </a>
            </div>
            <div className="pt-space-md w-full">
              <p className="font-label-md text-label-md text-on-surface-variant font-medium mb-space-sm">
                {" Built for students, researchers, and academic discovery. "}
              </p>
              <div className="flex flex-wrap items-center gap-space-xs">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface font-body-sm text-body-sm">
                  <Icon
                    name="check_circle"
                    className="material-symbols-outlined text-[14px] text-on-tertiary-container"
                  />
                  <span>{"Research Area Discovery"}</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface font-body-sm text-body-sm">
                  <Icon
                    name="check_circle"
                    className="material-symbols-outlined text-[14px] text-on-tertiary-container"
                  />
                  <span>{"Scholar Insights"}</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface font-body-sm text-body-sm">
                  <Icon
                    name="check_circle"
                    className="material-symbols-outlined text-[14px] text-on-tertiary-container"
                  />
                  <span>{"Academic Recommendations"}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-5 relative mt-space-xl lg:mt-0">
            <div className="relative rounded-2xl bg-surface-container-lowest shadow-xl p-space-lg">
              <div className="flex items-center justify-between pb-space-md mb-space-md bg-surface-container-low/60 -mx-space-lg -mt-space-lg px-space-lg pt-4 rounded-t-2xl">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-error/70"></div>
                  <div className="w-3 h-3 rounded-full bg-secondary-container/50"></div>
                  <div className="w-3 h-3 rounded-full bg-on-tertiary-container/60"></div>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  {"Research Companion platform preview"}
                </span>
                <Icon
                  name="open_in_full"
                  className="material-symbols-outlined text-outline text-[16px]"
                />
              </div>
              <div className="space-y-space-md">
                <div className="flex items-center gap-space-sm px-3 py-2 bg-surface-container-low rounded-xl">
                  <Icon
                    name="search"
                    className="material-symbols-outlined text-outline text-[18px]"
                  />
                  <span className="font-body-sm text-body-sm text-outline flex-1">
                    {"Artificial Intelligence in Healthcare..."}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-secondary text-on-secondary font-label-sm text-label-sm">
                    {"Query"}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  <div className="bg-surface-container p-2.5 rounded-lg text-center">
                    <div className="font-headline-sm text-headline-sm text-primary font-bold">
                      {"4"}
                    </div>
                    <div className="font-label-sm text-label-sm text-on-surface-variant">
                      {"Universities"}
                    </div>
                  </div>
                  <div className="bg-surface-container p-2.5 rounded-lg text-center">
                    <div className="font-headline-sm text-headline-sm text-primary font-bold">
                      {"4"}
                    </div>
                    <div className="font-label-sm text-label-sm text-on-surface-variant">
                      {"Scholars"}
                    </div>
                  </div>
                  <div className="bg-surface-container p-2.5 rounded-lg text-center">
                    <div className="font-headline-sm text-headline-sm text-primary font-bold">
                      {"178"}
                    </div>
                    <div className="font-label-sm text-label-sm text-on-surface-variant">
                      {"Publications"}
                    </div>
                  </div>
                  <div className="bg-surface-container p-2.5 rounded-lg text-center">
                    <div className="font-headline-sm text-headline-sm text-primary font-bold">
                      {"10"}
                    </div>
                    <div className="font-label-sm text-label-sm text-on-surface-variant">
                      {"Areas"}
                    </div>
                  </div>
                </div>
                <div className="p-space-md bg-surface-container-low rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-space-md">
                    <div className="w-12 h-12 rounded-xl bg-primary-container text-on-secondary-container flex items-center justify-center font-headline-sm text-headline-sm font-semibold">
                      {" UK "}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="font-title-md text-title-md text-primary">
                          {"Prof. Dr. Umar Shahbaz Khan"}
                        </h4>
                        <Icon
                          name="verified"
                          className="material-symbols-outlined text-secondary text-[16px]"
                        />
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {"Hamdard University • Robotics & AI"}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-headline-sm text-headline-sm text-secondary font-bold">
                      {"145"}
                    </div>
                    <div className="font-label-sm text-label-sm text-on-surface-variant">
                      {"Publications"}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between p-2.5 bg-surface-container rounded-lg">
                  <div className="flex items-center gap-2">
                    <Icon
                      name="verified_user"
                      className="material-symbols-outlined text-on-tertiary-container text-[18px]"
                    />
                    <span className="font-label-md text-label-md text-on-surface font-medium">
                      {"Illustrative Research Match Preview"}
                    </span>
                  </div>
                  <span className="font-label-sm text-label-sm text-secondary font-semibold">
                    {"View Profile →"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
