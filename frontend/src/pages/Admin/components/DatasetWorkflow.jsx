import { useRef, useState } from "react";
import Icon from "../../../components/common/Icon";
import Button from "../../../components/ui/Button";
import { parseCSV, exportCSV } from "../../../utils/csv";
import { useFeedback } from "../../../components/common/FeedbackContext";

export default function DatasetWorkflow() {
  const [file, setFile] = useState(null);
  const [parsed, setParsed] = useState(null);
  const [validated, setValidated] = useState(false);
  const [approved, setApproved] = useState(false);
  const [reading, setReading] = useState(false);
  const [error, setError] = useState("");
  const input = useRef(null);
  const { notify } = useFeedback();
  async function read(selected) {
    setError("");
    setParsed(null);
    setValidated(false);
    setApproved(false);
    if (!selected) return;
    if (!selected.name.toLowerCase().endsWith(".csv")) {
      setError("Select a CSV file.");
      return;
    }
    if (selected.size > 5 * 1024 * 1024) {
      setError("Use a CSV smaller than 5 MB for this browser demo.");
      return;
    }
    setReading(true);
    setFile(selected);
    try {
      setParsed(parseCSV(await selected.text()));
    } catch {
      setError("The file could not be read. Select it again.");
    } finally {
      setReading(false);
    }
  }
  function clear() {
    setFile(null);
    setParsed(null);
    setValidated(false);
    setApproved(false);
    setError("");
    if (input.current) input.current.value = "";
  }
  return (
    <section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm mb-6">
      <h2 className="text-headline-md font-semibold text-primary mb-2">
        2. CSV File Ingestion
      </h2>
      <p className="text-body-sm text-on-surface-variant mb-5">
        Select a local CSV to preview and validate its structure. No file is
        uploaded or inserted into a database.
      </p>
      <label
        className="flex flex-col items-center gap-3 cursor-pointer rounded-xl border-2 border-dashed border-outline-variant bg-surface-container-low/50 p-8"
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          read(event.dataTransfer.files[0]);
        }}
      >
        <Icon name="upload_file" className="text-4xl text-secondary" />
        <span className="font-semibold">Choose or drop a CSV file</span>
        <span className="text-body-sm text-outline">
          UTF-8 · quoted fields supported · up to 5 MB
        </span>
        <input
          ref={input}
          type="file"
          accept=".csv,text/csv"
          aria-label="Choose CSV dataset"
          onChange={(event) => read(event.target.files[0])}
          className="max-w-full text-body-sm"
        />
      </label>
      {reading && (
        <p role="status" className="mt-4">
          Reading CSV…
        </p>
      )}
      {error && (
        <p role="alert" className="mt-4 text-error">
          {error}
        </p>
      )}
      {file && (
        <div className="flex flex-wrap items-center justify-between gap-3 py-4">
          <span className="text-body-sm">
            {file.name} · {(file.size / 1024).toFixed(1)} KB ·{" "}
            {parsed?.rows.length || 0} rows
          </span>
          <Button variant="secondary" onClick={clear}>
            Clear selection
          </Button>
        </div>
      )}
      {parsed && (
        <>
          <div className="flex gap-3 flex-wrap mb-4">
            <Button
              onClick={() => {
                setValidated(true);
                notify(
                  parsed.errors.length
                    ? "CSV has structural validation issues."
                    : "CSV structure validated locally. Semantic and relational checks require the future backend.",
                  parsed.errors.length ? "error" : "success",
                );
              }}
            >
              Validate selected CSV
            </Button>
            <Button
              variant="secondary"
              onClick={() => exportCSV("csv-preview", parsed.rows)}
            >
              Export preview
            </Button>
          </div>
          {validated && (
            <div
              role="status"
              className={`p-4 rounded-xl mb-4 ${parsed.errors.length ? "bg-error-container text-on-error-container" : "bg-tertiary-fixed/30 text-on-tertiary-fixed"}`}
            >
              {parsed.errors.length ? (
                <ul>
                  {parsed.errors.map((issue, index) => (
                    <li key={index}>{issue}</li>
                  ))}
                </ul>
              ) : (
                "Structure valid. Required database fields, foreign keys, deduplication and academic values have not been verified."
              )}
            </div>
          )}
          <div className="table-scroll rounded-xl border border-outline-variant/40">
            <table className="w-full text-left text-body-sm">
              <thead className="bg-surface-container">
                <tr>
                  {parsed.fields.map((field, index) => (
                    <th className="p-3" key={`${field}-${index}`}>
                      {field}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {parsed.rows.slice(0, 20).map((row, index) => (
                  <tr
                    className="border-t border-outline-variant/30"
                    key={index}
                  >
                    {parsed.fields.map((field, column) => (
                      <td className="p-3 max-w-xs truncate" key={column}>
                        {row[field]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-body-sm text-outline my-3">
            Showing at most 20 rows from the selected file.
          </p>
          <label className="flex items-start gap-2 text-body-sm my-4">
            <input
              type="checkbox"
              checked={approved}
              onChange={(event) => setApproved(event.target.checked)}
            />
            I understand this is local staging only and no database import will
            run.
          </label>
          <Button
            disabled={!validated || Boolean(parsed.errors.length) || !approved}
            className="disabled:opacity-40"
            onClick={() =>
              notify(
                `${parsed.rows.length} CSV rows staged for this preview. No database import was performed.`,
                "success",
              )
            }
          >
            Stage approved rows locally
          </Button>
        </>
      )}
    </section>
  );
}
