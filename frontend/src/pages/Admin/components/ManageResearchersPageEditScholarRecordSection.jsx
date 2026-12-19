import Icon from "../../../components/common/Icon";
import SourceDialog from "../../../components/ui/SourceDialog";
import { usePage } from "../../../hooks/PageContext";

export default function EditScholarRecordSection() {
  const page = usePage();
  return (
    <div
      id="drawerBackdrop"
      className="fixed inset-0 bg-primary/40 backdrop-blur-sm z-50 hidden transition-opacity duration-300"
    >
      <SourceDialog id="drawerPanel" title="Edit Scholar Record">
        <div
          id="drawerPanel"
          className="right-0 top-0 bottom-0 w-full max-w-xl bg-surface-container-lowest shadow-2xl flex flex-col justify-between transform transition-transform duration-300 ease-in-out"
        >
          <div className="p-space-lg border-b border-surface-container bg-surface flex items-start justify-between">
            <div>
              <div className="flex items-center gap-space-xs mb-1">
                <span className="font-label-sm text-label-sm font-semibold uppercase tracking-wider text-secondary">
                  {"Record Maintenance"}
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high font-mono text-[11px] text-on-surface-variant font-bold">
                  {"ID: SCH-001"}
                </span>
              </div>
              <h2
                id="drawerTitle"
                className="font-headline-sm text-headline-sm text-primary"
              >
                {"Edit Scholar Record"}
              </h2>
            </div>
            <button
              aria-label="Close"
              id="closeDrawerBtn"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors"
              type="button"
              onClick={() => page.closeDialog()}
            >
              <Icon
                name="close"
                className="material-symbols-outlined text-[20px]"
              />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-space-lg space-y-space-lg">
            <div className="p-space-md rounded-lg bg-surface-container-high/60 flex items-start gap-space-sm text-on-surface-variant">
              <Icon
                name="info"
                className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5"
              />
              <p className="font-body-sm text-body-sm leading-normal">
                {
                  " Changes to academic metadata affect future intelligence models and scholarly recommendations. User credentials or login permissions must be managed via the System IAM Portal. "
                }
              </p>
            </div>
            <form
              id="scholarForm"
              className="space-y-space-md"
              onSubmit={(event) => {
                event.preventDefault();
                page.submit();
              }}
            >
              <div className="space-y-1">
                <label className="font-label-md text-label-md text-on-surface font-medium">
                  {"Full Name & Title"}
                </label>
                <input
                  id="drawerScholarName"
                  type="text"
                  className="w-full h-10 px-space-md rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/20 transition-all"
                  value={
                    page.values["drawerScholarName"] ??
                    "Prof. Dr. Umar Shahbaz Khan"
                  }
                  onChange={(event) =>
                    page.setField("drawerScholarName", event.target.value)
                  }
                  name="drawerScholarName"
                />
              </div>
              <div className="space-y-1">
                <label className="font-label-md text-label-md text-on-surface font-medium">
                  {"Academic Institutional Email"}
                </label>
                <input
                  id="drawerScholarEmail"
                  type="email"
                  className="w-full h-10 px-space-md rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/20 transition-all"
                  value={
                    page.values["drawerScholarEmail"] ?? "u.khan@hamdard.edu.pk"
                  }
                  onChange={(event) =>
                    page.setField("drawerScholarEmail", event.target.value)
                  }
                  name="drawerScholarEmail"
                />
              </div>
              <div className="space-y-1">
                <label className="font-label-md text-label-md text-on-surface font-medium">
                  {"Affiliated University"}
                </label>
                <div className="relative">
                  <select
                    id="drawerScholarUni"
                    className="w-full h-10 px-space-md pr-8 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md appearance-none outline-none focus:bg-surface-container-lowest cursor-pointer"
                    value={
                      page.values["drawerScholarUni"] ?? "Hamdard University"
                    }
                    onChange={(event) =>
                      page.setField("drawerScholarUni", event.target.value)
                    }
                    name="drawerScholarUni"
                  >
                    <option value="Hamdard University">
                      {"Hamdard University"}
                    </option>
                    <option value="Riphah International University">
                      {"Riphah International University"}
                    </option>
                    <option value="National University of Sciences and Technology (NUST)">
                      {"National University of Sciences and Technology (NUST)"}
                    </option>
                    <option value="Air University">{"Air University"}</option>
                  </select>
                  <Icon
                    name="expand_more"
                    className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none text-[18px]"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="font-label-md text-label-md text-on-surface font-medium">
                  {"Google Scholar Profile URL"}
                </label>
                <div className="relative">
                  <input
                    id="drawerScholarUrl"
                    type="url"
                    className="w-full h-10 pl-10 pr-space-md rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/20 transition-all"
                    value={
                      page.values["drawerScholarUrl"] ??
                      "https://scholar.google.com/citations?user=UKhan789"
                    }
                    onChange={(event) =>
                      page.setField("drawerScholarUrl", event.target.value)
                    }
                    name="drawerScholarUrl"
                  />
                  <Icon
                    name="link"
                    className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-space-sm pt-space-xs">
                <div className="space-y-1">
                  <label className="font-label-sm text-label-sm text-on-surface-variant">
                    {"Verified Pubs"}
                  </label>
                  <input
                    id="drawerScholarPubs"
                    type="number"
                    className="w-full h-10 px-3 rounded-lg bg-surface-container-low text-on-surface font-title-md text-title-md outline-none focus:bg-surface-container-lowest"
                    value={page.values["drawerScholarPubs"] ?? "145"}
                    onChange={(event) =>
                      page.setField("drawerScholarPubs", event.target.value)
                    }
                    name="drawerScholarPubs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-label-sm text-label-sm text-on-surface-variant">
                    {"Citations"}
                  </label>
                  <input
                    id="drawerScholarCits"
                    type="number"
                    className="w-full h-10 px-3 rounded-lg bg-surface-container-low text-on-surface font-title-md text-title-md outline-none focus:bg-surface-container-lowest"
                    value={page.values["drawerScholarCits"] ?? "2375"}
                    onChange={(event) =>
                      page.setField("drawerScholarCits", event.target.value)
                    }
                    name="drawerScholarCits"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-label-sm text-label-sm text-on-surface-variant">
                    {"H-Index"}
                  </label>
                  <input
                    id="drawerScholarHIndex"
                    type="number"
                    className="w-full h-10 px-3 rounded-lg bg-surface-container-low text-on-surface font-title-md text-title-md outline-none focus:bg-surface-container-lowest"
                    value={page.values["drawerScholarHIndex"] ?? "28"}
                    onChange={(event) =>
                      page.setField("drawerScholarHIndex", event.target.value)
                    }
                    name="drawerScholarHIndex"
                  />
                </div>
              </div>
              <div className="space-y-2 pt-space-xs">
                <div className="flex items-center justify-between">
                  <label className="font-label-md text-label-md text-on-surface font-medium">
                    {"Associated Research Areas (5)"}
                  </label>
                  <button
                    className="text-secondary font-label-sm text-label-sm hover:underline flex items-center gap-0.5"
                    type="button"
                    onClick={() => page.act("demo", { label: "add Add Area" })}
                  >
                    <Icon
                      name="add"
                      className="material-symbols-outlined text-[14px]"
                    />
                    {" Add Area "}
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 p-space-sm rounded-lg bg-surface-container-low">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-surface-container-lowest text-on-surface font-label-sm text-label-sm shadow-sm">
                    {" Robotics "}
                    <Icon
                      name="cancel"
                      className="material-symbols-outlined text-[14px] text-outline hover:text-error cursor-pointer"
                    />
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-surface-container-lowest text-on-surface font-label-sm text-label-sm shadow-sm">
                    {" Autonomous Systems "}
                    <Icon
                      name="cancel"
                      className="material-symbols-outlined text-[14px] text-outline hover:text-error cursor-pointer"
                    />
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-surface-container-lowest text-on-surface font-label-sm text-label-sm shadow-sm">
                    {" Control Engineering "}
                    <Icon
                      name="cancel"
                      className="material-symbols-outlined text-[14px] text-outline hover:text-error cursor-pointer"
                    />
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-surface-container-lowest text-on-surface font-label-sm text-label-sm shadow-sm">
                    {" Machine Learning "}
                    <Icon
                      name="cancel"
                      className="material-symbols-outlined text-[14px] text-outline hover:text-error cursor-pointer"
                    />
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-surface-container-lowest text-on-surface font-label-sm text-label-sm shadow-sm">
                    {" Signal Processing "}
                    <Icon
                      name="cancel"
                      className="material-symbols-outlined text-[14px] text-outline hover:text-error cursor-pointer"
                    />
                  </span>
                </div>
              </div>
              <div className="space-y-1 pt-space-xs">
                <label className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                  {"Calculated Status Tier (Derived)"}
                </label>
                <div className="flex items-center justify-between p-space-sm px-space-md rounded-lg bg-tertiary-fixed/20">
                  <div className="flex items-center gap-space-xs">
                    <Icon
                      name="stars"
                      className="material-symbols-outlined text-on-tertiary-container text-[20px]"
                    />
                    <span className="font-title-md text-title-md text-on-tertiary-container font-semibold">
                      {"Expert Status"}
                    </span>
                  </div>
                  <span className="font-body-sm text-body-sm text-on-tertiary-container">
                    {"Publication threshold: 50+"}
                  </span>
                </div>
              </div>
            </form>
          </div>
          <div className="p-space-lg bg-surface border-t border-surface-container flex items-center justify-end gap-space-sm">
            <button
              id="cancelDrawerBtn"
              className="px-space-lg py-2.5 rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container font-title-md text-title-md transition-colors"
              type="button"
              onClick={() => page.closeDialog()}
            >
              {" Cancel "}
            </button>
            <button
              id="saveDrawerBtn"
              className="px-space-xl py-2.5 rounded-lg bg-secondary text-on-secondary hover:bg-secondary-container font-title-md text-title-md shadow-md hover:shadow-lg transition-all"
              type="button"
              onClick={() => page.act("save", { label: "Save Changes" })}
            >
              {" Save Changes "}
            </button>
          </div>
        </div>
      </SourceDialog>
    </div>
  );
}
