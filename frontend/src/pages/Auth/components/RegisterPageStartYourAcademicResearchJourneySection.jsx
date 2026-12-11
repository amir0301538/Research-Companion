import Icon from "../../../components/common/Icon";

export default function StartYourAcademicResearchJourneySection() {
  return (
    <div className="relative z-10 my-auto flex flex-col gap-space-lg">
      <div className="w-full bg-primary/40 rounded-xl p-space-lg backdrop-blur-sm relative overflow-hidden">
        <div className="flex items-center justify-between mb-space-md">
          <div className="flex items-center gap-space-xs">
            <Icon
              name="hub"
              className="material-symbols-outlined text-secondary-fixed text-[18px]"
            />
            <span className="font-label-sm text-label-sm text-secondary-fixed font-semibold">
              {"Knowledge Topology Engine"}
            </span>
          </div>
          <span className="font-label-sm text-label-sm bg-tertiary-container text-tertiary-fixed px-2 py-0.5 rounded-full font-medium">
            {"v2.4 Active"}
          </span>
        </div>
        <svg
          fill="none"
          viewBox="0 0 380 130"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-32 text-outline-variant"
        >
          <line
            stroke="currentColor"
            strokeDasharray="3 3"
            strokeOpacity="0.3"
            strokeWidth="1.5"
            x1="50"
            x2="130"
            y1="65"
            y2="35"
          ></line>
          <line
            stroke="currentColor"
            strokeOpacity="0.3"
            strokeWidth="1.5"
            x1="130"
            x2="220"
            y1="35"
            y2="75"
          ></line>
          <line
            stroke="currentColor"
            strokeOpacity="0.3"
            strokeWidth="1.5"
            x1="220"
            x2="310"
            y1="75"
            y2="30"
          ></line>
          <line
            stroke="currentColor"
            strokeDasharray="3 3"
            strokeOpacity="0.3"
            strokeWidth="1.5"
            x1="130"
            x2="180"
            y1="35"
            y2="105"
          ></line>
          <line
            stroke="currentColor"
            strokeOpacity="0.3"
            strokeWidth="1.5"
            x1="180"
            x2="270"
            y1="105"
            y2="100"
          ></line>
          <line
            stroke="currentColor"
            strokeOpacity="0.3"
            strokeWidth="1.5"
            x1="270"
            x2="310"
            y1="100"
            y2="30"
          ></line>
          <circle cx="50" cy="65" r="7" className="fill-primary-fixed"></circle>
          <circle cx="130" cy="35" r="12" className="fill-secondary"></circle>
          <circle
            cx="220"
            cy="75"
            r="16"
            className="fill-tertiary-fixed-dim"
          ></circle>
          <circle
            cx="310"
            cy="30"
            r="10"
            className="fill-primary-fixed"
          ></circle>
          <circle
            cx="180"
            cy="105"
            r="8"
            className="fill-secondary-container"
          ></circle>
          <circle
            cx="270"
            cy="100"
            r="11"
            className="fill-secondary-fixed"
          ></circle>
          <text
            fill="#ffffff"
            fontFamily="Inter"
            fontSize="9"
            fontWeight="600"
            textAnchor="middle"
            x="130"
            y="39"
          >
            {"AI"}
          </text>
          <text
            fill="#002723"
            fontFamily="Inter"
            fontSize="9"
            fontWeight="700"
            textAnchor="middle"
            x="220"
            y="79"
          >
            {"LIT"}
          </text>
          <text
            fill="#00174b"
            fontFamily="Inter"
            fontSize="8"
            fontWeight="600"
            textAnchor="middle"
            x="270"
            y="104"
          >
            {"DATA"}
          </text>
        </svg>
        <div className="flex items-center justify-between text-body-sm text-surface-container-high mt-space-xs font-body-sm">
          <span>{"Dynamic Synthesis Mapping"}</span>
          <span className="text-tertiary-fixed font-medium">
            {"Research area discovery"}
          </span>
        </div>
      </div>
      <div>
        <h1 className="font-headline-lg text-headline-lg font-bold text-surface-container-lowest leading-tight">
          {" Start Your Academic Research Journey. "}
        </h1>
        <p className="font-body-md text-body-md text-surface-container-high mt-space-sm leading-relaxed">
          {
            " Create your Research Companion account to explore academic fields, discover relevant researchers, and find research resources tailored to your interests. "
          }
        </p>
      </div>
      <div className="flex flex-col gap-space-md pt-space-xs">
        <div className="flex items-start gap-space-md">
          <span className="font-title-md text-title-md font-bold text-tertiary-fixed shrink-0 pt-0.5">
            {"01"}
          </span>
          <div>
            <h2 className="font-title-md text-title-md font-semibold text-surface-container-lowest">
              {"Explore academic research areas."}
            </h2>
            <p className="font-body-sm text-body-sm text-primary-fixed-dim mt-0.5">
              {
                "Navigate interconnected theoretical subfields and emerging bibliographies with structured visual domain maps."
              }
            </p>
          </div>
        </div>
        <div className="flex items-start gap-space-md">
          <span className="font-title-md text-title-md font-bold text-tertiary-fixed shrink-0 pt-0.5">
            {"02"}
          </span>
          <div>
            <h2 className="font-title-md text-title-md font-semibold text-surface-container-lowest">
              {"Discover influential scholars & institutions."}
            </h2>
            <p className="font-body-sm text-body-sm text-primary-fixed-dim mt-0.5">
              {
                "Map key principal investigators, leading laboratories, and foundational authors driving contemporary breakthroughs."
              }
            </p>
          </div>
        </div>
        <div className="flex items-start gap-space-md">
          <span className="font-title-md text-title-md font-bold text-tertiary-fixed shrink-0 pt-0.5">
            {"03"}
          </span>
          <div>
            <h2 className="font-title-md text-title-md font-semibold text-surface-container-lowest">
              {"Save publications & receive recommendations."}
            </h2>
            <p className="font-body-sm text-body-sm text-primary-fixed-dim mt-0.5">
              {
                "Build persistent smart reading lists and unlock algorithmic paper synthesis curated for your thesis milestones."
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
