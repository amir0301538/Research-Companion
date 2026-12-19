import { Link } from "react-router-dom";
import { useState } from "react";
import { usePage } from "../../../hooks/PageContext";
import RelatedRecords from "../../../components/cards/RelatedRecords";
import { formatNumber } from "../../../utils/format";

export default function UniversityResearchOverviewSection() {
  const { entity, go } = usePage();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const filters = new URLSearchParams({ [`university:${entity.id}`]:"1" });
  const rangeValid = !from || !to || Number(from) <= Number(to);
  function browsePublications(event) {
    event.preventDefault();
    if (!rangeValid) return;
    if (from) filters.set("yearMin", from);
    if (to) filters.set("yearMax", to);
    go(`/publications?${filters}`);
  }
  return <section className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm">
    <h2 className="font-headline-sm text-primary">University research overview</h2>
    <p className="mt-2">{formatNumber(entity.publications)} indexed publications · {formatNumber(entity.researchers)} associated scholars</p>
    <form className="flex flex-wrap gap-3 items-end my-4" onSubmit={browsePublications}>
      <label className="rc-field">Start year<input type="number" min="1000" max="2100" value={from} onChange={event => setFrom(event.target.value)} /></label>
      <label className="rc-field">End year<input type="number" min="1000" max="2100" value={to} onChange={event => setTo(event.target.value)} /></label>
      <button className="rc-button primary" type="submit" disabled={!rangeValid}>Browse publications</button>
      <button className="rc-button secondary" type="button" onClick={() => { setFrom(""); setTo(""); }}>Reset</button>
    </form>
    {!rangeValid && <p role="alert">The end year must be on or after the start year.</p>}
    <Link className="text-secondary" to={`/researchers?${filters}`}>Explore affiliated scholars</Link>
    <h3 className="font-title-md mt-5">Linked publications</h3>
    <RelatedRecords type="publications" />
  </section>;
}
