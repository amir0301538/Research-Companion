import { useEffect, useRef, useState } from "react";
import Icon from "../../../components/common/Icon";
import { api } from "../../../services/api";
import { validEmail } from "./AuthSubmitButton";
import OtpCodeInput from "./OtpCodeInput";

export default function ForgotPasswordDialog({ initialEmail, onClose, onReset }) {
  const dialog = useRef(null);
  const email = String(initialEmail || "").trim().toLowerCase();
  const [challengeId, setChallengeId] = useState("");
  const [step, setStep] = useState("email");
  const [code, setCode] = useState("");
  const [falling, setFalling] = useState(false);
  const [focusVersion, setFocusVersion] = useState(0);
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [visible, setVisible] = useState(false);
  const [wait, setWait] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => { dialog.current.showModal(); }, []);
  useEffect(() => { if (wait > 0) { const t=setTimeout(()=>setWait(w=>Math.max(0,w-1)),1000); return ()=>clearTimeout(t); } }, [wait]);
  useEffect(() => {
    if (!falling) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => { setCode(""); setFalling(false); setFocusVersion(n => n+1); }, reduced ? 0 : 1190);
    return () => clearTimeout(t);
  }, [falling]);
  function message(err, reset) {
    const status = err.response?.status;
    const code = err.response?.data?.code;
    if (status === 429) return "Too many requests. Please wait and try again.";
    if (status === 404 || status === 405 || code === "RECOVERY_ROUTE_UNAVAILABLE")
      return "Password recovery service is not updated. Restart the updated backend.";
    if (code === "RECOVERY_MAIL_CONFIG")
      return "Email service is not configured. Ask the administrator to check SMTP.";
    if (code === "WRITES_DISABLED")
      return "Account changes are currently disabled.";
    if (status === 504 || err.code === "ECONNABORTED")
      return "The server took too long to respond. Please try again.";
    if (status === 503 || status >= 500)
      return "Password recovery is temporarily unavailable. Please try again later.";
    if (!err.response) return "Could not connect to the server. Please try again.";
    if (status === 400 && !reset) return "Check the email address and try again.";
    return reset ? "Invalid or expired code. Check the code or request a new one." : "Unable to request a code. Please try again.";
  }
  async function send(event) {
    event?.preventDefault();
    if(busy || falling || wait || !validEmail(email)) return;
    setError(""); setBusy(true);
    try {
      const normalized=email.trim().toLowerCase();
      const { data } = await api.post("/auth/forgot-password",{email:normalized},{timeout:25000});
      if (!/^[a-f0-9]{32}$/.test(data?.challengeId || "")) { setError("Password recovery service is not updated. Restart the updated backend."); return; }
      setChallengeId(data.challengeId); setCode(""); setFalling(false); setStep("code"); setWait(60); setFocusVersion(n=>n+1);
    } catch(err) {setError(message(err,false));} finally {setBusy(false);}
  }
  async function reset(event) {
    event.preventDefault();
    if(busy || falling) return;
    setError("");
    if(!challengeId) return setError("Request a new code first.");
    if(!/^\d{8}$/.test(code)) return setError("Enter the 8-digit code.");
    if(password.length < 12 || !/\S/.test(password) || new TextEncoder().encode(password).length > 72) return setError("Use at least 12 characters and no more than 72 UTF-8 bytes.");
    if(password !== confirmation) return setError("Passwords do not match.");
    setBusy(true);
    try {
      await api.post("/auth/reset-password",{email,challengeId,code,password,confirmPassword:confirmation});
      setChallengeId("");setCode("");setPassword("");setConfirmation("");setStep("done");onReset(email);
    } catch(err) {
      setError(message(err,true));
      // Never simulate a rejection: only the real reset endpoint can reject a complete code.
      if (err.response?.status === 400) setFalling(true);
    } finally {setBusy(false);}
  }
  return <dialog ref={dialog} className="rc-reset-dialog" onCancel={e=>{e.preventDefault();if(!busy)onClose();}} aria-labelledby="rc-reset-heading">
    <button type="button" className="rc-reset-close" onClick={onClose} disabled={busy} aria-label="Close password reset"><Icon name="close"/></button>
    <div className="rc-reset-icon" data-reset-complete={step==="done"}><Icon name={step==="done"?"check_circle":step==="email"?"lock_reset":"mark_email_read"}/></div>
    <h2 id="rc-reset-heading">{step==="done"?"Password updated":step==="email"?"Forgot your password?":"Reset your password"}</h2>
    {step==="done" ? <><p>Your password has been reset. Sign in with your new password.</p><button type="button" className="rc-reset-primary" onClick={onClose}>Back to login</button></> :
    <form onSubmit={step==="email"?send:reset} key={step}>
      {step==="email"? <><p>A reset code can only be sent to this account’s registered email address.</p><label htmlFor="rc-reset-email">Email address</label><input id="rc-reset-email" type="email" autoComplete="email" value={email} readOnly required aria-readonly="true"/></> :
      <><p>If an account exists, a code will be sent to <strong>{email}</strong>. Check your inbox and spam folder.</p>
      <label htmlFor="rc-reset-code">8-digit email code</label>
      <OtpCodeInput value={code} onChange={value=>{setCode(value);if(error)setError("");}} disabled={busy} rejecting={falling} focusVersion={focusVersion}/>
      <label htmlFor="rc-reset-new">New password</label><div className="rc-reset-password"><input id="rc-reset-new" autoComplete="new-password" type={visible?"text":"password"} minLength={12} maxLength={72} required value={password} onChange={e=>setPassword(e.target.value)}/><button type="button" onClick={()=>setVisible(v=>!v)} aria-label={visible?"Hide password":"Show password"}><Icon name={visible?"visibility_off":"visibility"}/></button></div>
      <label htmlFor="rc-reset-confirm">Confirm password</label><input id="rc-reset-confirm" autoComplete="new-password" type={visible?"text":"password"} minLength={12} maxLength={72} required value={confirmation} onChange={e=>setConfirmation(e.target.value)}/><small>At least 12 characters. Code expires after 10 minutes.</small></>}
      {error&&<p className="rc-reset-error" role="alert">{error}</p>}
      <button className="rc-reset-primary" type="submit" disabled={busy || falling || !validEmail(email) || (step==="email"&&wait>0)}>{busy?"Please wait…":step==="email"?(wait?"Try again in "+wait+"s":"Send code"):"Reset password"}<Icon name="arrow_forward"/></button>
      {step==="code"&&<div className="rc-reset-actions"><button type="button" disabled={busy} onClick={onClose}>Back to login</button><button type="button" disabled={busy||falling||wait>0} onClick={send}>{wait?"Resend in "+wait+"s":"Resend code"}</button></div>}
    </form>}
  </dialog>;
}
