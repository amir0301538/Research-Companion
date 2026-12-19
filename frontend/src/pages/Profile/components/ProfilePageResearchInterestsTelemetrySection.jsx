import InterestPicker from "../../../components/forms/InterestPicker";
import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";

export default function ResearchInterestsTelemetrySection() {
  const page = usePage();
  return (
    <div
      id="panel-preferences"
      className="tab-panel flex flex-col gap-space-lg"
      hidden={page.tab !== "panel-preferences"}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
        <div className="lg:col-span-8 bg-surface-container-lowest rounded-xl p-space-lg shadow-sm space-y-space-lg">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-primary">
                {"Research Interests & Telemetry"}
              </h3>
              <span className="px-2.5 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                {"3 Configured"}
              </span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              {
                " Select foundational subject axes. The recommendation engine applies these vectors to weight paper relevance and discover newly indexed preprints. "
              }
            </p>
          </div>
          <div className="space-y-space-sm">
            <div className="font-label-md text-label-md text-on-surface font-semibold">
              {"Current Recommendation Filters"}
            </div>
            <InterestPicker chipsOnly />
          </div>
          <div className="space-y-space-sm pt-space-xs">
            <div className="font-label-md text-label-md text-on-surface font-semibold">
              {"Recommended Emerging Disciplines"}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                data-icon="chat"
                data-label="Natural Language Processing"
                className="add-chip-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-colors"
                type="button"
                onClick={() =>
                  page.act("demo", { label: "add Natural Language Processing" })
                }
              >
                <Icon
                  name="add"
                  className="material-symbols-outlined text-[16px]"
                />
                <span>{"Natural Language Processing"}</span>
              </button>
              <button
                data-icon="dna"
                data-label="Computational Biology"
                className="add-chip-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-colors"
                type="button"
                onClick={() =>
                  page.act("demo", { label: "add Computational Biology" })
                }
              >
                <Icon
                  name="add"
                  className="material-symbols-outlined text-[16px]"
                />
                <span>{"Computational Biology"}</span>
              </button>
              <button
                data-icon="blur_on"
                data-label="Quantum Computing"
                className="add-chip-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-colors"
                type="button"
                onClick={() =>
                  page.act("demo", { label: "add Quantum Computing" })
                }
              >
                <Icon
                  name="add"
                  className="material-symbols-outlined text-[16px]"
                />
                <span>{"Quantum Computing"}</span>
              </button>
            </div>
          </div>
          <div className="space-y-space-sm pt-space-sm">
            <div className="font-label-md text-label-md text-on-surface font-semibold">
              {"Notification & Feed Frequency"}
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-space-sm p-3 rounded-lg bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded text-secondary focus:ring-secondary/20 accent-secondary"
                  checked={Boolean(page.values["field-1"])}
                  onChange={(event) =>
                    page.setField("field-1", event.target.checked)
                  }
                  aria-label="Field 1"
                  name="field-1"
                />
                <div className="flex flex-col">
                  <span className="font-label-md text-label-md text-on-surface">
                    {"Weekly Synthesis Digest"}
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    {
                      "Top 5 papers matching your vectors delivered every Monday 08:00 GMT."
                    }
                  </span>
                </div>
              </label>
              <label className="flex items-center gap-space-sm p-3 rounded-lg bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded text-secondary focus:ring-secondary/20 accent-secondary"
                  checked={Boolean(page.values["field-2"])}
                  onChange={(event) =>
                    page.setField("field-2", event.target.checked)
                  }
                  aria-label="Field 2"
                  name="field-2"
                />
                <div className="flex flex-col">
                  <span className="font-label-md text-label-md text-on-surface">
                    {"Preprint Alert (arXiv & bioRxiv)"}
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    {
                      "Immediate ping when a tracked scholar posts an early-draft manuscript."
                    }
                  </span>
                </div>
              </label>
            </div>
          </div>
          <div className="pt-space-sm flex items-center justify-between">
            <Link
              to="/interests"
              className="text-secondary font-label-md text-label-md hover:underline inline-flex items-center gap-1"
            >
              <span>{"Open Full Taxonomy Hierarchy Explorer"}</span>
              <Icon
                name="open_in_new"
                className="material-symbols-outlined text-[16px]"
              />
            </Link>
            <button
              className="px-5 py-2 rounded-lg bg-secondary text-on-secondary font-label-md text-label-md shadow-sm hover:bg-secondary/95 transition-all"
              type="button"
              onClick={() =>
                page.act("save", { label: "Save Feed Preferences" })
              }
            >
              {" Save Feed Preferences "}
            </button>
          </div>
        </div>
        <div className="lg:col-span-4 space-y-space-md">
          <div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm space-y-space-sm">
            <div className="flex items-center justify-between">
              <span className="font-title-md text-title-md text-primary">
                {"Interest Weight Vector"}
              </span>
              <Icon
                name="radar"
                className="material-symbols-outlined text-secondary text-[20px]"
              />
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {
                " System allocation for automatic preprint synthesis and recommendation clustering: "
              }
            </p>
            <div className="space-y-3 pt-2">
              <div className="space-y-1">
                <div className="flex justify-between font-label-sm text-label-sm text-on-surface">
                  <span>{"Artificial Intelligence"}</span>
                  <span className="font-semibold text-secondary">{"45%"}</span>
                </div>
                <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                  <div
                    className="h-full bg-secondary rounded-full"
                    style={{ width: "45%" }}
                  ></div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-label-sm text-label-sm text-on-surface">
                  <span>{"Robotics & Autonomous"}</span>
                  <span className="font-semibold text-secondary">{"30%"}</span>
                </div>
                <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                  <div
                    className="h-full bg-secondary rounded-full"
                    style={{ width: "30%" }}
                  ></div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-label-sm text-label-sm text-on-surface">
                  <span>{"Data Science & Analytics"}</span>
                  <span className="font-semibold text-secondary">{"25%"}</span>
                </div>
                <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                  <div
                    className="h-full bg-secondary rounded-full"
                    style={{ width: "25%" }}
                  ></div>
                </div>
              </div>
            </div>
            <div className="mt-space-md p-3 rounded-lg bg-surface-container-low text-on-surface-variant font-body-sm text-body-sm">
              <div className="flex items-center gap-1.5 font-label-md text-label-md text-primary mb-1">
                <Icon
                  name="auto_awesome"
                  className="material-symbols-outlined text-secondary text-[16px]"
                />
                <span>{"Active Model: Vector-2.4 Scholastic"}</span>
              </div>
              {
                " Embeddings reflect papers indexed within the last 180 calendar days. "
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
