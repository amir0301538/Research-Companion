import SourceDialog from "../../../components/ui/SourceDialog";
import {usePage} from "../../../hooks/PageContext";
export default function AlgorithmicIntegrityRankingMethodologySection(){
 const page=usePage();
 return <SourceDialog id="methodologyModal" title="How rankings work"><div className="bg-surface-container-lowest rounded-xl p-space-lg space-y-4"><h3 className="text-headline-sm text-primary">How rankings work</h3><p>Choose a research area to rank scholars by the number of linked classified papers or the sum of known citations on those papers. Each paper counts once per scholar. Overall h-index is available only in the overall ranking. Ties share a rank; missing citation totals are unranked.</p><button className="rc-button primary" type="button" onClick={()=>page.closeDialog()}>Close</button></div></SourceDialog>;
}
