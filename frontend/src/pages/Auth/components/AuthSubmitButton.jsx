import { useEffect, useRef, useState } from "react";
import Icon from "../../../components/common/Icon";

export function validEmail(value) {
  return /^\S+@\S+\.\S+$/.test(String(value ?? "").trim());
}

export default function AuthSubmitButton({ ready, busy, label, busyLabel }) {
  const [offset, setOffset] = useState(0);
  const last = useRef(-Infinity);
  const button = useRef(null);
  useEffect(() => { setOffset(0); last.current = -Infinity; }, [ready, busy]);
  function dodge(event) {
    if (ready || busy || event.pointerType !== "mouse" || button.current === document.activeElement ||
        window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 480px)").matches ||
        performance.now() - last.current < 260) return;
    const rect = button.current.getBoundingClientRect();
    if (event.clientX < rect.left - 8 || event.clientX > rect.right + 8 ||
        event.clientY < rect.top - 8 || event.clientY > rect.bottom + 8) return;
    last.current = performance.now();
    setOffset(previous => previous === 0 ? (event.clientX < rect.left + rect.width / 2 ? 1 : -1) : -previous);
  }
  return <div className="rc-auth-submit-area" data-ready={ready || busy}>
    <div className="rc-auth-submit-track" onPointerMove={dodge} onPointerLeave={() => setOffset(0)}>
      <button ref={button} type="submit" className="rc-auth-playful-submit" disabled={busy}
        style={{"--rc-dodge": `${offset * 58}%`}} onPointerEnter={dodge} onFocus={() => setOffset(0)}>
        <span>{busy ? busyLabel : label}</span><Icon name={busy ? "progress_activity" : "arrow_forward"}/>
      </button>
    </div>
  </div>;
}
