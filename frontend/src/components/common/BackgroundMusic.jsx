import { useEffect, useSyncExternalStore } from 'react';
let audio, playing=false, wants=true, initialized=false;
const listeners=new Set();
function publish(){playing=Boolean(audio&&!audio.paused);listeners.forEach(fn=>fn());}
function subscribe(fn){listeners.add(fn);return()=>listeners.delete(fn)}
function snapshot(){return playing}
function remember(value){wants=value;try{sessionStorage.setItem('rc-music-intent',value?'play':'pause')}catch{}}
function start(){if(wants&&audio)audio.play().catch(()=>{});}
export function BackgroundMusic(){useEffect(()=>{if(!initialized){initialized=true;try{wants=sessionStorage.getItem('rc-music-intent')!=='pause'}catch{};audio=new Audio('/landing/ambient-v3.wav');audio.loop=true;audio.volume=.13;audio.addEventListener('play',publish);audio.addEventListener('pause',publish);start();}function unlock(e){if(e.target?.closest?.('.rc-music'))return;if(wants&&audio.paused)start();}document.addEventListener('pointerdown',unlock);document.addEventListener('keydown',unlock);return()=>{document.removeEventListener('pointerdown',unlock);document.removeEventListener('keydown',unlock)}},[]);return null;}
export function useBackgroundMusic(){const isPlaying=useSyncExternalStore(subscribe,snapshot,snapshot);return {playing:isPlaying,toggle(){if(!audio)return;if(!audio.paused){remember(false);audio.pause()}else{remember(true);start()}}};}
