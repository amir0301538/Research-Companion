import { useEffect, useRef, useState } from "react";
import "./OtpCodeInput.css";

const LENGTH = 8;

export default function OtpCodeInput({ value, onChange, disabled, rejecting, focusVersion }) {
  const input = useRef(null);
  const cells = useRef(null);
  const [focused, setFocused] = useState(false);
  const [caret, setCaret] = useState(0);
  const active = Math.min(caret, LENGTH - 1);
  // The real input remains accessible and supports native editing and SMS/email autofill.
  useEffect(() => {
    if (!disabled && !rejecting) input.current?.focus({ preventScroll: true });
    // Focus only on initial mount or when retrying/resetting the code.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusVersion]);

  function syncCaret(event) {
    setCaret(event.currentTarget.selectionStart ?? value.length);
  }

  function selectCell(event) {
    if (disabled || rejecting || !cells.current || event.detail === 0) return;
    const boxes = Array.from(cells.current.children);
    const index = boxes.findIndex(box => event.clientX <= box.getBoundingClientRect().right);
    const next = Math.min(index < 0 ? LENGTH : index, value.length);
    event.currentTarget.setSelectionRange(next, next);
    setCaret(next);
  }

  function change(event) {
    const raw = event.currentTarget.value;
    const digits = raw.replace(/[^0-9]/g, "").slice(0, LENGTH);
    const position = Math.min(raw.slice(0, event.currentTarget.selectionStart ?? raw.length).replace(/[^0-9]/g, "").length, digits.length);
    onChange(digits);
    setCaret(position);
    if (raw !== digits) {
      const target = event.currentTarget;
      target.value = digits;
      target.setSelectionRange(position, position);
    }
  }

  function paste(event) {
    const text = event.clipboardData.getData("text");
    const digits = text.replace(/[^0-9]/g, "").slice(0, LENGTH);
    if (!digits) { event.preventDefault(); return; }
    event.preventDefault();
    const target = event.currentTarget;
    const start = target.selectionStart ?? value.length;
    const end = target.selectionEnd ?? start;
    const next = digits.length === LENGTH ? digits : (value.slice(0, start) + digits + value.slice(end)).slice(0, LENGTH);
    const position = digits.length === LENGTH ? LENGTH : Math.min(start + digits.length, next.length);
    onChange(next);
    setCaret(position);
    requestAnimationFrame(() => target.setSelectionRange(position, position));
  }

  return (
    <div className="rc-otp-field" data-falling={rejecting} data-complete={value.length === LENGTH}
      data-focused={focused} data-disabled={disabled}>
      <div className="rc-otp-cells" ref={cells} aria-hidden="true">
        {Array.from({length: LENGTH}, (_, index) => (
          <span className="rc-otp-tile" key={index}
            data-active={focused && !rejecting && active === index}
            data-filled={Boolean(value[index])}
            style={{"--otp-delay": `${index * 68}ms`, "--otp-index": index}}>
            <span className="rc-otp-digit" key={value[index] || "empty"}>{value[index] || ""}</span>
            {!value[index] && focused && active === index && !rejecting && <span className="rc-otp-caret"/>}
          </span>
        ))}
      </div>
      <input id="rc-reset-code" ref={input} className="rc-otp-native" type="text"
        inputMode="numeric" autoComplete="one-time-code" autoCapitalize="off" spellCheck={false}
        minLength={LENGTH} maxLength={LENGTH} pattern="[0-9]{8}" required
        aria-invalid={rejecting || undefined} disabled={disabled || rejecting}
        value={value} onChange={change} onPaste={paste} onFocus={e => {setFocused(true);syncCaret(e);}}
        onBlur={() => setFocused(false)} onSelect={syncCaret} onKeyUp={syncCaret} onClick={selectCell}/>
    </div>
  );
}
