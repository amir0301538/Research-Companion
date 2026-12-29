import useResearchFocus from "../../hooks/useResearchFocus";
import {CitationPublicationChart,RelatedScholars} from "../../components/ui/ScholarProfileInsights";
import ResearchFocus from "../../components/ui/ResearchFocus";
import DetailReturn from "../../components/common/DetailReturn";
import ProfDrUmarShahbazKhanSection from "./components/ResearcherDetailsPageProfDrUmarShahbazKhanSection";
import Section2Section from "./components/ResearcherDetailsPageSection2Section";
import AcademicOverviewSection from "./components/ResearcherDetailsPageAcademicOverviewSection";
import { usePage } from "../../hooks/PageContext";
import useScholarRecordCounts from "../../hooks/useScholarRecordCounts";
import DetailTabPanel from "../../components/cards/DetailTabPanel";

export default function ResearcherDetailsPage() {
  const page = usePage();
  const focus = useResearchFocus("researchers", page.entity?.id);
  const counts = useScholarRecordCounts(page.entity);
  const tabs = [{id:"overview", label:"Overview"}, {id:"publications", label:`Publications${counts.publications == null ? "" : ` (${counts.publications})`}`}, {id:"areas", label:`Research Areas (${counts.areas})`}, {id:"analytics", label:"Research Analytics"}];
  return (
    <main className="rc-detail-main flex-1 bg-background w-full px-margin-desktop pb-space-xl">
      <div className="flex flex-col w-full">
        <DetailReturn to="/researchers" label="Back to Scholars" />
        <ProfDrUmarShahbazKhanSection counts={counts} />
        <Section2Section counts={counts} />
        <div className="rc-scholar-tabs" aria-label="Scholar profile sections" id="scholar-profile-tabs">
          {tabs.map(({id,label}) => <button key={id} className="rc-scholar-tab" type="button" onClick={() => page.setTab(id)} aria-pressed={page.tab === id} data-page-tab="true">{label}</button>)}
        </div>
        {page.tab.replace("tab-","")==="analytics" ? <div className="rc-profile-analytics">
          <ResearchFocus key={page.entity?.id} type="researchers" id={page.entity?.id} result={focus}/>
          <CitationPublicationChart state={focus}/>
          <RelatedScholars state={focus}/>
        </div> : <DetailTabPanel>
          <AcademicOverviewSection counts={counts} focus={focus} />
        </DetailTabPanel>}
      </div>
    </main>
  );
}
