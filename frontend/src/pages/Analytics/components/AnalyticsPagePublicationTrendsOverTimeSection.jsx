import PublicationYearTrend from "../../../components/ui/PublicationYearTrend";
import PublicationAreaChart from "../../../components/ui/PublicationAreaChart";
import Icon from "../../../components/common/Icon";
export default function PublicationTrendsOverTimeSection(){
 return <section className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg mb-space-xl">
  <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm min-w-0">
   <div className="rc-chart-card-title flex items-center gap-3"><span className="w-10 h-10 rounded-xl bg-surface-container-high text-secondary flex items-center justify-center"><Icon name="show_chart"/></span><div><h3 className="font-title-md text-title-md text-primary">Publication Trends Over Time</h3><p className="text-body-sm text-on-surface-variant">Papers by recorded publication year</p></div></div>
   <PublicationYearTrend/>
  </div>
  <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm min-w-0">
   <div className="rc-chart-card-title flex items-center gap-3"><span className="w-10 h-10 rounded-xl bg-surface-container-high text-secondary flex items-center justify-center"><Icon name="hub"/></span><div><h3 className="font-title-md text-title-md text-primary">Publications by Research Area</h3><p className="text-body-sm text-on-surface-variant">Highest classified publication counts</p></div></div>
   <PublicationAreaChart/>
  </div>
 </section>
}
