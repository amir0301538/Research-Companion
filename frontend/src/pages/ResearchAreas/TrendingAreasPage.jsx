import { Link } from "react-router-dom";
import LiveAreaActivity from "../../components/ui/LiveAreaActivity";
import Icon from "../../components/common/Icon";
export default function TrendingAreasPage(){
 return <main className="flex-1 pt-[72px] bg-background w-full px-margin-desktop py-space-xl">
  <div className="rc-page-banner rc-trending-banner flex flex-wrap items-end justify-between gap-4">
   <div><div className="flex items-center gap-3"><Icon name="trending_up"/><h1 className="font-headline-lg text-headline-lg text-on-surface">Trending Research Areas</h1></div><p className="text-on-surface-variant">Explore the research areas with the most published papers over a selected period.</p></div>
   <Link to="/analytics" className="rc-button secondary rc-analytics-banner-action"><span>View Research Analytics</span><Icon name="arrow_forward"/></Link>
  </div>
  <LiveAreaActivity/>
 </main>
}
