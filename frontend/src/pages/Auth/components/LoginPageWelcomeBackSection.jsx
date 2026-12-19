import GoogleSignInButton from "./GoogleSignInButton";
import "./PasswordRejection.css";
import ForgotPasswordDialog from "./ForgotPasswordDialog";
import { useState } from "react";
import AuthSubmitButton, { validEmail } from "./AuthSubmitButton";
import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";

export default function WelcomeBackSection() {
  const page = usePage();
  const ready = validEmail(page.values["scholar-email"]) && Boolean(page.values["scholar-password"]);
  const [resetEmail, setResetEmail] = useState(null);
  function openRecovery() {
    const email = String(page.values["scholar-email"] ?? "").trim().toLowerCase();
    if (!validEmail(email)) {
      const input = document.getElementById("scholar-email");
      if (input) { input.focus(); input.setCustomValidity("Enter your registered email address first."); input.reportValidity(); input.setCustomValidity(""); }
      return;
    }
    setResetEmail(email);
  }
  const [finishedRejection, setFinishedRejection] = useState(0);
  const rolling = page.loginRejection > 0 && page.loginRejection !== finishedRejection;
  return (
    <div className="w-full max-w-[440px] mx-auto my-auto py-space-md">
      <div className="mb-space-xl text-left">
        <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">
          {"Welcome back"}
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant mt-1">
          {"Sign in to your account."}
        </p>
      </div>
      <form
        className="space-y-space-lg"
        onSubmit={(event) => {
          event.preventDefault();
          page.submit();
        }}
      >
        <div className="space-y-1.5 text-left">
          <label
            htmlFor="scholar-email"
            className="block font-label-md text-label-md text-on-surface font-semibold"
          >
            {" Email Address "}
            <span className="text-error">{"*"}</span>
          </label>
          <div className="relative flex items-center">
            <Icon
              name="mail"
              className="material-symbols-outlined absolute left-3.5 text-on-surface-variant pointer-events-none text-[20px]"
            />
            <input
              id="scholar-email"
              data-rc-auth-valid={validEmail(page.values["scholar-email"])}
              autoComplete="email"
              placeholder="Enter your email address"
              required
              type="email"
              className="w-full h-11 pl-11 pr-4 bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:shadow-[0_0_0_2px_rgba(0,81,213,0.35)] transition-all"
              value={page.values["scholar-email"] ?? ""}
              onChange={(event) =>
                page.setField("scholar-email", event.target.value)
              }
              name="scholar-email"
            />
          </div>

        </div>
        <div className="space-y-1.5 text-left">
          <label
            htmlFor="scholar-password"
            className="block font-label-md text-label-md text-on-surface font-semibold"
          >
            {" Password "}
            <span className="text-error">{"*"}</span>
          </label>
          <div className={`relative flex items-center rc-password-field${page.loginRejection ? " rc-password-rejected" : ""}${rolling ? " rc-password-rolling" : ""}`}>
            <Icon
              name="lock"
              className="material-symbols-outlined absolute left-3.5 text-on-surface-variant pointer-events-none text-[20px]"
            />
            <input
              id="scholar-password"
              data-rc-auth-valid={!page.loginRejection && Boolean(page.values["scholar-password"])}
              aria-invalid={Boolean(page.loginRejection)}
              aria-describedby={page.loginError ? "rc-login-error" : undefined}
              autoComplete="current-password"
              placeholder="Enter your password"
              required
              className="w-full h-11 pl-11 pr-11 bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:shadow-[0_0_0_2px_rgba(0,81,213,0.35)] transition-all"
              type={
                page.visiblePasswords["scholar-password"] ? "text" : "password"
              }
              value={page.values["scholar-password"] ?? ""}
              onChange={(event) =>
                page.setField("scholar-password", event.target.value)
              }
              name="scholar-password"
            />
            <button
              aria-label="Toggle password visibility"
              id="toggle-password-visibility"
              className="absolute right-3 text-on-surface-variant hover:text-on-surface transition-colors p-1"
              type="button"
              onClick={() => page.togglePassword("scholar-password")}
            >
              <Icon
                name="visibility"
                id="visibility-icon"
                className="material-symbols-outlined text-[20px]"
              />
            </button>
            {rolling && (
              <div key={page.loginRejection} className="rc-password-break" aria-hidden="true"
                onAnimationEnd={(event) => {
                  if (event.target === event.currentTarget) setFinishedRejection(page.loginRejection);
                }}>
                <div className="rc-password-hinge">
                  {Array.from({length: 10}, (_, i) => (
                    <span key={i} className="rc-password-ball" style={{
                      "--ball-x": `${i * 11}px`,
                      "--roll-time": `${920 - i * 38}ms`,
                      "--drop-x": `${12 + (i % 4) * 6}px`,
                      "--drop-y": `${98 + (i % 3) * 8}px`,
                    }} />
                  ))}
                </div>
              </div>
            )}
          </div>
          {page.loginError && (
            <p id="rc-login-error" className="rc-login-error" role="alert">
              <Icon name="error_outline" />
              <span>{page.loginError}</span>
            </p>
          )}
        </div>
        <div className="flex items-center justify-end pt-0.5">

          <button
            type="button"
            className="font-label-md text-label-md text-secondary hover:text-on-secondary-fixed transition-colors underline-offset-4 hover:underline"
            onClick={openRecovery}
          >
            {" Forgot password? "}
          </button>
        </div>
        <AuthSubmitButton ready={ready} busy={page.busy} label="Log In" busyLabel="Signing in…" />
      </form>
      <GoogleSignInButton mode="login"/>
      <div className="mt-space-xl text-center space-y-space-md">
        <p className="font-body-md text-body-md text-on-surface-variant">
          {" Don't have an account? "}
          <Link to="/register" className="font-label-md text-label-md text-secondary hover:text-on-secondary-fixed font-semibold underline-offset-4 hover:underline ml-1">Create an account</Link>
        </p>
        <Link to="/admin/login" className="rc-auth-admin-link"><Icon name="admin_panel_settings"/> Admin portal</Link>
      </div>
      {resetEmail && <ForgotPasswordDialog initialEmail={resetEmail} onClose={() => setResetEmail(null)} onReset={(email) => { page.setField("scholar-email", email); page.setField("scholar-password", ""); }} />}
    </div>
  );
}
