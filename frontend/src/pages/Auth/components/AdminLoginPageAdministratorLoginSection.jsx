import Icon from "../../../components/common/Icon";
import { Link } from "react-router-dom";
import { usePage } from "../../../hooks/PageContext";

export default function AdministratorLoginSection() {
  const page = usePage();
  return (
    <div className="w-full max-w-[440px] mx-auto my-auto py-8">
      <div className="flex flex-col items-center text-center">
        <div className="w-14 h-14 rounded-2xl bg-surface-container-high flex items-center justify-center text-secondary shadow-sm mb-4">
          <Icon
            name="shield_person"
            className="material-symbols-outlined text-3xl"
          />
        </div>
        <h2 className="font-headline-md text-headline-md text-on-surface font-bold tracking-tight">
          {" Administrator Login "}
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant mt-2 max-w-sm">
          {
            " Enter your authorized institutional administrator credentials to access the management workbench. "
          }
        </p>
      </div>
      <div className="mt-6 p-3.5 rounded-xl bg-surface-container-low text-on-surface flex items-start gap-3 shadow-sm">
        <Icon
          name="policy"
          className="material-symbols-outlined text-secondary shrink-0 mt-0.5"
        />
        <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
          {
            " This portal is strictly restricted to designated technical and academic administrators. Public self-registration is permanently disabled. "
          }
        </p>
      </div>
      <form
        className="mt-6 space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          page.submit();
        }}
      >
        <div className="space-y-1.5">
          <label
            htmlFor="admin-identifier"
            className="block font-label-md text-label-md text-on-surface font-medium"
          >
            {" Admin Email or Staff Username "}
            <span className="text-error">{"*"}</span>
          </label>
          <div className="relative flex items-center">
            <Icon
              name="badge"
              className="material-symbols-outlined absolute left-3 text-outline text-xl pointer-events-none"
            />
            <input
              id="admin-identifier"
              placeholder="admin@researchcompanion.edu"
              required
              type="text"
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-secondary shadow-sm transition-all"
              value={page.values["admin-identifier"] ?? ""}
              onChange={(event) => page.setField("admin-identifier", event.target.value)}
              name="admin-identifier"
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="admin-password"
              className="block font-label-md text-label-md text-on-surface font-medium"
            >
              {" Security Password "}
              <span className="text-error">{"*"}</span>
            </label>
            <button
              className="text-secondary hover:text-on-secondary-fixed-variant font-label-sm text-label-sm font-medium"
              type="button"
              onClick={() =>
                page.act("explain", { label: "Trouble signing in?" })
              }
            >
              {" Trouble signing in? "}
            </button>
          </div>
          <div className="relative flex items-center">
            <Icon
              name="lock"
              className="material-symbols-outlined absolute left-3 text-outline text-xl pointer-events-none"
            />
            <input
              id="admin-password"
              placeholder="••••••••••••"
              required
              className="w-full pl-10 pr-11 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-secondary shadow-sm transition-all"
              type={
                page.visiblePasswords["admin-password"] ? "text" : "password"
              }
              value={page.values["admin-password"] ?? ""}
              onChange={(event) =>
                page.setField("admin-password", event.target.value)
              }
              name="admin-password"
            />
            <button
              aria-label="Toggle password visibility"
              id="toggle-password"
              className="absolute right-3 text-outline hover:text-on-surface transition-colors focus:outline-none"
              type="button"
              onClick={() => page.togglePassword("admin-password")}
            >
              <Icon
                name="visibility"
                id="eye-icon"
                className="material-symbols-outlined text-xl"
              />
            </button>
          </div>
        </div>
        <div className="flex items-center justify-between pt-1">
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              id="extended-session"
              disabled
              type="checkbox"
              className="w-4 h-4 rounded text-secondary focus:ring-secondary focus:ring-offset-0 transition-colors"
              checked={Boolean(page.values["extended-session"])}
              onChange={(event) =>
                page.setField("extended-session", event.target.checked)
              }
              name="extended-session"
            />
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              {" Extended administrative session unavailable "}
            </span>
          </label>
        </div>
        <button
          id="submit-button"
          className="w-full mt-2 py-3 px-4 rounded-lg bg-secondary text-on-secondary font-title-md text-title-md font-medium hover:bg-on-secondary-fixed-variant active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
          type="submit"
            disabled={page.busy}
        >
          <Icon name="login" className="material-symbols-outlined text-xl" />
          <span>{"Sign In to Admin Portal"}</span>
        </button>
      </form>
      <div className="mt-6 text-center">
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          {" Not an authorized institutional administrator? "}
        </p>
        <Link
          to="/login"
          className="inline-flex items-center gap-1 mt-1 text-secondary font-label-md text-label-md font-medium hover:underline"
        >
          <Icon name="school" className="material-symbols-outlined text-base" />
          <span>{"Switch to Public Scholar Login"}</span>
        </Link>
      </div>
    </div>
  );
}
