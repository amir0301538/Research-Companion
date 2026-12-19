import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCatalog } from "../../../hooks/useCatalog";

export default function CustomizeYourResearchAnalysisSection() {
  const navigate = useNavigate();
  const areas = useCatalog("researchAreas");
  const universities = useCatalog("universities");
  const [filters, setFilters] = useState({});
  const change = (name, value) => setFilters(current => ({ ...current, [name]:value }));
  const validRange = !filters.yearMin || !filters.yearMax || Number(filters.yearMin) <= Number(filters.yearMax);
  function search(event) {
    event.preventDefault();
    if (!validRange) return;
    const params = new URLSearchParams();
    for (const field of ["area", "yearMin", "yearMax", "hasCitations"]) {
      if (filters[field]) params.set(field, filters[field]);
    }
    if (filters.university) params.set(`university:${filters.university}`, "1");
    navigate(`/publications?${params}`);
  }
  return <section className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm mb-space-xl">
    <h2 className="font-headline-sm text-primary">Filter indexed publications</h2>
    <form className="flex flex-wrap items-end gap-4 pt-4" onSubmit={search}>
      <label className="rc-field">Research area<select value={filters.area || ""} onChange={event => change("area",event.target.value)}>
        <option value="">All areas</option><option value="unassigned">Unclassified</option>
        {areas.map(area => <option key={area.id} value={area.id}>{area.name}</option>)}
      </select></label>
      <label className="rc-field">University<select value={filters.university || ""} onChange={event => change("university",event.target.value)}>
        <option value="">All universities</option>
        {universities.map(university => <option key={university.id} value={university.id}>{university.name}</option>)}
      </select></label>
      <label className="rc-field">Start year<input value={filters.yearMin || ""} type="number" min="1000" max="2100" onChange={event => change("yearMin",event.target.value)} /></label>
      <label className="rc-field">End year<input value={filters.yearMax || ""} type="number" min="1000" max="2100" onChange={event => change("yearMax",event.target.value)} /></label>
      <label><input type="checkbox" checked={Boolean(filters.hasCitations)} onChange={event => change("hasCitations",event.target.checked ? "true" : "")} /> Has citations</label>
      <button className="rc-button primary" type="submit" disabled={!validRange}>View publications</button>
      <button className="rc-button secondary" type="button" onClick={() => setFilters({})}>Reset filters</button>
    </form>
    {!validRange && <p role="alert">The end year must be on or after the start year.</p>}
  </section>;
}
