import { Link } from "react-router-dom";
import Icon from "./Icon";
const sections = {"/universities":["account_balance","University profile"],"/researchers":["school","Scholar profile"],"/publications":["auto_stories","Publication details"],"/research-areas":["category","Research area"]};
export default function DetailReturn({ to, label }) {
  const [icon,title]=sections[to] || ["travel_explore","Research discovery"];
  return <nav className="rc-detail-return rc-detail-toolbar" aria-label="Return navigation"><Link to={to}><Icon name="arrow_back"/><span>{label}</span></Link><span className="rc-detail-section"><Icon name={icon}/>{title}</span></nav>;
}
