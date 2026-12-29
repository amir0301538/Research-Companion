import PublicationAreaChart from "../../../components/ui/PublicationAreaChart";
import { Link } from "react-router-dom";
import PublicationYearTrend from "../../../components/ui/PublicationYearTrend";
export default function ResearchAnalyticsOverviewSection(){
 return <section className="flex flex-col gap-space-md"><div className="flex justify-between"><div><h2 className="font-headline-sm text-primary">Research Analytics Overview</h2><p className="text-on-surface-variant">Publication years recorded in the available dataset.</p></div><Link to="/analytics" className="text-secondary">View Full Analytics</Link></div><div className="grid grid-cols-1 lg:grid-cols-2 gap-space-md"><div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm"><h3 className="font-title-md text-primary">Publication Trends Over Time</h3><PublicationYearTrend /></div><div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm"><h3 className="font-title-md text-primary">Publications by Research Area</h3><PublicationAreaChart/></div></div></section>;
}
