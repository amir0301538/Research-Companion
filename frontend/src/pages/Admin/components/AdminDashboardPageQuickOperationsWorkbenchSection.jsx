import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";

export default function QuickOperationsWorkbenchSection() {
  const page = usePage();
  return (
    <div>
      <div className="flex items-center justify-between mb-space-md">
        <div>
          <h3 className="font-headline-sm text-headline-sm text-primary">
            {"Quick Operations Workbench"}
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {
              "Rapid access shortcuts for database updates, crawler invocations, and quality triage"
            }
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-space-md">
        <button
          type="button"
          className="p-space-md bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-all flex items-start gap-space-md group"
          onClick={() => page.act("create", { type: "researchers" })}
        >
          <div className="w-10 h-10 rounded-lg bg-surface-container text-secondary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-on-primary transition-colors">
            <Icon
              name="person_add"
              className="material-symbols-outlined text-[22px]"
            />
          </div>
          <div>
            <h4 className="font-title-md text-title-md text-primary group-hover:text-secondary transition-colors">
              {"Add Scholar"}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
              {
                "Manually register a researcher profile and institutional affiliation."
              }
            </p>
          </div>
        </button>
        <Link
          to="/admin/publications"
          className="p-space-md bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-all flex items-start gap-space-md group"
        >
          <div className="w-10 h-10 rounded-lg bg-surface-container text-secondary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-on-primary transition-colors">
            <Icon
              name="library_books"
              className="material-symbols-outlined text-[22px]"
            />
          </div>
          <div>
            <h4 className="font-title-md text-title-md text-primary group-hover:text-secondary transition-colors">
              {"Manage Publications"}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
              {
                "View bibliographic list, edit citations, or supplement missing venue DOIs."
              }
            </p>
          </div>
        </Link>
        <button
          type="button"
          className="p-space-md bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-all flex items-start gap-space-md group"
          onClick={() =>
            page.act("demo", {
              label:
                "travel_explore Collect Scholar Data Trigger Google Scholar scrapers for designated scholar Google Profile IDs.",
            })
          }
        >
          <div className="w-10 h-10 rounded-lg bg-surface-container text-secondary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-on-primary transition-colors">
            <Icon
              name="travel_explore"
              className="material-symbols-outlined text-[22px]"
            />
          </div>
          <div>
            <h4 className="font-title-md text-title-md text-primary group-hover:text-secondary transition-colors">
              {"Collect Scholar Data"}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
              {
                "Trigger Google Scholar scrapers for designated scholar Google Profile IDs."
              }
            </p>
          </div>
        </button>
        <button
          type="button"
          className="p-space-md bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-all flex items-start gap-space-md group"
          onClick={() => page.act("export")}
        >
          <div className="w-10 h-10 rounded-lg bg-surface-container text-secondary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-on-primary transition-colors">
            <Icon
              name="upload_file"
              className="material-symbols-outlined text-[22px]"
            />
          </div>
          <div>
            <h4 className="font-title-md text-title-md text-primary group-hover:text-secondary transition-colors">
              {"Import CSV Dataset"}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
              {
                "Batch ingest structured author-paper CSV exports into Oracle staging tables."
              }
            </p>
          </div>
        </button>
        <button
          type="button"
          className="p-space-md bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-all flex items-start gap-space-md group"
          onClick={() =>
            page.act("explain", {
              label:
                "fact_check Review Data Quality Inspect anomalies including future year 2027 flags and missing venue data.",
            })
          }
        >
          <div className="w-10 h-10 rounded-lg bg-surface-container text-secondary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-on-primary transition-colors">
            <Icon
              name="fact_check"
              className="material-symbols-outlined text-[22px]"
            />
          </div>
          <div>
            <h4 className="font-title-md text-title-md text-primary group-hover:text-secondary transition-colors">
              {"Review Data Quality"}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
              {
                "Inspect anomalies including future year 2027 flags and missing venue data."
              }
            </p>
          </div>
        </button>
        <button
          type="button"
          className="p-space-md bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-all flex items-start gap-space-md group"
          onClick={() =>
            page.act("demo", {
              label:
                "segment Review Classification Execute semi-automated mapping of 178 unassigned research publications.",
            })
          }
        >
          <div className="w-10 h-10 rounded-lg bg-surface-container text-secondary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-on-primary transition-colors">
            <Icon
              name="segment"
              className="material-symbols-outlined text-[22px]"
            />
          </div>
          <div>
            <h4 className="font-title-md text-title-md text-primary group-hover:text-secondary transition-colors">
              {"Review Classification"}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
              {
                "Execute semi-automated mapping of 178 unassigned research publications."
              }
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}
