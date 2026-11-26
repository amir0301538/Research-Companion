import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";

export default function WelcomeBackSection() {
  const page = usePage();
  return (
    <div className="w-full max-w-[440px] mx-auto my-auto py-space-md">
      <div className="mb-space-xl text-left">
        <div className="inline-flex items-center gap-space-xs px-2.5 py-1 rounded-full bg-surface-container-low text-secondary font-label-sm text-label-sm mb-space-sm">
          <Icon
            name="lock_open"
            className="material-symbols-outlined text-[14px]"
          />
          <span>{"Institutional Access Ready"}</span>
        </div>
        <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">
          {"Welcome Back"}
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant mt-1">
          {"Log in to continue your research journey."}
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
              name="email"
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
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {"Use your affiliated university or laboratory email address."}
          </p>
        </div>
        <div className="space-y-1.5 text-left">
          <label
            htmlFor="scholar-password"
            className="block font-label-md text-label-md text-on-surface font-semibold"
          >
            {" Password "}
            <span className="text-error">{"*"}</span>
          </label>
          <div className="relative flex items-center">
            <Icon
              name="lock"
              className="material-symbols-outlined absolute left-3.5 text-on-surface-variant pointer-events-none text-[20px]"
            />
            <input
              id="scholar-password"
              name="password"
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
          </div>
        </div>
        <div className="flex items-center justify-between pt-0.5">
          <label className="flex items-center gap-space-xs cursor-pointer select-none">
            <input
              name="remember"
              type="checkbox"
              className="w-4 h-4 rounded text-secondary bg-surface-container-low focus:ring-secondary focus:ring-offset-0 cursor-pointer accent-secondary"
              checked={Boolean(page.values["field-1"])}
              onChange={(event) =>
                page.setField("field-1", event.target.checked)
              }
              aria-label="Field 1"
              name="field-1"
            />
            <span className="font-body-sm text-body-sm text-on-surface">
              {"Remember me for 30 days"}
            </span>
          </label>
          <button
            type="button"
            className="font-label-md text-label-md text-secondary hover:text-on-secondary-fixed transition-colors underline-offset-4 hover:underline"
            onClick={() => page.act("explain", { label: "Forgot password?" })}
          >
            {" Forgot password? "}
          </button>
        </div>
        <button
          className="w-full h-12 bg-secondary hover:bg-secondary-container text-on-secondary rounded-lg font-title-md text-title-md flex items-center justify-center gap-space-sm shadow-md transition-all active:scale-[0.99] focus:outline-none focus:shadow-[0_0_0_3px_rgba(49,107,243,0.4)]"
          type="button"
          onClick={() => page.act("authenticate")}
        >
          <span>{"Log In"}</span>
          <Icon
            name="arrow_forward"
            className="material-symbols-outlined text-[20px]"
          />
        </button>
      </form>
      <div className="mt-space-xl text-center space-y-space-md">
        <p className="font-body-md text-body-md text-on-surface-variant">
          {" Don't have an account? "}
          <button
            type="button"
            className="font-label-md text-label-md text-secondary hover:text-on-secondary-fixed font-semibold underline-offset-4 hover:underline ml-1"
            onClick={() => page.act("demo", { label: "Create an account" })}
          >
            {" Create an account "}
          </button>
        </p>
        <div className="pt-space-md bg-surface-container-low/60 rounded-lg p-space-sm flex items-center justify-center gap-space-xs">
          <Icon
            name="verified_user"
            className="material-symbols-outlined text-outline text-[18px]"
          />
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {"Are you an administrator?"}
          </span>
          <Link
            to="/admin/login"
            className="font-label-sm text-label-sm text-on-surface font-semibold underline-offset-2 hover:underline ml-0.5"
          >
            {" Admin Portal "}
          </Link>
        </div>
      </div>
    </div>
  );
}
