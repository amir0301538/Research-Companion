import Icon from "../../../components/common/Icon";
import InterestPicker from "../../../components/forms/InterestPicker";

export default function YourSavedResearchInterestsSection() {
  return (
    <div className="p-space-lg bg-surface-container-lowest rounded-xl shadow-sm mb-space-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm mb-space-md pb-space-sm">
        <div>
          <h2 className="font-headline-sm text-headline-sm text-primary">
            {"Your Saved Research Interests"}
          </h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {
              "These academic research areas are currently saved to your account and help personalize your research discovery."
            }
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-label-sm text-label-sm text-outline">
            {"Persistence:"}
          </span>
          <span className="inline-flex items-center gap-1 font-label-sm text-label-sm px-2.5 py-1 rounded bg-surface-container-low text-on-surface font-medium">
            <Icon
              name="cloud_done"
              className="material-symbols-outlined text-[14px] text-on-tertiary-container"
            />
            {" Account preferences "}
          </span>
        </div>
      </div>
      <InterestPicker savedOnly={true} />
    </div>
  );
}
