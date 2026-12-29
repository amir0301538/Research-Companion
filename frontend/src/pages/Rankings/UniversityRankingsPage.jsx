import MetricRanking from "./components/MetricRanking";
import ComparisonPanel from "./components/ComparisonPanel";
export default function UniversityRankingsPage(){
 return <main className="flex-1 pt-[72px] bg-background w-full px-margin-desktop py-space-xl">
  <div className="rc-page-banner mb-space-lg"><h1 className="font-headline-xl text-headline-xl text-primary">HEIs Performance</h1><p className="text-on-surface-variant">Compare higher education institutions by classified research areas and recorded publication metrics.</p></div>
  <MetricRanking type="universities"/>
  <ComparisonPanel type="universities"/>
  <section className="bg-surface-container-lowest rounded-xl p-space-lg my-5"><h2 className="font-headline-sm text-headline-sm text-primary">How HEIs are ranked</h2><p>For the selected area, a paper counts once for each HEI represented by a linked scholar. Known citations are summed once per paper and HEI. Scholar counts represent scholars with classified papers in that area. Affiliation is the current recorded HEI; historical affiliation is not inferred. Ties share a rank.</p></section>
 </main>
}
