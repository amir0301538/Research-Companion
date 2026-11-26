import Icon from "../../../components/common/Icon";

export default function YourNextResearchDiscoveryStartsHereSection() {
  return (
    <div className="relative z-10 my-space-xl flex flex-col items-center">
      <div className="w-full max-w-[420px] aspect-[4/3] relative rounded-xl bg-primary/40 p-space-lg backdrop-blur-sm flex flex-col justify-between">
        <svg
          fill="none"
          viewBox="0 0 420 315"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
        >
          <path
            d="M 60 80 L 170 60 L 260 120 L 350 70"
            stroke="currentColor"
            strokeDasharray="3 3"
            strokeWidth="1.5"
            className="text-tertiary-fixed-dim/40"
          ></path>
          <path
            d="M 170 60 L 210 200 L 90 230"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-secondary-fixed/30"
          ></path>
          <path
            d="M 260 120 L 330 220 L 210 200"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-secondary-fixed/40"
          ></path>
          <circle
            cx="60"
            cy="80"
            r="14"
            stroke="currentColor"
            strokeWidth="2"
            className="fill-primary-container text-tertiary-fixed-dim"
          ></circle>
          <circle
            cx="170"
            cy="60"
            r="18"
            className="fill-secondary-container"
          ></circle>
          <circle
            cx="260"
            cy="120"
            fillOpacity="0.2"
            r="22"
            stroke="currentColor"
            strokeWidth="2"
            className="fill-surface-container-highest"
          ></circle>
          <circle
            cx="350"
            cy="70"
            r="12"
            className="fill-tertiary-fixed"
          ></circle>
          <circle
            cx="210"
            cy="200"
            r="26"
            stroke="currentColor"
            strokeWidth="2"
            className="text-secondary-fixed-dim"
          ></circle>
          <circle cx="90" cy="230" r="10" className="fill-secondary"></circle>
          <circle
            cx="330"
            cy="220"
            r="16"
            stroke="currentColor"
            strokeWidth="2"
            className="text-tertiary-fixed"
          ></circle>
        </svg>
        <div className="relative z-10 flex justify-between items-start">
          <span className="inline-flex items-center gap-space-xs bg-surface-container-lowest/10 backdrop-blur-md px- space-sm py-space-xs rounded-full font-label-sm text-label-sm text-tertiary-fixed">
            <Icon
              name="auto_graph"
              className="material-symbols-outlined text-[14px]"
            />
            {" Citation Velocity 98.4% "}
          </span>
          <span className="inline-flex items-center gap-space-xs bg-surface-container-lowest/10 backdrop-blur-md px-space-sm py-space-xs rounded-full font-label-sm text-label-sm text-secondary-fixed">
            <Icon
              name="hub"
              className="material-symbols-outlined text-[14px]"
            />
            {" 14.2M Nodes "}
          </span>
        </div>
        <div className="relative z-10 bg-surface-container-lowest/95 rounded-lg p-space-md text-on-surface shadow-md -mb-4">
          <div className="flex items-center justify-between mb-space-xs">
            <div className="flex items-center gap-space-xs">
              <Icon
                name="menu_book"
                className="material-symbols-outlined text-secondary text-[18px]"
              />
              <span className="font-label-sm text-label-sm uppercase tracking-wide text-on-surface-variant">
                {"Frontier Synthesis"}
              </span>
            </div>
            <span className="bg-surface-container-low text-secondary font-label-sm text-label-sm px-2 py-0.5 rounded-full font-medium">
              {"Peer-Reviewed"}
            </span>
          </div>
          <p className="font-title-md text-title-md line-clamp-1 text-on-surface">
            {
              "Neural Epistemic Mapping: Graph Representations in Systematic Literature"
            }
          </p>
          <div className="mt-space-xs flex items-center gap-space-md text-on-surface-variant font-body-sm text-body-sm">
            <span>{"Dr. E. Vance, et al."}</span>
            <span>{"•"}</span>
            <span>{"Nature Machine Intelligence 2024"}</span>
          </div>
        </div>
      </div>
      <div className="mt-space-xl text-left w-full max-w-[420px]">
        <h1 className="font-headline-lg text-headline-lg font-bold text-surface-container-lowest tracking-tight">
          {" Your Next Research Discovery Starts Here. "}
        </h1>
        <p className="mt-space-sm font-body-md text-body-md text-primary-fixed leading-relaxed">
          {
            " Explore academic knowledge, discover influential researchers, and find relevant research opportunities across global repositories. "
          }
        </p>
      </div>
    </div>
  );
}
