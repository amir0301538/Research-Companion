import DatasetStatisticsCards from "../../../components/cards/DatasetStatisticsCards";
import {usePage} from "../../../hooks/PageContext";
const items=[
 {key:"publications",icon:"menu_book",label:"Linked Publications",description:"Publication records linked to this scholar."},
 {key:"citations",icon:"format_quote",label:"Overall Citations",description:"Recorded citation count."},
 {key:"hIndex",icon:"leaderboard",label:"H-index",description:"Number of papers with at least that many citations each."},
 {key:"areas",icon:"layers",label:"Associated Areas",description:"Research fields linked to this scholar."}
];
export default function Section2Section({counts}){
 const {entity}=usePage();
 return <section className="mb-space-lg"><DatasetStatisticsCards items={items} data={{publications:counts.publications,citations:entity?.citations,hIndex:entity?.hIndex,areas:counts.areas}} ariaLabel="Scholar statistics"/></section>;
}
