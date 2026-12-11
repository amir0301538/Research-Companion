import { useState } from "react";
import { useDispatch } from "react-redux";
import { usePage } from "../../../hooks/PageContext";
import { useCatalog } from "../../../hooks/useCatalog";
import { assignPublication } from "../../../redux/slices/recordsSlice";
import { useFeedback } from "../../../components/common/FeedbackContext";
import Button from "../../../components/ui/Button";

export default function AssignmentWorkbench() {
  const page = usePage();
  const publications = useCatalog("publications");
  const areas = useCatalog("researchAreas");
  const publication =
    publications.find((record) => record.id === page.values.publicationId) ||
    publications[0];
  const dispatch = useDispatch();
  const [areaId, setAreaId] = useState("");
  const { notify } = useFeedback();
  if (!publication) return null;
  return (
    <section className="xl:col-span-4 rounded-xl bg-surface-container-lowest p-space-lg shadow-sm xl:sticky top-[92px] self-start">
      <h2 className="font-title-md text-title-md text-primary font-bold mb-4">
        Assignment Workbench
      </h2>
      <div className="bg-surface-container-low p-4 rounded-lg mb-4">
        <span className="text-label-sm uppercase text-outline">
          Target paper metadata
        </span>
        <h3 className="font-semibold text-primary my-2">{publication.title}</h3>
        <p className="text-body-sm text-on-surface-variant">
          {publication.year || "Year unavailable"} ·{" "}
          {publication.researcherName}
        </p>
      </div>
      <p className="text-body-sm mb-4">
        Current area:{" "}
        {areas.find((area) => area.id === publication.areaId)?.name ||
          "Not assigned"}
        . This is a manual local demonstration, not an automated classification.
      </p>
      <label className="rc-field">
        Verified academic discipline
        <select
          value={areaId}
          onChange={(event) => setAreaId(event.target.value)}
        >
          <option value="">Keep unassigned</option>
          {areas.map((area) => (
            <option value={area.id} key={area.id}>
              {area.name}
            </option>
          ))}
        </select>
      </label>
      <Button
        onClick={() => {
          dispatch(assignPublication({ id: publication.id, areaId }));
          notify(
            "Publication assignment saved locally and reflected in discovery.",
            "success",
          );
        }}
      >
        Save research area assignment
      </Button>
    </section>
  );
}
