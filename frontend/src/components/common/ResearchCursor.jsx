import { useEffect, useRef, useState } from 'react';

// Decorative companion only; native pointer and page interactions stay intact.
export default function ResearchCursor() {
  const follower = useRef(null);
  const [enabled, setEnabled] = useState(() => {
    try { return localStorage.getItem('rc-cursor-enabled') !== 'false'; } catch { return true; }
  });
  const [supported, setSupported] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const sync = () => setSupported(media.matches);
    sync(); media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);
  useEffect(() => {
    if (!supported || !enabled) return;
    const el = follower.current;
    let x=0, y=0, tx=0, ty=0, frame=0, last=0, visible=false;
    const hide = () => { visible=false; el.style.opacity='0'; cancelAnimationFrame(frame); frame=0; };
    const tick = now => {
      const ease = 1-Math.exp(-Math.min(now-last,48)/85); last=now;
      x+=(tx-x)*ease; y+=(ty-y)*ease;
      el.style.transform=`translate3d(${x}px,${y}px,0)`;
      if (Math.abs(tx-x)+Math.abs(ty-y)>.2) frame=requestAnimationFrame(tick); else frame=0;
    };
    const move = e => {
      if (e.pointerType !== 'mouse' || e.target.closest?.('input, textarea, select, iframe, video, [contenteditable="true"], [role="dialog"], .rc-cursor-toggle')) { hide(); return; }
      tx=Math.max(4,Math.min(window.innerWidth-48,e.clientX+(e.clientX>window.innerWidth-65?-54:24)));
      ty=Math.max(4,Math.min(window.innerHeight-48,e.clientY+(e.clientY>window.innerHeight-65?-54:22)));
      if(!visible){x=tx;y=ty;el.style.transform=`translate3d(${x}px,${y}px,0)`;el.style.opacity='1';visible=true;}
      if(!frame){last=performance.now();frame=requestAnimationFrame(tick);}
    };
    document.addEventListener('pointermove',move,{passive:true});
    document.documentElement.addEventListener('pointerleave',hide);
    window.addEventListener('blur',hide); document.addEventListener('visibilitychange',hide);
    return () => {hide();document.removeEventListener('pointermove',move);document.documentElement.removeEventListener('pointerleave',hide);window.removeEventListener('blur',hide);document.removeEventListener('visibilitychange',hide);};
  },[enabled,supported]);
  if(!supported)return null;
  return <>
    {enabled && <div ref={follower} className="rc-cursor-companion" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><rect x="5" y="8" width="33" height="30" rx="9" fill="#e5effc" stroke="#b8d4f4"/><path d="M20 17Q14 13 9 16V31Q15 29 20 33Q25 29 31 31V16Q25 13 20 17V33" stroke="#174c80" strokeWidth="1.8" strokeLinejoin="round"/><circle cx="32" cy="29" r="9" fill="#fff" stroke="#1764c0" strokeWidth="2.6"/><path d="m38 36 6 6" stroke="#1764c0" strokeWidth="4" strokeLinecap="round"/><path d="m34 10 2-4 2 4 4 2-4 2-2 4-2-4-4-2z" fill="#1764c0"/></svg></div>}
    <button type="button" className="rc-cursor-toggle" aria-pressed={enabled} aria-label={enabled?'Turn off research cursor companion':'Turn on research cursor companion'} title={enabled?'Turn off research companion animation':'Turn on research companion animation'} onClick={()=>{const next=!enabled;setEnabled(next);try{localStorage.setItem('rc-cursor-enabled',String(next))}catch{}}}><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M12 5Q7 2 3 5v13q5-2 9 1 4-3 9-1V5q-4-3-9 0v14"/><path d="m8 8-2 4 4-1"/></svg><span>{enabled?'Companion on':'Companion off'}</span></button>
  </>;
}
