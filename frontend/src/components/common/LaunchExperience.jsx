import {useEffect,useState} from 'react';
import {useCrystalTheme} from './CrystalUI';

const launchDuration=3200;
const introText='Welcome to Research Companion, a recommender system for novice research scholars. Discover, connect, and explore your research journey.';

function playLaunchChime(){
  const Context=window.AudioContext||window.webkitAudioContext;
  if(!Context)return null;
  const ctx=new Context();
  const now=ctx.currentTime;
  const master=ctx.createGain();
  master.gain.value=0.30;
  master.connect(ctx.destination);
  [[392,0],[523.25,0.12],[659.25,0.24]].forEach(([frequency,offset],index)=>{
    const osc=ctx.createOscillator();
    const gain=ctx.createGain();
    osc.type='triangle';
    osc.frequency.setValueAtTime(frequency,now+offset);
    gain.gain.setValueAtTime(0.0001,now+offset);
    gain.gain.exponentialRampToValueAtTime(index===2?0.085:0.06,now+offset+0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001,now+offset+0.38);
    osc.connect(gain);
    gain.connect(master);
    osc.start(now+offset);
    osc.stop(now+offset+0.45);
  });
  return ctx;
}

function pickNarrationVoice(voices){
  const english=voices.filter(voice=>/en/i.test(voice.lang||'')||/english/i.test(voice.name||''));
  const pool=english.length?english:voices;
  const maleLike=pool.find(voice=>/\bmale\b|david|guy|mark|james|daniel|thomas|alex|ryan|andrew|christopher|matthew|george|jon/i.test(voice.name||''));
  return maleLike||pool[0]||null;
}

function useLaunchAudio(){
  useEffect(()=>{
    const synth=window.speechSynthesis;
    let disposed=false, voiceStarted=false, current=null, audioContext=null, chimeStarted=false;
    const events=['pointerdown','keydown','touchend'];
    function detach(){events.forEach(event=>window.removeEventListener(event,onGesture,true));}
    function maybeDetach(){if(voiceStarted&&chimeStarted)detach();}
    function tryChime(){
      if(disposed||chimeStarted)return;
      try{
        if(!audioContext)audioContext=playLaunchChime();
        if(!audioContext){chimeStarted=true;maybeDetach();return;}
        if(audioContext.state==='running'){chimeStarted=true;maybeDetach();return;}
        // A suspended context must be resumed during a trusted interaction.
        audioContext.resume().then(()=>{if(!disposed){chimeStarted=true;maybeDetach();}}).catch(()=>{});
      }catch{}
    }
    function tryVoice(gesture=false){
      if(disposed||voiceStarted)return;
      if(!synth||!window.SpeechSynthesisUtterance){voiceStarted=true;maybeDetach();return;}
      if(current&&!gesture)return;
      // If the automatic attempt was blocked or queued, retry within the click.
      if(current){current.onstart=null;current.onerror=null;current.onend=null;synth.cancel();current=null;}
      const utterance=new SpeechSynthesisUtterance(introText);
      current=utterance;
      const voice=pickNarrationVoice(synth.getVoices());
      if(voice)utterance.voice=voice;
      utterance.lang=voice?.lang||'en-US';utterance.rate=1.03;utterance.pitch=.9;utterance.volume=1;
      utterance.onstart=()=>{if(!disposed&&current===utterance){voiceStarted=true;maybeDetach();}};
      utterance.onend=()=>{if(!disposed&&current===utterance){voiceStarted=true;current=null;maybeDetach();}};
      utterance.onerror=()=>{if(!disposed&&current===utterance)current=null;};
      try{synth.speak(utterance);}catch{current=null;}
    }
    function onGesture(){tryChime();tryVoice(true);}
    events.forEach(event=>window.addEventListener(event,onGesture,true));
    // New document = new attempt, including every refresh. No storage flag.
    // Scheduling after mount also avoids StrictMode's development-only trial effect.
    const timer=window.setTimeout(()=>{tryChime();tryVoice();},0);
    const onVoices=()=>{if(!current&&!voiceStarted)tryVoice();};
    synth?.addEventListener?.('voiceschanged',onVoices);
    return ()=>{
      disposed=true;clearTimeout(timer);detach();synth?.removeEventListener?.('voiceschanged',onVoices);
      if(current){current.onstart=null;current.onerror=null;current.onend=null;synth?.cancel();}
      if(audioContext&&audioContext.state!=='closed')audioContext.close().catch(()=>{});
    };
  },[]);
}

