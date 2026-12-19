import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";

export default function TurnInterestsIntoRecommendationsSection() {
  const page = usePage();
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg mb-space-xl">
      <div className="p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-space-sm mb-3">
            <div className="w-8 h-8 rounded-lg bg-surface-container text-secondary flex items-center justify-center">
              <Icon
                name="recommend"
                className="material-symbols-outlined text-[20px]"
              />
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary">
              {"Turn Interests into Recommendations"}
            </h3>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
            {
              "Research Companion continuously calculates cosine similarity scores across scholarly outputs based on the topics you prioritize."
            }
          </p>
          <div className="space-y-3">
            <Link
              to="/recommendations"
              className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors group"
            >
              <div className="flex items-center gap-3">
                <Icon
                  name="person_search"
                  className="material-symbols-outlined text-secondary text-[20px]"
                />
                <div>
                  <div className="font-title-md text-title-md text-primary font-semibold group-hover:text-secondary transition-colors">
                    {"Scholar Recommendations"}
                  </div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant">
                    {
                      "Connect with principal investigators publishing in these fields"
                    }
                  </div>
                </div>
              </div>
              <Icon
                name="arrow_forward"
                className="material-symbols-outlined text-outline group-hover:text-secondary group-hover:translate-x-1 transition-all text-[18px]"
              />
            </Link>
            <button
              type="button"
              className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors group"
              onClick={() =>
                page.act("demo", {
                  label:
                    "article Publication Reading Lists Access curated milestone papers, preprint trends, and survey articles arrow_forward",
                })
              }
            >
              <div className="flex items-center gap-3">
                <Icon
                  name="article"
                  className="material-symbols-outlined text-secondary text-[20px]"
                />
                <div>
                  <div className="font-title-md text-title-md text-primary font-semibold group-hover:text-secondary transition-colors">
                    {"Publication Reading Lists"}
                  </div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant">
                    {
                      "Access curated milestone papers, preprint trends, and survey articles"
                    }
                  </div>
                </div>
              </div>
              <Icon
                name="arrow_forward"
                className="material-symbols-outlined text-outline group-hover:text-secondary group-hover:translate-x-1 transition-all text-[18px]"
              />
            </button>
            <button
              type="button"
              className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors group"
              onClick={() =>
                page.act("demo", {
                  label:
                    "apartment Institutional Benchmarks Locate university laboratories and funded doctoral cohorts arrow_forward",
                })
              }
            >
              <div className="flex items-center gap-3">
                <Icon
                  name="apartment"
                  className="material-symbols-outlined text-secondary text-[20px]"
                />
                <div>
                  <div className="font-title-md text-title-md text-primary font-semibold group-hover:text-secondary transition-colors">
                    {"Institutional Benchmarks"}
                  </div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant">
                    {
                      "Locate university laboratories and funded doctoral cohorts"
                    }
                  </div>
                </div>
              </div>
              <Icon
                name="arrow_forward"
                className="material-symbols-outlined text-outline group-hover:text-secondary group-hover:translate-x-1 transition-all text-[18px]"
              />
            </button>
          </div>
        </div>
        <div className="mt-space-md pt-3 flex items-center justify-between text-outline font-body-sm text-body-sm">
          <span>{"Updated real-time with scholarly metadata"}</span>
          <Icon name="sync" className="material-symbols-outlined text-[16px]" />
        </div>
      </div>
      <div className="p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-space-sm mb-3">
            <div className="w-8 h-8 rounded-lg bg-surface-container-low text-primary flex items-center justify-center">
              <Icon
                name="help_outline"
                className="material-symbols-outlined text-[20px]"
              />
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary">
              {"Understanding Research Interests"}
            </h3>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
            {
              "A transparent distinction between personal learning pathways and formal academic qualifications."
            }
          </p>
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-surface-container-low">
              <div className="flex items-center gap-2 font-title-md text-title-md text-primary font-semibold mb-1">
                <Icon
                  name="verified"
                  className="material-symbols-outlined text-on-tertiary-container text-[18px]"
                />
                {" Personal Exploratory Preferences "}
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {
                  "These tags indicate your intellectual curiosities, current thesis investigations, or areas where you need foundational literature review. They never constrain your access to other academic faculties."
                }
              </p>
            </div>
            <div className="p-4 rounded-xl bg-surface-container-low">
              <div className="flex items-center gap-2 font-title-md text-title-md text-primary font-semibold mb-1">
                <Icon
                  name="swap_horiz"
                  className="material-symbols-outlined text-secondary text-[18px]"
                />
                {" Flexible Modification at Any Time "}
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {
                  "Scholarly curiosity is iterative. You can add emerging methodologies, remove inactive disciplines, or reset your recommendation weighting as your graduate research pivots."
                }
              </p>
            </div>
          </div>
        </div>
        <div className="mt-space-md pt-3 flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm">
          <Icon
            name="shield"
            className="material-symbols-outlined text-[16px] text-secondary"
          />
          <span>
            {
              "Settings are private to your scholar profile and not publicly exposed."
            }
          </span>
        </div>
      </div>
    </div>
  );
}
