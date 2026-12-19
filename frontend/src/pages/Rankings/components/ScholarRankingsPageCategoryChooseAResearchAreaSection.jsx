import Icon from "../../../components/common/Icon";
import { usePage } from "../../../hooks/PageContext";

export default function CategoryChooseAResearchAreaSection() {
  const page = usePage();
  return (
    <section className="bg-surface-container-lowest rounded-xl shadow-sm p-space-lg mb-space-md relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary via-secondary-container to-secondary-fixed"></div>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md mb-space-md">
        <div>
          <h2 className="font-headline-sm text-headline-sm text-primary flex items-center gap-2">
            <Icon
              name="category"
              className="material-symbols-outlined text-secondary text-[22px]"
            />
            {" Choose a Research Area "}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
            {
              " Select an academic field to discover scholars ranked according to research performance within that specific area. "
            }
          </p>
        </div>
        <div className="flex items-center gap-2 bg-surface-container-high/60 px-3 py-1.5 rounded-full self-start lg:self-auto">
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
          <span className="font-label-sm text-label-sm text-on-surface font-semibold tracking-wide">
            {"Live Taxonomy Node: RA-0883"}
          </span>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-space-md items-end">
        <div className="lg:col-span-4 flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label className="font-label-md text-label-md font-semibold text-on-surface">
              {"Primary Research Area"}
            </label>
            <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-surface-container-highest text-secondary">
              {"Selected Discipline"}
            </span>
          </div>
          <div className="relative flex items-center bg-surface-container-low rounded-lg focus-within:bg-surface-container-lowest transition-all">
            <Icon
              name="psychology"
              className="material-symbols-outlined text-[20px] text-secondary ml-3 pointer-events-none"
            />
            <select
              className="w-full bg-transparent font-title-md text-title-md text-on-surface py-2.5 pl-2 pr-8 focus:outline-none cursor-pointer"
              value={page.values["field-1"] ?? "Artificial Intelligence"}
              onChange={(event) => page.setField("field-1", event.target.value)}
              aria-label="Field 1"
              name="field-1"
            >
              <option value="Artificial Intelligence">
                {"Artificial Intelligence"}
              </option>
              <option value="Natural Language Processing">
                {"Natural Language Processing"}
              </option>
              <option value="Computer Vision">{"Computer Vision"}</option>
              <option value="Reinforcement Learning">
                {"Reinforcement Learning"}
              </option>
              <option value="Robotics & Autonomous Systems">
                {"Robotics & Autonomous Systems"}
              </option>
            </select>
            <Icon
              name="expand_more"
              className="material-symbols-outlined text-[18px] text-outline-variant absolute right-3 pointer-events-none"
            />
          </div>
        </div>
        <div className="lg:col-span-3 flex flex-col gap-1.5">
          <label className="font-label-md text-label-md font-semibold text-on-surface">
            {"Affiliated University"}
          </label>
          <div className="relative flex items-center bg-surface-container-low rounded-lg focus-within:bg-surface-container-lowest transition-all">
            <Icon
              name="apartment"
              className="material-symbols-outlined text-[20px] text-outline ml-3 pointer-events-none"
            />
            <select
              className="w-full bg-transparent font-body-md text-body-md text-on-surface py-2.5 pl-2 pr-8 focus:outline-none cursor-pointer"
              value={page.values["university"] ?? ""}
              onChange={(event) =>
                page.setField("university", event.target.value)
              }
              aria-label="University"
              name="university"
            >
              <option value="">{"All Universities"}</option>
              <option value="hamdard">{"Hamdard University"}</option>
              <option value="riphah">
                {"Riphah International University"}
              </option>
              <option value="nust">{"NUST"}</option>
              <option value="air">{"Air University"}</option>
            </select>
            <Icon
              name="expand_more"
              className="material-symbols-outlined text-[18px] text-outline-variant absolute right-3 pointer-events-none"
            />
          </div>
        </div>
        <div className="lg:col-span-2 flex flex-col gap-1.5">
          <div className="flex items-center gap-1">
            <label className="font-label-md text-label-md font-semibold text-on-surface">
              {"Scholar Status"}
            </label>
            <Icon
              name="help"
              title="Status is based on cumulative publication count, not domain-specific influence scores."
              className="material-symbols-outlined text-[15px] text-outline cursor-help"
            />
          </div>
          <div className="relative flex items-center bg-surface-container-low rounded-lg focus-within:bg-surface-container-lowest transition-all">
            <select
              className="w-full bg-transparent font-body-md text-body-md text-on-surface py-2.5 px-3 pr-8 focus:outline-none cursor-pointer"
              value={page.values["researcher"] ?? ""}
              onChange={(event) =>
                page.setField("researcher", event.target.value)
              }
              aria-label="Researcher"
              name="researcher"
            >
              <option value="">{"All Scholars"}</option>
              <option value="novice-0-9-pubs">{"Novice (0-9 pubs)"}</option>
              <option value="senior-10-49-pubs">{"Senior (10-49 pubs)"}</option>
              <option value="expert-50-pubs">{"Expert (50+ pubs)"}</option>
            </select>
            <Icon
              name="expand_more"
              className="material-symbols-outlined text-[18px] text-outline-variant absolute right-3 pointer-events-none"
            />
          </div>
        </div>
        <div className="lg:col-span-1 flex flex-col gap-1.5">
          <label className="font-label-md text-label-md font-semibold text-on-surface">
            {"Limit"}
          </label>
          <div className="relative flex items-center bg-surface-container-low rounded-lg focus-within:bg-surface-container-lowest transition-all">
            <select
              className="w-full bg-transparent font-body-md text-body-md text-on-surface py-2.5 px-3 pr-7 focus:outline-none cursor-pointer"
              value={page.values["field-2"] ?? "Top 10"}
              onChange={(event) => page.setField("field-2", event.target.value)}
              aria-label="Field 2"
              name="field-2"
            >
              <option value="Top 10">{"Top 10"}</option>
              <option value="Top 25">{"Top 25"}</option>
              <option value="Top 50">{"Top 50"}</option>
            </select>
            <Icon
              name="expand_more"
              className="material-symbols-outlined text-[16px] text-outline-variant absolute right-2 pointer-events-none"
            />
          </div>
        </div>
        <div className="lg:col-span-2 flex items-center gap-2">
          <button
            className="flex-1 flex items-center justify-center gap-1.5 bg-secondary text-on-secondary px-3 py-2.5 rounded-lg font-title-md text-title-md hover:bg-secondary-container transition-all shadow-sm"
            type="button"
            onClick={() => page.go("/rankings/universities")}
          >
            <Icon
              name="leaderboard"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{"Rankings"}</span>
          </button>
          <button
            title="Reset Filters"
            className="px-2.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
            type="button"
            onClick={() => page.act("demo", { label: "refresh" })}
          >
            <Icon
              name="refresh"
              className="material-symbols-outlined text-[18px]"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
