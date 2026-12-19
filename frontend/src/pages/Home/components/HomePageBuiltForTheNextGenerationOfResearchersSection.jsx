import Icon from "../../../components/common/Icon";

export default function BuiltForTheNextGenerationOfResearchersSection() {
  return (
    <section
      id="about"
      className="max-w-[1440px] mx-auto px-margin-desktop py-space-xl scroll-mt-16"
    >
      <div className="grid grid-cols-12 gap-gutter items-center">
        <div className="col-span-12 lg:col-span-6 flex flex-col items-start pr-0 lg:pr-space-md">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-primary mb-3 font-label-sm text-label-sm uppercase font-semibold">
            {" Academic Innovation "}
          </div>
          <h2 className="font-headline-xl text-headline-xl text-primary tracking-tight mb-space-md">
            {" Built for the Next Generation of Researchers "}
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-space-md">
            {
              " Developed as a Final Year Project at the university level, Research Companion addresses the systemic challenges undergraduate and early graduate students encounter when navigating scattered academic literature. "
            }
          </p>
          <p className="font-body-md text-body-md text-on-surface-variant mb-space-lg">
            {
              " By consolidating publicly accessible scholarly metrics into intuitive thematic hierarchies, the platform reduces cognitive friction and equips students with immediate academic momentum. "
            }
          </p>
          <div className="space-y-space-md w-full">
            <div className="flex items-start gap-space-md p-space-md bg-surface-container-low rounded-xl">
              <div className="w-8 h-8 rounded-lg bg-surface-container-highest text-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon
                  name="check"
                  className="material-symbols-outlined text-[20px]"
                />
              </div>
              <div>
                <h4 className="font-title-md text-title-md text-primary font-semibold">
                  {"Research-area-specific discovery"}
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  {
                    "Focus discovery strictly around your selected domain rather than generalized query noise."
                  }
                </p>
              </div>
            </div>
            <div className="flex items-start gap-space-md p-space-md bg-surface-container-low rounded-xl">
              <div className="w-8 h-8 rounded-lg bg-surface-container-highest text-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon
                  name="check"
                  className="material-symbols-outlined text-[20px]"
                />
              </div>
              <div>
                <h4 className="font-title-md text-title-md text-primary font-semibold">
                  {"Organized Google Scholar data"}
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  {
                    "Public bibliographic profiles restructured into transparent, navigable institutional taxonomies."
                  }
                </p>
              </div>
            </div>
            <div className="flex items-start gap-space-md p-space-md bg-surface-container-low rounded-xl">
              <div className="w-8 h-8 rounded-lg bg-surface-container-highest text-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon
                  name="check"
                  className="material-symbols-outlined text-[20px]"
                />
              </div>
              <div>
                <h4 className="font-title-md text-title-md text-primary font-semibold">
                  {"Accessible explainable analytics"}
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  {
                    "Clear visual metric representations without opaque algorithmic gatekeeping."
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-6 relative mt-space-xl lg:mt-0">
          <div className="w-full bg-surface-container-lowest p-space-lg rounded-2xl shadow-md">
            <div className="flex items-center justify-between mb-space-md pb-space-sm border-b-0">
              <span className="font-label-md text-label-md font-semibold text-primary">
                {"Interconnected Scholar & Topic Network"}
              </span>
              <span className="font-label-sm text-label-sm text-outline">
                {"Interactive Schema"}
              </span>
            </div>
            <div className="w-full h-80 rounded-xl bg-surface-container-low flex items-center justify-center p-4 relative overflow-hidden">
              <svg
                fill="none"
                viewBox="0 0 500 320"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full text-secondary"
              >
                <path
                  d="M250 160 L130 90"
                  stroke="#CBD5E1"
                  strokeDasharray="4 4"
                  strokeWidth="2"
                ></path>
                <path
                  d="M250 160 L370 90"
                  stroke="#CBD5E1"
                  strokeWidth="2"
                ></path>
                <path
                  d="M250 160 L140 240"
                  stroke="#CBD5E1"
                  strokeWidth="2"
                ></path>
                <path
                  d="M250 160 L360 230"
                  stroke="#CBD5E1"
                  strokeDasharray="4 4"
                  strokeWidth="2"
                ></path>
                <path
                  d="M130 90 L60 160"
                  stroke="#E2E8F0"
                  strokeWidth="1.5"
                ></path>
                <path
                  d="M370 90 L440 150"
                  stroke="#E2E8F0"
                  strokeWidth="1.5"
                ></path>
                <path
                  d="M140 240 L250 280"
                  stroke="#E2E8F0"
                  strokeWidth="1.5"
                ></path>
                <path
                  d="M360 230 L250 280"
                  stroke="#E2E8F0"
                  strokeWidth="1.5"
                ></path>
                <circle cx="60" cy="160" fill="#EAEDFF" r="24"></circle>
                <text
                  fill="#131B2E"
                  fontSize="9"
                  fontWeight="600"
                  textAnchor="middle"
                  x="60"
                  y="163"
                >
                  {"University"}
                </text>
                <circle cx="130" cy="90" fill="#DBE1FF" r="32"></circle>
                <text
                  fill="#00174B"
                  fontSize="10"
                  fontWeight="600"
                  textAnchor="middle"
                  x="130"
                  y="88"
                >
                  {"Robotics"}
                </text>
                <text
                  fill="#45464D"
                  fontSize="8"
                  textAnchor="middle"
                  x="130"
                  y="100"
                >
                  {"& AI Field"}
                </text>
                <circle cx="370" cy="90" fill="#DBE1FF" r="30"></circle>
                <text
                  fill="#00174B"
                  fontSize="10"
                  fontWeight="600"
                  textAnchor="middle"
                  x="370"
                  y="88"
                >
                  {"Publications"}
                </text>
                <text
                  fill="#45464D"
                  fontSize="8"
                  textAnchor="middle"
                  x="370"
                  y="100"
                >
                  {"Indexed"}
                </text>
                <circle cx="140" cy="240" fill="#EAEDFF" r="28"></circle>
                <text
                  fill="#131B2E"
                  fontSize="10"
                  fontWeight="600"
                  textAnchor="middle"
                  x="140"
                  y="238"
                >
                  {"Citations"}
                </text>
                <text
                  fill="#45464D"
                  fontSize="8"
                  textAnchor="middle"
                  x="140"
                  y="249"
                >
                  {"Analytics"}
                </text>
                <circle
                  cx="360"
                  cy="230"
                  fill="#89F5E7"
                  fillOpacity="0.3"
                  r="28"
                ></circle>
                <text
                  fill="#002723"
                  fontSize="10"
                  fontWeight="600"
                  textAnchor="middle"
                  x="360"
                  y="228"
                >
                  {"Rec Engine"}
                </text>
                <text
                  fill="#005049"
                  fontSize="8"
                  textAnchor="middle"
                  x="360"
                  y="239"
                >
                  {"Matched"}
                </text>
                <circle cx="440" cy="150" fill="#F2F3FF" r="20"></circle>
                <text
                  fill="#131B2E"
                  fontSize="8"
                  fontWeight="600"
                  textAnchor="middle"
                  x="440"
                  y="153"
                >
                  {"Ranking"}
                </text>
                <circle cx="250" cy="280" fill="#F2F3FF" r="22"></circle>
                <text
                  fill="#131B2E"
                  fontSize="8"
                  fontWeight="600"
                  textAnchor="middle"
                  x="250"
                  y="283"
                >
                  {"4 Scholars"}
                </text>
                <circle cx="250" cy="160" fill="#14213D" r="42"></circle>
                <circle cx="250" cy="160" fill="#0051D5" r="37"></circle>
                <text
                  fill="#FFFFFF"
                  fontSize="11"
                  fontWeight="700"
                  textAnchor="middle"
                  x="250"
                  y="157"
                >
                  {"RESEARCH"}
                </text>
                <text
                  fill="#DBE1FF"
                  fontSize="9"
                  fontWeight="500"
                  textAnchor="middle"
                  x="250"
                  y="169"
                >
                  {"COMPANION"}
                </text>
              </svg>
            </div>
            <div className="mt-space-md flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm">
              <span>
                {
                  "Dynamic knowledge ontology linking scholars to verified university repositories."
                }
              </span>
              <span className="inline-flex items-center gap-1 text-secondary font-semibold">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                {" Live Architecture "}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
