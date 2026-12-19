import { usePage } from "../../hooks/PageContext";
import "./auth-motion.css";
import "./auth-redesign.css";
import { Link } from "react-router-dom";
import Icon from "../../components/common/Icon";
import { useCrystalTheme } from "../../components/common/CrystalUI";
export default function AuthExperience({mode="login",children}) {
 const admin=mode==="admin", register=mode==="register";
 const {brandSrc,authArtSrc}=useCrystalTheme();
 const page=usePage();
 return <main className={`rc-auth rc-auth-mode-${mode}`}><div className="rc-auth-grid"><aside className="rc-auth-visual"><div className="rc-auth-rings" aria-hidden="true"><i/><i/><i/></div><Link to="/" className="rc-auth-brand"><img className="rc-original-logo" src={brandSrc} alt="Research Companion"/></Link><div className="rc-auth-art-stage"><img className="rc-auth-art" src={authArtSrc} alt="Research analytics illustration"/></div><div className="rc-auth-visual-copy"><h1>{admin?"Research administration":"Explore academic research"}</h1><p>{admin?"Manage academic records and datasets.":"Scholars, publications and research areas."}</p></div></aside><section className="rc-auth-form"><div className="rc-auth-links"><Link to="/"><Icon name="arrow_back"/> Back to home</Link></div>{children}</section>{!admin&&page.authSuccess&&<div className="rc-auth-success" role="status"><div className="rc-auth-success-orbit" aria-hidden="true">{Array.from({length:12},(_,i)=><i key={i} style={{"--rc-spark-angle":`${i*30}deg`}}/>)}</div><span className="rc-auth-success-check"><Icon name="check"/></span><h2>{register?"Account created":"You’re signed in"}</h2><p>{register?"Preparing your research interests…":"Welcome to Research Companion"}</p></div>}</div></main>;
}
