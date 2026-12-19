import { useCatalog } from "../../../hooks/useCatalog";
import { usePage } from "../../../hooks/PageContext";
import Button from "../../../components/ui/Button";
import EmptyState from "../../../components/common/EmptyState";

export default function QualityReviewTable() {
  const publications = useCatalog("publications");
  const page = usePage();
  const issues = (publication) =>
    [
      ["Year", publication.year],
      ["Venue", publication.venue],
      ["Citations", publication.citations],
    ]
      .filter(([, value]) => value == null || value === "")
      .map(([label]) => label);
  const records = page
    .select(publications)
    .records.filter(
      (record) =>
        issues(record).length &&
        (page.values.quality !== "year" || record.year == null) &&
        page.values.quality !== "none",
    );
  return (
    <div className="table-scroll">
      <p className="text-body-sm text-on-surface-variant p-4">
        Editable local sample records. The summary panels above are illustrative
        source-design totals; no server audit has run.
      </p>
      <table className="w-full text-left text-body-sm">
        <thead className="bg-surface-container-low">
          <tr>
            <th className="p-4">Publication</th>
            <th className="p-4">Record ID</th>
            <th className="p-4">Missing metadata</th>
            <th className="p-4">Action</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr className="border-t border-outline-variant/30" key={record.id}>
              <td className="p-4 max-w-sm">{record.title}</td>
              <td className="p-4 font-mono">{record.id}</td>
              <td className="p-4">{issues(record).join(", ")}</td>
              <td className="p-4">
                <Button
                  variant="secondary"
                  onClick={() =>
                    page.act("edit", { type: "publications", id: record.id })
                  }
                >
                  Review and correct
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!records.length && (
        <EmptyState
          title="No matching sample issues"
          message="This preview has no matching local findings. It does not certify the quality of a production dataset."
        />
      )}
    </div>
  );
}