export default function LaunchExperience(){
  const {iconSrc,theme}=useCrystalTheme();
  const [visible,setVisible]=useState(true);
  const [leaving,setLeaving]=useState(false);
  const [progress,setProgress]=useState(0);
  useLaunchAudio();
  useEffect(()=>{
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration=reduced?650:launchDuration;
    const start=performance.now();
    let frame;
    const tick=now=>{
      const next=Math.min(100,Math.floor((now-start)/duration*100));
      setProgress(next);
      if(next<100)frame=requestAnimationFrame(tick);
    };
    document.documentElement.classList.add('rc-launch-active');
    frame=requestAnimationFrame(tick);
    const exit=setTimeout(()=>{setProgress(100);setLeaving(true)},duration);
    const hide=setTimeout(()=>{setVisible(false);document.documentElement.classList.remove('rc-launch-active')},duration+(reduced?0:420));
    return ()=>{cancelAnimationFrame(frame);clearTimeout(exit);clearTimeout(hide);document.documentElement.classList.remove('rc-launch-active')};
  },[]);
  if(!visible)return null;
  return <div className={`rc-cinematic-launch ${'is-'+theme} ${leaving?'is-leaving':''}`} role="status" aria-live="off" aria-label="Research Companion is opening">
    <div className="rc-launch-grid" aria-hidden="true"/>
    <div className="rc-launch-halo" aria-hidden="true"/>
    <svg className="rc-launch-network" viewBox="0 0 1000 650" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {Array.from({length:22},(_,i)=>{const x=25+(i*163)%950,y=28+(i*103)%594;const nx=25+((i+3)*163)%950,ny=28+((i+3)*103)%594;return <g key={i} style={{'--delay':`${i*.09}s`}}><path d={`M${x} ${y}L${nx} ${ny}`}/><circle cx={x} cy={y} r={i%4===0?3.5:1.8}/></g>})}
    </svg>
    <div className="rc-cinematic-content">
      <div className="rc-cinematic-emblem" aria-hidden="true">
        <div className="rc-cinematic-ring ring-one"/><div className="rc-cinematic-ring ring-two"/><div className="rc-cinematic-ring ring-three"/>
        <div className="rc-cinematic-radar"/><div className="rc-cinematic-orbit"><i/></div><div className="rc-cinematic-orbit orbit-reverse"><i/></div>
        <div className="rc-cinematic-logo"><img src={iconSrc} alt=""/></div>
        {Array.from({length:12},(_,i)=><span className="rc-cinematic-tick" key={i} style={{'--angle':`${i*30}deg`}}/>) }
      </div>
      <div className="rc-cinematic-title"><span className="rc-cinematic-kicker"><i/> YOUR RESEARCH JOURNEY STARTS HERE</span><h1>Research <span>Companion</span></h1><p>A recommender system for novice research scholars.</p></div>
      <div className="rc-cinematic-meter"><div className="rc-cinematic-meter-label"><span>{progress<35?'Initializing workspace':progress<70?'Preparing research discovery':progress<100?'Opening your companion':'Ready'}</span><strong>{progress}%</strong></div><div className="rc-cinematic-track"><span style={{width:`${progress}%`}}/></div></div>
      <div className="rc-cinematic-footer">DISCOVER <b>·</b> CONNECT <b>·</b> RESEARCH</div>
      <span className="sr-only">{introText}</span>
    </div>
  </div>;
}
