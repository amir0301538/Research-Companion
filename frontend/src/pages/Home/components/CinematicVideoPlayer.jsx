import { useRef, useState } from "react";
import "./cinematic-video-player.css";

export default function CinematicVideoPlayer() {
  const video = useRef(null);
  const [playing,setPlaying] = useState(false);
  const [started,setStarted] = useState(false);
  const [ended,setEnded] = useState(false);
  const [error,setError] = useState("");
  async function toggle() {
    const player=video.current;
    if (!player) return;
    if (!player.paused && !player.ended) {player.pause();return;}
    try {
      if (player.ended) player.currentTime=0;
      await player.play();
      setError("");
    } catch {setError("Press play in the video controls to retry.");}
  }
  return (
    <div className="rc-cinema-player" data-playing={playing}>
      <video
        ref={video}
        controls
        playsInline
        preload="none"
        poster="/landing/rc-cinematic-thumbnail.jpg?v=full-menu-90"
        src="/landing/rc-cinematic.mp4?v=full-menu-90"
        aria-label="Research Companion official product walkthrough and team introduction"
        onPlay={()=>{setPlaying(true);setStarted(true);setEnded(false);setError("");}}
        onPause={()=>setPlaying(false)}
        onEnded={()=>{setPlaying(false);setEnded(true);}}
        onError={()=>setError("The video could not load. Please refresh and try again.")}
      >
        Your browser does not support video playback.
      </video>
      {!started && <span className="rc-cinema-duration">1:30</span>}
      {!playing && <button type="button" className="rc-cinema-toggle" onClick={toggle} aria-label={ended?"Replay video":"Play video"} title={ended?"Replay":"Play"}>
        <span aria-hidden="true" className="rc-cinema-play-icon" />
      </button>}
      {error && <span role="alert" className="rc-cinema-error">{error}</span>}
    </div>
  );
}
