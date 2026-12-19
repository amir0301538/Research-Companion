import { useState } from "react";
import { useDispatch } from "react-redux";
import { useCatalog } from "../../hooks/useCatalog";
import { saveRecord } from "../../redux/slices/recordsSlice";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import { useFeedback } from "../common/FeedbackContext";

export default function RecordEditor({ type, id, onClose }) {
  const records = useCatalog(type);
  const universities = useCatalog("universities");
  const researchers = useCatalog("researchers");
  const original = records.find((record) => record.id === id);
  const [values, setValues] = useState(
    original || {
      name: "",
      title: "",
      universityId: universities[0]?.id || "",
      researcherId: researchers[0]?.id || "",
      year: "",
      citations: "",
      publications: 0,
      hIndex: 0,
      areaIds: [],
      areaNames: [],
    },
  );
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const { notify } = useFeedback();
  const field = (key, value) =>
    setValues((previous) => ({ ...previous, [key]: value }));
  function save(event) {
    event.preventDefault();
    const name = String(
      type === "publications" ? values.title : values.name,
    ).trim();
    if (name.length < 3) {
      setError("Enter a name or title with at least three characters.");
      return;
    }
    if (
      records.some(
        (record) =>
          record.id !== id &&
          String(record.title || record.name).toLowerCase() ===
            name.toLowerCase(),
      )
    ) {
      setError("A record with this name already exists.");
      return;
    }
    const university = universities.find(
      (record) => record.id === values.universityId,
    );
    const researcher = researchers.find(
      (record) => record.id === values.researcherId,
    );
    const record = {
      ...values,
      id: id || `demo-${crypto.randomUUID()}`,
      name,
      ...(type === "publications"
        ? {
            title: name,
            areaId: original?.areaId || null,
            researcherId: researcher?.id,
            researcherName: researcher?.name,
            universityId: researcher?.universityId,
          }
        : {}),
      ...(university ? { universityName: university.name } : {}),
      publications: Number(values.publications || 0),
      citations:
        values.citations == null || values.citations === ""
          ? null
          : Number(values.citations),
      hIndex: Number(values.hIndex || 0),
      year:
        values.year == null || values.year === "" ? null : Number(values.year),
      venue: values.venue?.trim() || null,
      initials: name
        .split(" ")
        .slice(-2)
        .map((word) => word[0])
        .join(""),
      status: "Demo",
      sourceUrl: null,
    };
    dispatch(saveRecord({ type, record, isNew: !original }));
    notify("Demo record saved in this browser.", "success");
    onClose();
  }
  return (
    <Modal
      title={`${original ? "Edit" : "Add"} ${type === "researchAreas" ? "research area" : type.slice(0, -1)}`}
      onClose={onClose}
    >
      <form onSubmit={save} className="space-y-4">
        <p className="text-body-sm text-on-surface-variant">
          Local demonstration only. No database record will be changed.
        </p>
        <label className="rc-field">
          {type === "publications" ? "Publication title" : "Name"}
          <input
            autoFocus
            required
            minLength={3}
            value={type === "publications" ? values.title : values.name}
            onChange={(event) =>
              field(
                type === "publications" ? "title" : "name",
                event.target.value,
              )
            }
          />
        </label>
        {type === "publications" && (
          <label className="rc-field">
            Publication venue
            <input
              value={values.venue || ""}
              onChange={(event) => field("venue", event.target.value)}
              placeholder="Leave blank if unknown"
            />
          </label>
        )}
        {type === "publications" && (
          <label className="rc-field">
            Linked scholar
            <select
              required
              value={values.researcherId}
              onChange={(event) => field("researcherId", event.target.value)}
            >
              {researchers.map((researcher) => (
                <option value={researcher.id} key={researcher.id}>
                  {researcher.name}
                </option>
              ))}
            </select>
          </label>
        )}
        {type === "researchers" && (
          <label className="rc-field">
            University
            <select
              value={values.universityId}
              onChange={(event) => field("universityId", event.target.value)}
            >
              {universities.map((university) => (
                <option value={university.id} key={university.id}>
                  {university.name}
                </option>
              ))}
            </select>
          </label>
        )}
        {type === "researchAreas" && (
          <label className="rc-field">
            Description
            <textarea
              value={values.description || ""}
              onChange={(event) => field("description", event.target.value)}
            />
          </label>
        )}
        {type === "publications" && (
          <label className="rc-field">
            Publication year
            <input
              type="number"
              min="1800"
              max="2100"
              value={values.year ?? ""}
              onChange={(event) => field("year", event.target.value)}
            />
          </label>
        )}
        {["researchers", "publications"].includes(type) && (
          <label className="rc-field">
            Citations (leave blank if unknown)
            <input
              type="number"
              min="0"
              value={values.citations ?? ""}
              onChange={(event) => field("citations", event.target.value)}
            />
          </label>
        )}
        {type === "researchers" && (
          <div className="grid grid-cols-2 gap-4">
            <label className="rc-field">
              Publication count
              <input
                type="number"
                min="0"
                value={values.publications}
                onChange={(event) => field("publications", event.target.value)}
              />
            </label>
            <label className="rc-field">
              H-index
              <input
                type="number"
                min="0"
                value={values.hIndex}
                onChange={(event) => field("hIndex", event.target.value)}
              />
            </label>
          </div>
        )}
        {error && (
          <p role="alert" className="text-error">
            {error}
          </p>
        )}
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">Save demo record</Button>
        </div>
      </form>
    </Modal>
  );
}
