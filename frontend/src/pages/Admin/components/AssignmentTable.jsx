import { useCatalog } from "../../../hooks/useCatalog";
import { usePage } from "../../../hooks/PageContext";
import Button from "../../../components/ui/Button";
import EmptyState from "../../../components/common/EmptyState";

export default function AssignmentTable() {
  const publications = useCatalog("publications");
  const areas = useCatalog("researchAreas");
  const page = usePage();
  const records = page.select(publications).records;
  return (
    <div className="table-scroll">
      <table className="w-full text-left text-body-sm">
        <thead className="bg-surface-container-low text-label-sm uppercase">
          <tr>
            <th className="p-3">Publication title</th>
            <th className="p-3">Linked scholar</th>
            <th className="p-3">Assigned area</th>
            <th className="p-3">Action</th>
          </tr>
        </thead>
        <tbody>
          {records.map((publication) => (
            <tr
              key={publication.id}
              className="border-t border-outline-variant/30"
            >
              <td className="p-3 max-w-xs">{publication.title}</td>
              <td className="p-3">{publication.researcherName}</td>
              <td className="p-3">
                {areas.find((area) => area.id === publication.areaId)?.name ||
                  "Not assigned"}
              </td>
              <td className="p-3">
                <Button
                  variant="secondary"
                  onClick={() => page.setField("publicationId", publication.id)}
                >
                  Review assignment
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!records.length && <EmptyState onReset={page.reset} />}
    </div>
  );
}
