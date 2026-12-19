import Icon from "../../../components/common/Icon";
import ManagementTable from "../../../components/tables/ManagementTable";
import { usePage } from "../../../hooks/PageContext";

export default function PublicationRecordsSection() {
  const page = usePage();
  return (
    <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden mb-space-lg">
      <div className="p-space-md flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm bg-surface-container-low/40">
        <div>
          <h3 className="font-title-md text-title-md text-primary">
            {"Publication Records"}
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {
              "178 imported publication records (Showing 1–5 of 178 illustrated prototypes)"
            }
          </p>
        </div>
        <div className="flex items-center gap-space-sm">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
            {"Rows per page:"}
          </span>
          <select
            className="h-8 px-2 rounded bg-surface-container text-on-surface font-label-md text-label-md outline-none"
            value={page.values["pageSize"] ?? "10"}
            onChange={(event) => page.setField("pageSize", event.target.value)}
            aria-label="Pagesize"
            name="pageSize"
          >
            <option value="10">{"10"}</option>
            <option value="25">{"25"}</option>
            <option value="50">{"50"}</option>
          </select>
          <button
            title="Export CSV"
            className="w-8 h-8 rounded bg-surface hover:bg-surface-container flex items-center justify-center text-on-surface-variant transition-colors"
            type="button"
            onClick={() => page.act("export")}
          >
            <Icon
              name="download"
              className="material-symbols-outlined text-[18px]"
            />
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <ManagementTable type="publications" />
      </div>
      <div className="p-space-md bg-surface-container-lowest flex flex-col sm:flex-row items-center justify-between gap-space-sm">
        <div className="font-body-sm text-body-sm text-on-surface-variant">
          {" Showing "}
          <span className="font-semibold text-primary">{"1 to 5"}</span>
          {" of "}
          <span className="font-semibold text-primary">{"178"}</span>
          {" publication records "}
        </div>
        <div className="flex items-center gap-1">
          <button
            disabled
            className="px-2.5 py-1.5 rounded-lg bg-surface-container text-on-surface-variant hover:text-on-surface disabled:opacity-40 transition-colors flex items-center"
            type="button"
            onClick={() => page.act("demo", { label: "chevron_left Prev" })}
          >
            <Icon
              name="chevron_left"
              className="material-symbols-outlined text-[16px]"
            />
            <span className="font-label-sm text-label-sm">{"Prev"}</span>
          </button>
          <button
            className="w-8 h-8 rounded-lg bg-secondary text-on-secondary font-label-md text-label-md font-semibold"
            type="button"
            onClick={() => page.paginate("1")}
            aria-label="1"
          >
            {"1"}
          </button>
          <button
            className="w-8 h-8 rounded-lg bg-surface hover:bg-surface-container text-on-surface font-label-md text-label-md transition-colors"
            type="button"
            onClick={() => page.paginate("2")}
            aria-label="2"
          >
            {"2"}
          </button>
          <button
            className="w-8 h-8 rounded-lg bg-surface hover:bg-surface-container text-on-surface font-label-md text-label-md transition-colors"
            type="button"
            onClick={() => page.paginate("3")}
            aria-label="3"
          >
            {"3"}
          </button>
          <span className="px-1 text-on-surface-variant">{"..."}</span>
          <button
            className="w-8 h-8 rounded-lg bg-surface hover:bg-surface-container text-on-surface font-label-md text-label-md transition-colors"
            type="button"
            onClick={() => page.paginate("18")}
            aria-label="18"
          >
            {"18"}
          </button>
          <button
            className="px-2.5 py-1.5 rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors flex items-center"
            type="button"
            onClick={() => page.paginate("next chevron_right")}
          >
            <span className="font-label-sm text-label-sm">{"Next"}</span>
            <Icon
              name="chevron_right"
              className="material-symbols-outlined text-[16px]"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
