import GoogleSignInButton from "./GoogleSignInButton";
import AuthSubmitButton, { validEmail } from "./AuthSubmitButton";
import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";

export default function CreateYourAccountSection() {
  const page = usePage();
  const password = String(page.values.password ?? "");
  const ready = Boolean(page.values.fullName?.trim()) && validEmail(page.values.email) &&
    password.length >= 12 && new TextEncoder().encode(password).length <= 72 && /\S/.test(password) && password === page.values.confirmPassword && Boolean(page.values.terms);
  return (
    <div className="w-full max-w-[480px] mx-auto flex flex-col my-auto py-space-sm">
      <div className="mb-space-lg">
        <h2 className="font-headline-md text-headline-md font-bold text-on-surface">
          {"Create your account"}
        </h2>
        <p className="font-body-md text-body-md text-outline mt-1">
          {"Register with your email address."}
        </p>
      </div>
      <form
        className="flex flex-col gap-space-md"
        onSubmit={(event) => {
          event.preventDefault();
          page.submit();
        }}
      >
        <div className="flex flex-col gap-1">
          <label
            htmlFor="fullName"
            className="font-label-md text-label-md font-medium text-on-surface flex items-center justify-between"
          >
            <span>{"Full Name"}</span>
            <span className="text-error font-body-sm">{"*"}</span>
          </label>
          <div className="relative flex items-center">
            <Icon
              name="person"
              className="material-symbols-outlined absolute left-3 text-outline text-[20px] pointer-events-none"
            />
            <input
              id="fullName"
              data-rc-auth-valid={Boolean(page.values.fullName?.trim())}
              autoComplete="name"
              placeholder="Enter your full name"
              required
              type="text"
              className="w-full h-11 pl-10 pr-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/30 transition-all"
              value={page.values["fullName"] ?? ""}
              onChange={(event) =>
                page.setField("fullName", event.target.value)
              }
              name="fullName"
            />
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <label
            htmlFor="email"
            className="font-label-md text-label-md font-medium text-on-surface flex items-center justify-between"
          >
            <span>{"Email Address"}</span>
            <span className="text-error font-body-sm">{"*"}</span>
          </label>
          <div className="relative flex items-center">
            <Icon
              name="mail"
              className="material-symbols-outlined absolute left-3 text-outline text-[20px] pointer-events-none"
            />
            <input
              id="email"
              data-rc-auth-valid={validEmail(page.values.email)}
              autoComplete="email"
              placeholder="Enter your email address"
              required
              type="email"
              className="w-full h-11 pl-10 pr-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/30 transition-all"
              value={page.values["email"] ?? ""}
              onChange={(event) => page.setField("email", event.target.value)}
              name="email"
            />
          </div>

        </div>
        <div className="flex flex-col gap-1">
          <label
            htmlFor="password"
            className="font-label-md text-label-md font-medium text-on-surface flex items-center justify-between"
          >
            <span>{"Password"}</span>
            <span className="text-error font-body-sm">{"*"}</span>
          </label>
          <div className="relative flex items-center">
            <Icon
              name="lock"
              className="material-symbols-outlined absolute left-3 text-outline text-[20px] pointer-events-none"
            />
            <input
              id="password"
              data-rc-auth-valid={password.length >= 12}
              autoComplete="new-password"
              placeholder="Create a password"
              required
              className="w-full h-11 pl-10 pr-10 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/30 transition-all"
              type={page.visiblePasswords["password"] ? "text" : "password"}
              value={page.values["password"] ?? ""}
              onChange={(event) =>
                page.setField("password", event.target.value)
              }
              name="password"
            />
            <button
              aria-label="Toggle password visibility"
              className="absolute right-3 text-outline hover:text-on-surface focus:outline-none"
              type="button"
              onClick={() => page.togglePassword("password")}
            >
              <Icon
                name="visibility"
                className="material-symbols-outlined text-[20px]"
              />
            </button>
          </div>
          <span className="rc-password-rule">At least 12 characters.</span>
        </div>
        <div className="flex flex-col gap-1">
          <label
            htmlFor="confirmPassword"
            className="font-label-md text-label-md font-medium text-on-surface flex items-center justify-between"
          >
            <span>{"Confirm Password"}</span>
            <span className="text-error font-body-sm">{"*"}</span>
          </label>
          <div className="relative flex items-center">
            <Icon
              name="lock_clock"
              className="material-symbols-outlined absolute left-3 text-outline text-[20px] pointer-events-none"
            />
            <input
              id="confirmPassword"
              data-rc-auth-valid={password.length >= 12 && new TextEncoder().encode(password).length <= 72 && /\S/.test(password) && password === page.values.confirmPassword}
              autoComplete="new-password"
              placeholder="Re-enter your password"
              required
              className="w-full h-11 pl-10 pr-10 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/30 transition-all"
              type={
                page.visiblePasswords["confirmPassword"] ? "text" : "password"
              }
              value={page.values["confirmPassword"] ?? ""}
              onChange={(event) =>
                page.setField("confirmPassword", event.target.value)
              }
              name="confirmPassword"
            />
            <button
              aria-label="Toggle password visibility"
              className="absolute right-3 text-outline hover:text-on-surface focus:outline-none"
              type="button"
              onClick={() => page.togglePassword("confirmPassword")}
            >
              <Icon
                name="visibility"
                className="material-symbols-outlined text-[20px]"
              />
            </button>
          </div>
        </div>
        <div className="flex items-start gap-2.5 pt-1">
          <input
            id="terms"
            required
            type="checkbox"
            className="w-4 h-4 mt-0.5 rounded text-secondary focus:ring-secondary/30 focus:ring-offset-0 cursor-pointer"
            checked={Boolean(page.values["terms"])}
            onChange={(event) => page.setField("terms", event.target.checked)}
            name="terms"
          />
          <label
            htmlFor="terms"
            className="font-body-sm text-body-sm text-on-surface cursor-pointer select-none"
          >
            I understand that Research Companion stores my account details and saved preferences.
          </label>
        </div>
        <AuthSubmitButton ready={ready} busy={page.busy} label="Create Account" busyLabel="Creating account…" />
      </form>
      <GoogleSignInButton mode="signup"/>
      <div className="w-full text-center mt-space-lg pt-space-sm">
        <p className="font-body-sm text-body-sm text-outline">
          {" Already have an account? "}
          <Link
            to="/login"
            className="text-secondary font-semibold hover:underline"
          >
            {"Log In"}
          </Link>
        </p>
      </div>
    </div>
  );
}
