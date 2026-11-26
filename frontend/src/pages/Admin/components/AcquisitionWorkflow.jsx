import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../../../components/ui/Button";
import { useCatalog } from "../../../hooks/useCatalog";

export default function AcquisitionWorkflow() {
  const [url, setUrl] = useState("");
  const [validated, setValidated] = useState(false);
  const [preview, setPreview] = useState(false);
  const [error, setError] = useState("");
  const universities = useCatalog("universities");
  const [universityId, setUniversityId] = useState(universities[0]?.id || "");
  function validate() {
    try {
      const candidate = new URL(url);
      if (
        candidate.protocol !== "https:" ||
        candidate.hostname !== "scholar.google.com" ||
        candidate.pathname !== "/citations" ||
        !candidate.searchParams.get("user")
      )
        throw new Error("Invalid profile");
      setValidated(true);
      setError("");
    } catch {
      setValidated(false);
      setError(
        "Enter an HTTPS scholar.google.com/citations URL with a user parameter.",
      );
    }
  }
  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        validate();
      }}
    >
      <p className="rc-demo-badge">
        Simulated collection · No scraping or network requests
      </p>
      <label className="rc-field">
        Google Scholar profile URL
        <input
          type="url"
          required
          value={url}
          placeholder="https://scholar.google.com/citations?user=example"
          onChange={(event) => {
            setUrl(event.target.value);
            setValidated(false);
            setPreview(false);
          }}
        />
      </label>
      <label className="rc-field">
        University
        <select
          value={universityId}
          onChange={(event) => setUniversityId(event.target.value)}
        >
          {universities.map((university) => (
            <option key={university.id} value={university.id}>
              {university.name}
            </option>
          ))}
        </select>
      </label>
      {error && (
        <p role="alert" className="text-error text-body-sm">
          {error}
        </p>
      )}
      {validated && (
        <p role="status" className="text-secondary text-body-sm">
          URL format is valid. No external profile was checked.
        </p>
      )}
      <div className="flex gap-3 flex-wrap">
        <Button type="submit">Validate URL</Button>
        <Button
          disabled={!validated}
          className="disabled:opacity-40"
          onClick={() => setPreview(true)}
        >
          Start simulated collection
        </Button>
        <Button
          variant="secondary"
          onClick={() => {
            setUrl("");
            setValidated(false);
            setPreview(false);
            setError("");
          }}
        >
          Reset form
        </Button>
      </div>
      {preview && (
        <div role="status" className="p-4 bg-surface-container-low rounded-xl">
          <h3 className="font-semibold mb-2">
            Simulated staging preview ready
          </h3>
          <p className="text-body-sm mb-3">
            A predefined sample workflow is ready for{" "}
            {
              universities.find((university) => university.id === universityId)
                ?.name
            }
            . No live academic data was collected.
          </p>
          <Link
            className="text-secondary font-semibold hover:underline"
            to="/admin/import"
          >
            Review dataset import →
          </Link>
        </div>
      )}
    </form>
  );
}
