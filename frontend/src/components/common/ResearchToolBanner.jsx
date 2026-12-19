import Icon from './Icon';

export default function ResearchToolBanner({icon, label, title, description, children}) {
  return <section className="rc-page-banner rc-tool-banner">
    <div className="rc-tool-copy">
      <span className="rc-tool-kicker"><Icon name={icon}/>{label}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
    {children && <div className="rc-tool-actions">{children}</div>}
  </section>;
}
