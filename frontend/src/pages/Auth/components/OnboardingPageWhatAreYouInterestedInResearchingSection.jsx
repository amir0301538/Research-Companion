import Icon from "../../../components/common/Icon";
import InterestPicker from "../../../components/forms/InterestPicker";
import { usePage } from "../../../hooks/PageContext";

export default function WhatAreYouInterestedInResearchingSection() {
  const page = usePage();
  return (
    <section className="w-full py-space-xl px-margin flex flex-col items-center">
      <div className="w-full max-w-[1100px] flex flex-col gap-space-xl">
        <div className="w-full flex items-center justify-center">
          <div className="inline-flex items-center gap-space-md bg-surface-container-lowest px-space-lg py-space-sm rounded-full shadow-sm">
            <div className="flex items-center gap-space-xs">
              <span className="w-6 h-6 rounded-full bg-tertiary-fixed text-tertiary-container flex items-center justify-center shadow-xs">
                <Icon
                  name="check"
                  className="material-symbols-outlined text-[16px] font-bold"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                />
              </span>
              <span className="font-label-md text-label-md text-on-surface font-medium">
                {"Account Details"}
              </span>
            </div>
            <div className="w-8 h-0.5 bg-surface-container-high rounded-full"></div>
            <div className="flex items-center gap-space-xs">
              <span className="px-2.5 py-0.5 rounded-full bg-secondary text-on-secondary font-label-sm text-label-sm tracking-wide">
                {" Step 2 of 2 "}
              </span>
              <span className="font-label-md text-label-md text-secondary font-semibold">
                {"Research Interests"}
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center text-center max-w-[760px] mx-auto gap-space-sm">
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold bg-surface-container px-3 py-1 rounded-full">
            {" Tailored Discovery Matrix "}
          </span>
          <h1 className="font-headline-xl text-headline-xl text-primary tracking-tight">
            {" What Are You Interested in Researching? "}
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[680px]">
            {
              " Choose the academic research areas that interest you. We’ll use your selections to help you discover relevant scholars, publications, and universities. "
            }
          </p>
          <p className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1.5 opacity-80">
            <Icon
              name="info"
              className="material-symbols-outlined text-[16px] text-on-tertiary-container"
            />
            {
              " You can select multiple research areas and update your preferences anytime. "
            }
          </p>
        </div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md pt-space-xs">
          <div className="relative w-full md:w-[420px]">
            <Icon
              name="search"
              className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-[20px]"
            />
            <input
              id="interest-search"
              placeholder="Search research areas (e.g. AI, Cyber, Ethics)..."
              type="text"
              className="w-full h-11 pl-10 pr-4 bg-surface-container-lowest text-on-surface font-body-md text-body-md rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary placeholder:text-outline transition-all"
              value={page.values["q"] ?? ""}
              onChange={(event) => page.setField("q", event.target.value)}
              name="q"
            />
          </div>
          <div className="flex items-center justify-between md:justify-end gap-space-md">
            <div className="flex items-center gap-2">
              <span className="font-title-md text-title-md text-primary">
                {"Available Research Areas"}
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container px-2 py-0.5 rounded-md">
                {"12 fields"}
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-secondary-fixed text-on-secondary-fixed font-label-md text-label-md px-3 py-1 rounded-full shadow-xs">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              <span id="selected-counter">
                {page.interests.length} selected
              </span>
            </div>
          </div>
        </div>
        <InterestPicker savedOnly={false} />
        <div className="w-full flex items-center justify-center gap-2 text-on-surface-variant font-label-sm text-label-sm opacity-70">
          <Icon
            name="terminal"
            className="material-symbols-outlined text-[16px]"
          />
          <span>
            {
              "Illustrative research-area options; production options will come from the database."
            }
          </span>
        </div>
        <div className="w-full bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-space-md">
          <div className="flex flex-col gap-space-xs">
            <span className="font-title-md text-title-md text-primary">
              {"Your Selected Interests"}
            </span>
            <InterestPicker chipsOnly />
          </div>
          <button
            id="clear-all-btn"
            className="self-start md:self-center font-label-md text-label-md text-outline hover:text-error transition-colors px-3 py-2 rounded-lg hover:bg-surface-container-low flex items-center gap-1"
            type="button"
            onClick={() => page.setDraftInterests([])}
          >
            <Icon
              name="restart_alt"
              className="material-symbols-outlined text-[18px]"
            />
            <span>{"Clear All"}</span>
          </button>
        </div>
        <div className="w-full bg-surface-container-low rounded-xl p-space-lg shadow-sm flex items-start gap-space-md">
          <div className="w-10 h-10 rounded-full bg-surface-container-lowest text-secondary flex-shrink-0 flex items-center justify-center shadow-xs">
            <Icon
              name="lightbulb"
              className="material-symbols-outlined text-[22px]"
            />
          </div>
          <div className="flex flex-col gap-1">
            <h2 className="font-title-md text-title-md text-primary">
              {"Why choose research interests?"}
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              {
                " Your selected interests help Research Companion guide you toward relevant academic resources. You can change your preferences whenever your research direction evolves. You are not limited to your selected research areas and can explore other academic fields at any time. "
              }
            </p>
          </div>
        </div>
        <div className="flex flex-col items-center gap-space-sm pt-space-xs pb-space-lg">
          <div className="flex flex-col sm:flex-row items-center gap-space-md w-full sm:w-auto">
            <button
              className="w-full sm:w-auto px-8 py-3.5 bg-secondary text-on-secondary font-title-md text-title-md rounded-xl shadow-md hover:bg-secondary-container transition-all flex items-center justify-center gap-2 group"
              type="button"
              onClick={() => page.act("save-interests")}
            >
              <span>{"Save Interests & Continue"}</span>
              <Icon
                name="arrow_forward"
                className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform"
              />
            </button>
            <button
              className="w-full sm:w-auto px-6 py-3.5 bg-surface-container-lowest text-on-surface font-title-md text-title-md rounded-xl shadow-sm hover:bg-surface-container-low transition-colors text-center"
              type="button"
              onClick={() => page.go("/dashboard")}
            >
              {" Skip for Now "}
            </button>
          </div>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {
              " You can update your interests later from your account settings. "
            }
          </span>
        </div>
      </div>
    </section>
  );
}
