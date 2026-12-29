import DatasetStatisticsCards from "../cards/DatasetStatisticsCards";
export default function AcademicMetrics({items,compact=false}){
 const cards=items.map(([label,value,icon,note],index)=>({key:String(index),label,icon,description:note}));
 const data=Object.fromEntries(items.map((item,index)=>[String(index),item[1]]));
 return <section className={compact?"rc-academic-metrics-compact":"my-6"}><DatasetStatisticsCards items={cards} data={data} compact={compact} ariaLabel="Academic statistics"/></section>;
}
