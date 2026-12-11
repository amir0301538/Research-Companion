import { Link } from "react-router-dom";
import { usePage } from "../../hooks/PageContext";
import { useCatalog } from "../../hooks/useCatalog";
import Icon from "../common/Icon";
import { formatNumber } from "../../utils/format";
import Pagination from "../ui/Pagination";
import EmptyState from "../common/EmptyState";

export default function ManagementTable({ type }) {
  const records = useCatalog(type);
  const page = usePage();
  const result = page.select(records);
  return (
    <div>
      <div
        className="table-scroll"
        tabIndex={0}
        role="region"
        aria-label={`${type} management table`}
      >
        <table className="w-full text-left text-body-sm">
          <thead className="bg-surface-container-low text-outline uppercase text-label-sm">
            <tr>
              <th className="p-4">
                {type === "publications" ? "Publication title" : "Name"}
              </th>
              <th className="p-4">Record ID</th>
              <th className="p-4">
                {type === "researchers"
                  ? "University"
                  : type === "publications"
                    ? "Linked scholar"
                    : "Dataset summary"}
              </th>
              <th className="p-4">
                {type === "publications" ? "Year" : "Publications"}
              </th>
              <th className="p-4">
                {type === "researchAreas" ? "Status" : "Citations"}
              </th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/30">
            {result.records.map((record) => (
              <tr key={record.id} className="hover:bg-surface-container-low/60">
                <td className="p-4 max-w-sm">
                  <span className="font-semibold text-primary">
                    {record.title || record.name}
                  </span>
                </td>
                <td className="p-4 font-mono whitespace-nowrap">{record.id}</td>
                <td className="p-4">
                  {record.universityName ||
                    record.researcherName ||
                    `${record.scholars || 0} associated scholars`}
                </td>
                <td className="p-4">
                  {type === "publications"
                    ? record.year || "Not available"
                    : formatNumber(record.publications)}
                </td>
                <td className="p-4">
                  {type === "researchAreas"
                    ? "Demo taxonomy"
                    : formatNumber(record.citations)}
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      className="p-2 text-secondary hover:bg-surface-container rounded-lg"
                      aria-label={`Edit ${record.title || record.name}`}
                      onClick={() => page.act("edit", { type, id: record.id })}
                    >
                      <Icon name="edit" className="text-xl" />
                    </button>
                    <Link
                      className="p-2 text-outline hover:bg-surface-container rounded-lg"
                      aria-label={`View ${record.title || record.name}`}
                      to={`${type === "researchAreas" ? "/research-areas" : `/${type}`}/${record.id}`}
                    >
                      <Icon name="visibility" className="text-xl" />
                    </Link>
                    <button
                      type="button"
                      className="p-2 text-error hover:bg-error-container/30 rounded-lg"
                      aria-label={`Delete ${record.title || record.name}`}
                      onClick={() =>
                        page.act("delete", { type, id: record.id })
                      }
                    >
                      <Icon name="delete" className="text-xl" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!result.total && <EmptyState onReset={page.reset} />}
      <Pagination
        {...result}
        onChange={(value) => page.setField("page", value)}
      />
    </div>
  );
}
