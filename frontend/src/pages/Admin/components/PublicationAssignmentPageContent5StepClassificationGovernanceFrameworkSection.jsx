import Icon from "../../../components/common/Icon";

export default function Content5StepClassificationGovernanceFrameworkSection() {
  return (
    <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm flex flex-col gap-space-md">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-surface-container text-secondary flex items-center justify-center">
          <Icon
            name="policy"
            className="material-symbols-outlined text-[22px]"
          />
        </div>
        <div>
          <h2 className="font-title-md text-title-md text-primary font-bold">
            {"5-Step Classification Governance Framework"}
          </h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {
              "Standard Operating Procedure for bibliographic ontology normalization"
            }
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-space-sm pt-2">
        <div className="p-space-md rounded-lg bg-surface-container-low flex flex-col gap-1.5 relative">
          <div className="flex items-center justify-between">
            <span className="w-6 h-6 rounded-full bg-surface-container-highest text-primary font-label-sm text-[11px] font-bold flex items-center justify-center">
              {"01"}
            </span>
            <Icon
              name="file_open"
              className="material-symbols-outlined text-[18px] text-on-surface-variant"
            />
          </div>
          <span className="font-label-md text-label-md font-semibold text-primary mt-1">
            {"Metadata Parsing"}
          </span>
          <p className="font-body-sm text-[12px] text-on-surface-variant leading-normal">
            {
              " Title, venue descriptor, abstract keywords, and DOI payload are sanitized into UTF-8 standard text. "
            }
          </p>
        </div>
        <div className="p-space-md rounded-lg bg-surface-container-low flex flex-col gap-1.5 relative">
          <div className="flex items-center justify-between">
            <span className="w-6 h-6 rounded-full bg-surface-container-highest text-primary font-label-sm text-[11px] font-bold flex items-center justify-center">
              {"02"}
            </span>
            <Icon
              name="person_search"
              className="material-symbols-outlined text-[18px] text-on-surface-variant"
            />
          </div>
          <span className="font-label-md text-label-md font-semibold text-primary mt-1">
            {"Scholar Context"}
          </span>
          <p className="font-body-sm text-[12px] text-on-surface-variant leading-normal">
            {
              " Affiliated scholars' declared domain clusters are loaded as contextual cues, avoiding out-of-field assignment. "
            }
          </p>
        </div>
        <div className="p-space-md rounded-lg bg-surface-container-low flex flex-col gap-1.5 relative">
          <div className="flex items-center justify-between">
            <span className="w-6 h-6 rounded-full bg-secondary text-on-secondary font-label-sm text-[11px] font-bold flex items-center justify-center">
              {"03"}
            </span>
            <Icon
              name="approval_delegation"
              className="material-symbols-outlined text-[18px] text-secondary"
            />
          </div>
          <span className="font-label-md text-label-md font-semibold text-primary mt-1">
            {"Single Discipline"}
          </span>
          <p className="font-body-sm text-[12px] text-on-surface-variant leading-normal">
            {
              " Supervised reviewer assigns exactly 1 discrete discipline code corresponding to primary thesis impact. "
            }
          </p>
        </div>
        <div className="p-space-md rounded-lg bg-surface-container-low flex flex-col gap-1.5 relative">
          <div className="flex items-center justify-between">
            <span className="w-6 h-6 rounded-full bg-surface-container-highest text-primary font-label-sm text-[11px] font-bold flex items-center justify-center">
              {"04"}
            </span>
            <Icon
              name="checklist"
              className="material-symbols-outlined text-[18px] text-on-surface-variant"
            />
          </div>
          <span className="font-label-md text-label-md font-semibold text-primary mt-1">
            {"Ambiguity Audit"}
          </span>
          <p className="font-body-sm text-[12px] text-on-surface-variant leading-normal">
            {
              " Borderline papers (e.g. AI applied to Medical Imaging) cross-checked against national taxonomy benchmarks. "
            }
          </p>
        </div>
        <div className="p-space-md rounded-lg bg-surface-container-low flex flex-col gap-1.5 relative">
          <div className="flex items-center justify-between">
            <span className="w-6 h-6 rounded-full bg-surface-container-highest text-primary font-label-sm text-[11px] font-bold flex items-center justify-center">
              {"05"}
            </span>
            <Icon
              name="autorenew"
              className="material-symbols-outlined text-[18px] text-on-surface-variant"
            />
          </div>
          <span className="font-label-md text-label-md font-semibold text-primary mt-1">
            {"Cache Release"}
          </span>
          <p className="font-body-sm text-[12px] text-on-surface-variant leading-normal">
            {
              " Recomputes analytics metrics, invalidates downstream Redis pipeline caches, and unblocks public recommendations. "
            }
          </p>
        </div>
      </div>
    </div>
  );
}
