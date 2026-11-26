import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";

export default function CreateYourAccountSection() {
  const page = usePage();
  return (
    <div className="w-full max-w-[480px] mx-auto flex flex-col my-auto py-space-sm">
      <div className="mb-space-lg">
        <h2 className="font-headline-md text-headline-md font-bold text-on-surface">
          {"Create Your Account"}
        </h2>
        <p className="font-body-md text-body-md text-outline mt-1">
          {"Join Research Companion and begin exploring academic research."}
        </p>
      </div>
      <div className="flex items-center w-full mb-space-xl bg-surface-container-low rounded-lg p-space-xs">
        <div className="flex-1 flex items-center gap-space-xs px-space-sm py-1.5 rounded bg-surface-container-lowest shadow-sm">
          <div className="w-6 h-6 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-label-sm text-label-sm font-bold">
            {" 1 "}
          </div>
          <div className="flex flex-col">
            <span className="font-label-sm text-label-sm font-semibold text-on-surface leading-tight">
              {"Account Details"}
            </span>
            <span className="font-body-sm text-[10px] text-secondary font-medium leading-none">
              {"In Progress"}
            </span>
          </div>
        </div>
        <div className="w-4 flex justify-center text-outline-variant">
          <Icon
            name="chevron_right"
            className="material-symbols-outlined text-[16px]"
          />
        </div>
        <div className="flex-1 flex items-center gap-space-xs px-space-sm py-1.5 opacity-60">
          <div className="w-6 h-6 rounded-full bg-surface-variant text-on-surface-variant flex items-center justify-center font-label-sm text-label-sm font-semibold">
            {" 2 "}
          </div>
          <div className="flex flex-col">
            <span className="font-label-sm text-label-sm font-medium text-on-surface leading-tight">
              {"Research Interests"}
            </span>
            <span className="font-body-sm text-[10px] text-outline leading-none">
              {"Next Step"}
            </span>
          </div>
        </div>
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
              placeholder="Enter your full name"
              required
              type="text"
              className="w-full h-11 pl-10 pr-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/30 transition-all"
              value={page.values["fullName"] ?? "Research Scholar"}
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
              placeholder="Enter your email address"
              required
              type="email"
              className="w-full h-11 pl-10 pr-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/30 transition-all"
              value={page.values["email"] ?? ""}
              onChange={(event) => page.setField("email", event.target.value)}
              name="email"
            />
          </div>
          <span className="font-body-sm text-body-sm text-outline mt-0.5">
            {
              "Use an email address you can access. Institutional emails preferred."
            }
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <label
            htmlFor="university"
            className="font-label-md text-label-md font-medium text-on-surface flex items-center justify-between"
          >
            <span>{"University or Institution"}</span>
            <span className="text-outline font-label-sm text-label-sm font-normal">
              {"Optional"}
            </span>
          </label>
          <div className="relative flex items-center">
            <Icon
              name="account_balance"
              className="material-symbols-outlined absolute left-3 text-outline text-[20px] pointer-events-none"
            />
            <select
              id="university"
              className="w-full h-11 pl-10 pr-10 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md appearance-none focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/30 transition-all cursor-pointer"
              value={page.values["university"] ?? ""}
              onChange={(event) =>
                page.setField("university", event.target.value)
              }
              name="university"
            >
              <option disabled value="">
                {"Select your university"}
              </option>
              <option value="hamdard">{"Hamdard University"}</option>
              <option value="riphah">
                {"Riphah International University"}
              </option>
              <option value="nust">
                {"National University of Sciences and Technology (NUST)"}
              </option>
              <option value="air">{"Air University"}</option>
              <option value="not-listed-not-affiliated">
                {"Not listed / Not affiliated"}
              </option>
            </select>
            <Icon
              name="expand_more"
              className="material-symbols-outlined absolute right-3 text-outline text-[20px] pointer-events-none"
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
          <div className="flex items-center justify-between mt-1">
            <span className="font-body-sm text-body-sm text-outline">
              {"Use at least 8 characters."}
            </span>
            <span
              id="strengthText"
              className="font-label-sm text-label-sm font-semibold text-outline"
            >
              {"Strength: Idle"}
            </span>
          </div>
          <div className="w-full grid grid-cols-3 gap-1.5 mt-1">
            <div
              id="bar1"
              className="h-1.5 rounded-full bg-surface-container-high transition-colors"
            ></div>
            <div
              id="bar2"
              className="h-1.5 rounded-full bg-surface-container-high transition-colors"
            ></div>
            <div
              id="bar3"
              className="h-1.5 rounded-full bg-surface-container-high transition-colors"
            ></div>
          </div>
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
            {" I agree to the "}
            <button
              type="button"
              className="text-secondary hover:underline font-medium"
              onClick={() => page.act("demo", { label: "Terms of Use" })}
            >
              {"Terms of Use"}
            </button>
            {" and "}
            <button
              type="button"
              className="text-secondary hover:underline font-medium"
              onClick={() => page.act("demo", { label: "Privacy Policy" })}
            >
              {"Privacy Policy"}
            </button>
            {". "}
          </label>
        </div>
        <button
          className="w-full h-12 bg-secondary text-on-secondary rounded-lg font-title-md text-title-md font-semibold flex items-center justify-center gap-2 hover:bg-secondary-container shadow-md hover:shadow-lg transition-all active:scale-[0.99] mt-space-xs"
          type="button"
          onClick={() => page.act("authenticate")}
        >
          <span>{"Create Account"}</span>
          <Icon
            name="arrow_forward"
            className="material-symbols-outlined text-[20px]"
          />
        </button>
      </form>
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
