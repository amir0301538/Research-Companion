import DatasetStatisticsCards from "../../../components/cards/DatasetStatisticsCards";
import {usePage} from "../../../hooks/PageContext";
const items=[
 {key:"interests",icon:"explore",label:"Research Interests",description:"Your saved research areas.",href:"/interests",action:"Manage Interests"},
 {key:"researchers",icon:"group",label:"Favourite Scholars",description:"Scholars in your personal list.",href:"/favourites",action:"View Saved Scholars"},
 {key:"publications",icon:"bookmark_added",label:"Favourite Publications",description:"Papers in your reading list.",href:"/favourites?tab=publications",action:"View Saved Publications"}
];
export default function Section2Section(){
 const page=usePage();
 return <DatasetStatisticsCards items={items} data={{interests:page.savedInterests?.length,researchers:page.favouriteCounts?.researchers,publications:page.favouriteCounts?.publications}} ariaLabel="Personal research statistics"/>;
}
