import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [['Home','home'],['About','about'],['Expertise','expertise'],['Team','team'],['CV Centre','cvs'],['Project','project'],['Contact','contact']];

export function NavBar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    const sections = links.map(([, id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-25% 0px -60%', threshold: [0.05, 0.25, 0.5] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return (
    <header className="nav-shell">
      <a className="brand" href="#home" aria-label="AAA Nexus home">
        <img src="/assets/aaa-logo.png" alt="AAA Nexus Technologies" />
        <span><b>AAA Nexus</b><small>Technologies</small></span>
      </a>
      <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
        {links.map(([label,id]) => <a key={id} className={active === id ? 'active' : ''} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <a className="button compact nav-cta" href="#contact">Contact us</a>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
