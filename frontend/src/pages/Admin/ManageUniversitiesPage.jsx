import Section1Section from "./components/ManageUniversitiesPageSection1Section";
import Section2Section from "./components/ManageUniversitiesPageSection2Section";
import Section3Section from "./components/ManageUniversitiesPageSection3Section";
import InstitutionSchemaValidationSection from "./components/ManageUniversitiesPageInstitutionSchemaValidationSection";
import Section5Section from "./components/ManageUniversitiesPageSection5Section";
import Icon from "../../components/common/Icon";
import SourceDialog from "../../components/ui/SourceDialog";
import { usePage } from "../../hooks/PageContext";

export default function ManageUniversitiesPage() {
  const page = usePage();
  return (
    <main className="relative pt-16 bg-surface min-h-screen px-space-lg pb-space-xl">
      <div className="flex flex-col w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-lg mb-space-xl">
          <div className="space-y-space-xs max-w-3xl">
            <div className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
              <span className="hover:text-primary transition-colors cursor-pointer">
                {"Admin Dashboard"}
              </span>
              <Icon
                name="chevron_right"
                className="material-symbols-outlined text-[14px]"
              />
              <span className="text-secondary font-title-md text-title-md">
                {"Manage Universities"}
              </span>
              <span className="ml-2 px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-label-sm font-label-sm uppercase tracking-wider">
                {"HEI Registry"}
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
              {"Manage Universities"}
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              {
                " Maintain higher education institution records, university affiliations, and associated academic research information across the ingested literature graph. "
              }
            </p>
          </div>
          <div className="flex items-center gap-space-sm shrink-0">
            <button
              className="inline-flex items-center gap-space-xs px-space-md py-2.5 rounded-xl bg-surface-container-lowest text-primary hover:bg-surface-container font-label-md text-label-md shadow-sm transition-all"
              type="button"
              onClick={() => page.openDialog("editDrawer")}
            >
              <Icon
                name="open_in_new"
                className="material-symbols-outlined text-[18px] text-secondary"
              />
              <span>{"View University Directory"}</span>
            </button>
            <button
              className="inline-flex items-center gap-space-xs px-space-md py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-md text-label-md shadow-md transition-all"
              type="button"
              onClick={() => page.openDialog("editDrawer")}
            >
              <Icon
                name="add_business"
                className="material-symbols-outlined text-[18px]"
              />
              <span>{"+ Add University"}</span>
            </button>
          </div>
        </div>
        <Section1Section />
        <div className="flex items-center gap-space-sm px-space-md py-space-sm rounded-xl bg-surface-container-low mb-space-lg">
          <Icon
            name="info"
            className="material-symbols-outlined text-secondary text-[20px] shrink-0"
          />
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            <strong className="font-title-md text-on-surface">
              {"Dataset Boundary Note:"}
            </strong>
            {
              " These metrics represent current Research Companion dataset coverage rather than complete university-wide research output. Metrics reflect indexed research faculty. "
            }
          </p>
        </div>
        <Section2Section />
        <Section3Section />
        <InstitutionSchemaValidationSection />
        <Section5Section />
        <SourceDialog
          id="safeguardModal"
          title="Deletion Blocked: Active Constraints"
        >
          <div
            id="safeguardModal"
            className="flex items-center justify-center p-space-md bg-primary/40 backdrop-blur-sm"
          >
            <div className="w-full max-w-md bg-surface-container-lowest rounded-2xl shadow-2xl p-space-lg animate-in fade-in zoom-in-95 duration-200">
              <div className="w-12 h-12 rounded-xl bg-error-container text-error flex items-center justify-center mb-space-md">
                <Icon
                  name="block"
                  className="material-symbols-outlined text-[26px]"
                />
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-1">
                {"Deletion Blocked: Active Constraints"}
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed mb-space-md">
                {" The institution record "}
                <strong id="modalUniName" className="text-primary font-bold">
                  {"Hamdard University"}
                </strong>
                {" ("}
                <span id="modalUniId" className="font-mono">
                  {"HEI-0924"}
                </span>
                {
                  ") cannot be deleted. Foreign-key relationships exist in child entities: "
                }
              </p>
              <div className="p-3 bg-surface-container rounded-xl font-mono text-body-sm space-y-1.5 mb-space-lg">
                <div className="flex justify-between text-on-surface">
                  <span>{"• Associated Scholars:"}</span>
                  <span
                    id="modalScholarsCount"
                    className="font-bold text-error"
                  >
                    {"1 Scholar"}
                  </span>
                </div>
                <div className="flex justify-between text-on-surface">
                  <span>{"• Ingested Publications:"}</span>
                  <span id="modalPubsCount" className="font-bold text-error">
                    {"145 Records"}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-space-sm">
                <button
                  className="w-full h-11 rounded-xl bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-all"
                  type="button"
                  onClick={() => page.closeDialog()}
                >
                  {" Acknowledge & Return "}
                </button>
              </div>
            </div>
          </div>
        </SourceDialog>
      </div>
    </main>
  );
}
