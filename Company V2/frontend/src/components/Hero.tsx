import { motion } from 'framer-motion';
import { Code2, Database, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="grid-glow" aria-hidden="true" />
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
        <span className="eyebrow"><Sparkles size={15} /> Student-led technology studio</span>
        <h1>Three Minds.<br/><span>One Vision.</span><br/>Infinite Innovation.</h1>
        <p>AAA Nexus Technologies brings focused software engineering, intelligent research systems, and modern digital experiences together under one team.</p>
        <div className="hero-actions">
          <a className="button" href="#team">Meet our team</a>
          <a className="button secondary" href="#project">Explore our work</a>
          <a className="text-link" href="#cvs">Professional profiles</a>
        </div>
        <div className="hero-proof">
          <span><Code2 /> Full-stack engineering</span><span><Database /> Research data systems</span>
        </div>
      </motion.div>
      <motion.div className="hero-visual" initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9, delay: .1 }}>
        <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
        <div className="logo-core"><img src="/assets/aaa-logo.png" alt="AAA Nexus logo" /></div>
        <div className="floating-card card-a"><b>01</b><span>Acquire</span></div>
        <div className="floating-card card-b"><b>02</b><span>Understand</span></div>
        <div className="floating-card card-c"><b>03</b><span>Connect</span></div>
      </motion.div>
    </section>
  );
}
