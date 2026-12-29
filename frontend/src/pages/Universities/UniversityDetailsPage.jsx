import {useEffect,useRef,useState} from "react";
import {loadGoogleMaps} from "../Home/components/LandingExperience";
import ResearchFocus from "../../components/ui/ResearchFocus";
import DetailReturn from "../../components/common/DetailReturn";
import Icon from "../../components/common/Icon";
import { Link, useSearchParams } from "react-router-dom";
import { usePage } from "../../hooks/PageContext";
import AcademicMetrics from "../../components/common/AcademicMetrics";
import UniversityCover from "./UniversityCover";
import { campusProfile } from "./campusProfiles";
import RelatedRecords from "../../components/cards/RelatedRecords";
import UniversityMetricsNotice from "../../components/common/UniversityMetricsNotice";

// Use a real point from the database or a matching campus geocode. Never pin a city centre.
export function recordedCampusPoint(record){
  const valid=(lat,lng)=>lat!=null&&lng!=null&&String(lat).trim()!==""&&String(lng).trim()!==""&&Number.isFinite(Number(lat))&&Number.isFinite(Number(lng))&&Math.abs(Number(lat))<=90&&Math.abs(Number(lng))<=180;
  if(valid(record?.latitude,record?.longitude))return {lat:Number(record.latitude),lng:Number(record.longitude)};
  const match=String(record?.location??"").trim().match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
  return match&&valid(match[1],match[2])?{lat:Number(match[1]),lng:Number(match[2])}:null;
}
function UniversityLocation({record}){
  const host=useRef(null),[result,setResult]=useState(null);
  const name=String(record?.name??"").trim(),city=String(record?.city??"").trim(),location=String(record?.location??"").trim();
  const point=recordedCampusPoint(record);
  const address=location&&!point&&location.toLowerCase()!==city.toLowerCase()?location:"";
  const query=[name,address,city,"Pakistan"].filter(Boolean).filter((part,index,all)=>all.findIndex(v=>v.toLowerCase()===part.toLowerCase())===index).join(", ");
  const encodedQuery=encodeURIComponent(query);
  const key=import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const matched=result?.query===query?result:null;
  useEffect(()=>{
    if(!name||point||!key)return;
    let active=true;
    loadGoogleMaps().then(async maps=>{
      const {results}=await new maps.Geocoder().geocode({address:query,componentRestrictions:{country:"PK"}});
      // Reject locality-only or approximate results; they are not verified campuses.
      const found=results.find(r=>!r.partial_match&&r.geometry?.location_type!=="APPROXIMATE"&&r.types?.some(t=>["university","establishment","point_of_interest"].includes(t)));
      if(!active)return;
      if(found)setResult({query,point:{lat:found.geometry.location.lat(),lng:found.geometry.location.lng()},address:found.formatted_address,placeId:found.place_id});
      else setResult({query,unverified:true});
    }).catch(()=>{if(active)setResult({query,unverified:true})});
    return()=>{active=false};
  },[name,query,key,point?.lat,point?.lng]);
  const verified=point??matched?.point;
  // Coordinate embed includes an explicit marker. The free named-place embed is a lookup, not a fabricated pin.
  const osm=verified?`https://www.openstreetmap.org/export/embed.html?bbox=${verified.lng-.006}%2C${verified.lat-.004}%2C${verified.lng+.006}%2C${verified.lat+.004}&layer=mapnik&marker=${verified.lat}%2C${verified.lng}`:null;
  const mapQuery=verified?`${verified.lat},${verified.lng}`:query;
  const link=`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}${matched?.placeId?"&query_place_id="+encodeURIComponent(matched.placeId):""}`;
  if(!name)return null;
  return <section aria-labelledby="university-location-heading" className="rc-campus-map rounded-2xl bg-surface-container-lowest border p-5 sm:p-7 mt-6">
    <header className="flex flex-wrap items-center justify-between gap-4 mb-4"><div className="flex items-center gap-3 min-w-0"><span className="rc-campus-map-icon"><Icon name="location_on"/></span><div><h2 id="university-location-heading" className="text-xl font-semibold text-primary">HEI Location</h2><p className="text-sm text-on-surface-variant">{name}{city?` · ${city}`:""}</p></div></div><a className="rc-button primary inline-flex items-center gap-2" href={link} target="_blank" rel="noopener noreferrer"><Icon name="map"/> Open in Google Maps <Icon name="open_in_new"/></a></header>
    <div className="rc-campus-map-frame" ref={host}>
      <iframe key={mapQuery} title={`Map of ${name}`} src={osm??`https://maps.google.com/maps?q=${encodedQuery}&t=m&z=17&hl=en&iwloc=A&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/>
    </div>
  </section>;
}

export default function UniversityDetailsPage() {
  const { entity } = usePage();
  const profile = campusProfile(entity?.name);
  const [params, setParams] = useSearchParams();
  const tab = ["scholars", "publications", "areas"].includes(params.get("tab"))
    ? params.get("tab")
    : "publications";
  return (
    <main className="rc-detail-main px-4 sm:px-8 pb-10 min-w-0">
      <DetailReturn to="/universities" label="Back to HEIs" />
      <section className="rc-detail-hero rounded-2xl bg-white border border-slate-200 p-6 sm:p-8">
        <UniversityCover key={entity.id + ":" + (profile?.photo || "none")} record={entity} profile={profile} />
        <div className="rc-campus-intro">
          <h2 className="text-xl font-semibold text-primary mb-2">About the university</h2>
          {profile ? <>
            <div className="rc-university-history"><span><strong>Established</strong>{profile.year}</span><span><strong>Founded by</strong>{profile.founder}</span></div>
            <p className="mt-3">{profile.description}</p>
          </> : <p>A local university introduction has not yet been added.</p>}
        </div>
        <div className="flex flex-wrap gap-3 mt-6">
          <Link
            className="rc-button primary"
            to={"/researchers?university=" + entity.id}
          >
            View Scholars
          </Link>
          <Link
            className="rc-button secondary"
            to={"/publications?university=" + entity.id}
          >
            View Publications
          </Link>
          <Link className="rc-button secondary" to="/rankings/universities">
            View Rankings
          </Link>
        </div>
      </section>
      <UniversityMetricsNotice record={entity} />
      <AcademicMetrics
        items={[
          ["Associated scholars", entity.scholars, "group"],
          [
            "Unique linked publications",
            entity.publications,
            "menu_book",
            "Shared publications count once",
          ],
          [
            "Available publication citations",
            entity.citations,
            "format_quote",
            "Sum of known linked publication citations",
          ],
          [
            "Average Scholar H-index",
            entity.averageScholarHIndex,
            "query_stats",
            "Average of available scholar h-index values",
          ],
        ]}
      />
      <p className="text-sm text-slate-500 mb-6">
        Metrics describe records currently indexed in Research Companion. They
        do not represent the university’s complete research output.
      </p>
      <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-7">
        <nav
          aria-label="University information"
          className="flex flex-wrap gap-2 border-b border-slate-100 pb-4 mb-4"
        >
          {[
            ["scholars", "Scholars"],
            ["publications", "Publications"],
            ["areas", "Research Areas"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={tab === id}
              className={"rc-button " + (tab === id ? "primary" : "secondary")}
              onClick={() => setParams({ tab: id })}
            >
              {label}
            </button>
          ))}
        </nav>
        <h2 className="text-xl font-semibold text-primary mb-3">
          {tab === "areas"
            ? "Associated research areas"
            : tab === "scholars"
              ? "Affiliated scholars"
              : "Linked publications"}
        </h2>
        <RelatedRecords
          key={tab}
          type={
            {
              scholars: "researchers",
              publications: "publications",
              areas: "researchAreas",
            }[tab]
          }
        />
      </section>
      <ResearchFocus key={entity.id} type="universities" id={entity.id} />
      <UniversityLocation record={entity} />
    </main>
  );
}
