import { useEffect, useState } from "react";
import Icon from "../../../components/common/Icon";
import ResearchAreaIcon from "../../../components/common/ResearchAreaIcon";
import { usePage } from "../../../hooks/PageContext";
import { useEntitiesById } from "../../../hooks/useEntitiesById";
import { api } from "../../../services/api";
import { useCrystalTheme } from "../../../components/common/CrystalUI";

const PAGE_SIZE = 12;

export default function WhatAreYouInterestedInResearchingSection() {
  const page = usePage();
  const {authArtSrc} = useCrystalTheme();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("asc");
  const [current, setCurrent] = useState(1);
  const [request, setRequest] = useState({});
  const [known, setKnown] = useState({});
  const [attempt, setAttempt] = useState(0);
  const [view, setView] = useState("all");
  const ids = page.interests;
  const unknown = ids.filter(id => !known[id]);
  const details = useEntitiesById("research-areas", unknown);
  const keyed = JSON.stringify([query.trim(), sort, current, attempt]);
  useEffect(() => {
    if (view !== "all") return;
    const controller = new AbortController();
    const timer = setTimeout(() => {
      api.get("/catalog/research-areas", {
        params: {q:query.trim(), sortBy:"name", sortOrder:sort, page:current, limit:PAGE_SIZE},
        signal:controller.signal,
      }).then(({data}) => {
        if (controller.signal.aborted) return;
        setRequest({key:keyed, data});
        setKnown(previous => ({...previous, ...Object.fromEntries((data.data || []).map(area => [area.id, area]))}));
      }).catch(() => {
        if (!controller.signal.aborted) setRequest({key:keyed, error:true});
      });
    }, 180);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [query, sort, current, attempt, keyed, view]);
  const available = request.key === keyed ? request.data : null;
  const failed = request.key === keyed && request.error;
  const fetched = Object.fromEntries((details.data || []).map(area => [area.id,area]));
  const selected = ids.map(id => known[id] || fetched[id] || {id,name:page.areaName(id) || "Research area"});
  const shown = view === "selected" ? selected.filter(area => area.name.toLowerCase().includes(query.trim().toLowerCase())).sort((a,b) => a.name.localeCompare(b.name)*(sort==="asc"?1:-1)) : available?.data || [];
  const pages = Math.max(1, available?.pagination?.totalPages || 1);
  const total = available?.pagination?.total;
  const setSearch = value => {setQuery(value);setCurrent(1);};
  const busy = page.busy;

  return (
    <div className="rc-onboard-content">
      <section className="rc-onboard-hero" aria-labelledby="rc-onboard-title">
        <div>
          <h1 id="rc-onboard-title">What interests you?</h1>
          <p>Choose the research areas you want to explore. We’ll tailor your recommendations to your interests.</p>
        </div>
        <img src={authArtSrc} alt="" aria-hidden="true" />
      </section>
      <div className="rc-onboard-workspace">
        <section className="rc-onboard-catalog" aria-label="Research areas">
          <div className="rc-onboard-catalog-head">
            <h2>Research areas</h2>
            {view==="all" && Number.isFinite(total) && <span>{total.toLocaleString()} {query.trim()?"matches":"available"}</span>}
          </div>
          <div className="rc-onboard-tools">
            <div className="rc-onboard-search">
              <Icon name="search" />
              <input type="search" aria-label="Search research areas" placeholder="Search research areas…" value={query} onChange={e=>setSearch(e.target.value)} />
            </div>
            <label className="rc-onboard-sort"><Icon name="sort_by_alpha"/><select aria-label="Sort by" value={sort} onChange={e=>{setSort(e.target.value);setCurrent(1);}}><option value="asc">A–Z</option><option value="desc">Z–A</option></select></label>
          </div>
          <div className="rc-onboard-tabs" aria-label="Filter research areas">
            <button type="button" aria-pressed={view==="all"} onClick={()=>{setView("all");setSearch("");}}>All areas</button>
            <button type="button" aria-pressed={view==="selected"} onClick={()=>{setView("selected");setSearch("");}}>Selected <span>{ids.length}</span></button>
          </div>
          {view==="all" && failed ? <div className="rc-onboard-state" role="alert"><Icon name="cloud_off"/><strong>Research areas couldn't load</strong><button type="button" onClick={()=>setAttempt(n=>n+1)}>Try again</button></div>
            : view==="all" && !available ? <div className="rc-onboard-grid rc-onboard-skeleton" role="status" aria-label="Loading research areas">{Array.from({length:PAGE_SIZE},(_,i)=><div key={i}><i/><span/></div>)}</div>
            : !shown.length ? <div className="rc-onboard-state"><Icon name={view==="selected"?"bookmark_border":"search_off"}/><strong>{view==="selected"&&!ids.length?"No interests selected":"No matching areas"}</strong><button type="button" onClick={()=>{setView("all");setSearch("");}}>Browse all areas</button></div>
            : <div className="rc-onboard-grid">{shown.map(area=>{
              const active=ids.includes(area.id);
              return <button className="rc-onboard-area" type="button" key={area.id} disabled={busy} aria-pressed={active} onClick={()=>page.toggleInterest(area.id)}>
                <ResearchAreaIcon name={area.name}/>
                <span className="rc-onboard-area-copy"><strong>{area.name}</strong>{typeof area.scholars==="number"&&<small>{area.scholars.toLocaleString()} {area.scholars===1?"scholar":"scholars"}</small>}</span>
                <span className="rc-onboard-mark"><Icon name={active?"check":"add"}/></span>
              </button>;
            })}</div>}
          {view==="all" && available && pages>1 && <nav aria-label="Research areas pagination" className="rc-onboard-pagination">
            <button type="button" disabled={current<=1} onClick={()=>setCurrent(n=>n-1)}><Icon name="chevron_left"/> Previous</button>
            <span>Page {current} of {pages}</span>
            <button type="button" disabled={current>=pages} onClick={()=>setCurrent(n=>n+1)}>Next <Icon name="chevron_right"/></button>
          </nav>}
        </section>
        <aside className="rc-onboard-selection" aria-labelledby="rc-onboard-selection-title">
          <div className="rc-onboard-selection-top">
            <span className="rc-onboard-selection-icon"><Icon name="bookmark"/></span>
            <span className="rc-onboard-count" aria-live="polite"><strong>{ids.length}</strong> selected</span>
          </div>
          <h2 id="rc-onboard-selection-title">Your interests</h2>
          <p>Select as many areas as you like.</p>
          {ids.length ? <>
            <div className="rc-onboard-chips">{selected.map(area=><button key={area.id} type="button" disabled={busy} onClick={()=>page.toggleInterest(area.id)} aria-label={"Remove "+area.name}><span>{area.name}</span><Icon name="close"/></button>)}</div>
            <button type="button" className="rc-onboard-clear" disabled={busy} onClick={()=>page.setDraftInterests([])}>Clear all</button>
          </> : <div className="rc-onboard-empty"><Icon name="add_circle_outline"/><span>Selected areas will appear here.</span></div>}
          <div className="rc-onboard-selection-footer">
            <button className="rc-onboard-continue" type="button" disabled={busy||!ids.length} onClick={()=>page.act("save-interests")}>
              {busy?"Saving…":"Save & continue"} <Icon name="arrow_forward"/>
            </button>
            <span>You can update your interests anytime.</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
