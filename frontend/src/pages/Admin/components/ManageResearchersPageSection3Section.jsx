import Icon from "../../../components/common/Icon";
import ManagementTable from "../../../components/tables/ManagementTable";
import { usePage } from "../../../hooks/PageContext";

export default function Section3Section() {
  const page = usePage();
  return (
    <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden flex flex-col">
      <div className="overflow-x-auto">
        <ManagementTable type="researchers" />
      </div>
      <div className="p-space-md bg-surface-container-low/40 flex flex-col sm:flex-row items-center justify-between gap-space-md text-on-surface-variant font-body-sm text-body-sm">
        <div className="flex items-center gap-space-sm">
          <span>
            {"Showing "}
            <strong>{"1–4"}</strong>
            {" of "}
            <strong>{"4"}</strong>
            {" scholar records"}
          </span>
          <span className="h-3 w-px bg-outline-variant"></span>
          <div className="flex items-center gap-1">
            <span>{"Per page:"}</span>
            <select
              className="bg-transparent font-medium text-on-surface cursor-pointer outline-none"
              value={page.values["pageSize"] ?? "10"}
              onChange={(event) =>
                page.setField("pageSize", event.target.value)
              }
              aria-label="Pagesize"
              name="pageSize"
            >
              <option value="10">{"10"}</option>
              <option value="25">{"25"}</option>
              <option value="50">{"50"}</option>
            </select>
          </div>
        </div>
        <div className="flex items-center gap-space-xs">
          <button
            disabled
            className="w-8 h-8 rounded-lg flex items-center justify-center opacity-40 cursor-not-allowed"
            type="button"
            onClick={() => page.paginate("chevron_left")}
            aria-label="chevron left"
          >
            <Icon
              name="chevron_left"
              className="material-symbols-outlined text-[18px]"
            />
          </button>
          <button
            className="w-8 h-8 rounded-lg bg-primary text-on-primary font-label-md text-label-md flex items-center justify-center"
            type="button"
            onClick={() => page.paginate("1")}
            aria-label="1"
          >
            {"1"}
          </button>
          <button
            disabled
            className="w-8 h-8 rounded-lg flex items-center justify-center opacity-40 cursor-not-allowed"
            type="button"
            onClick={() => page.paginate("chevron_right")}
            aria-label="chevron right"
          >
            <Icon
              name="chevron_right"
              className="material-symbols-outlined text-[18px]"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
