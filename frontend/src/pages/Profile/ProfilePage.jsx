import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import Icon from "../../components/common/Icon";
import Modal from "../../components/ui/Modal";
import ResearchAreaIcon from "../../components/common/ResearchAreaIcon";
import { useEntitiesById } from "../../hooks/useEntitiesById";
import {
  accountError,
  api,
  clearAccessToken,
  isCurrentSession,
} from "../../services/api";
import { signOutDemo, updateDemoProfile } from "../../redux/slices/authSlice";
import {
  clearPreferences,
  replacePreferences,
} from "../../redux/slices/preferencesSlice";
import "./profile.css";

function initials(name) {
  return (
    name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "RC"
  );
}
const roleLabel = (role) =>
  role === "USER"
    ? "Research Companion member"
    : role === "ADMIN"
      ? "Administrator"
      : "Member";
const destinations = [
  [
    "person_edit",
    "Edit Profile",
    "Keep your account information up to date.",
    null,
  ],
  [
    "interests",
    "Research Interests",
    "Shape the research you discover.",
    "/interests",
  ],
  [
    "group",
    "Favourite Scholars",
    "Return to the scholars you saved.",
    "/favourites",
  ],
  [
    "bookmarks",
    "Favourite Publications",
    "Explore your saved reading list.",
    "/favourites?tab=publications",
  ],
  [
    "history",
    "Recommendation History",
    "Revisit your saved recommendations.",
    "/recommendations/history",
  ],
];
export default function ProfilePage() {
  const [state, setState] = useState({}),
    [attempt, setAttempt] = useState(0),
    [draft, setDraft] = useState(null),
    [saving, setSaving] = useState(false),
    [error, setError] = useState(""),
    [message, setMessage] = useState(""),
    [discard, setDiscard] = useState(false);
  const dispatch = useDispatch(),
    navigate = useNavigate();
  const profile = state.profile,
    preferences = state.preferences;
  const areas = useEntitiesById(
    "research-areas",
    (preferences?.interests || []).map((item) => item.id),
  );
  const dirty = draft !== null && draft !== profile?.name;
  useEffect(() => {
    const controller = new AbortController();
    Promise.allSettled(
      [
        "/auth/me",
        "/users/me/preferences",
        "/users/me/recommendation-history?page=1&limit=1",
      ].map((url) => api.get(url, { signal: controller.signal })),
    ).then((results) => {
      if (controller.signal.aborted) return;
      const [p, prefs, history] = results;
      const next = {};
      if (p.status === "fulfilled" && isCurrentSession(p.value.config)) {
        next.profile = p.value.data;
        dispatch(updateDemoProfile(p.value.data));
      } else next.profileError = true;
      if (
        prefs.status === "fulfilled" &&
        isCurrentSession(prefs.value.config)
      ) {
        next.preferences = prefs.value.data;
        dispatch(replacePreferences(prefs.value.data));
      } else next.preferencesError = true;
      if (
        history.status === "fulfilled" &&
        isCurrentSession(history.value.config)
      )
        next.history = history.value.data.pagination.total;
      else next.historyError = true;
      setState(next);
    });
    return () => controller.abort();
  }, [attempt, dispatch]);
  useEffect(() => {
    if (!dirty) return;
    const protect = (event) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", protect);
    return () => window.removeEventListener("beforeunload", protect);
  }, [dirty]);
  function edit() {
    setDraft(profile.name);
    setError("");
    setMessage("");
    setDiscard(false);
  }
  function close() {
    if (saving) return;
    if (dirty) setDiscard(true);
    else {
      setDraft(null);
      setError("");
    }
  }
  async function save(event) {
    event.preventDefault();
    if (saving) return;
    const name = draft.trim();
    if (!name || name.length > 100) {
      setError("Enter a full name between 1 and 100 characters.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const { data, config } = await api.patch("/users/me/profile", { name });
      if (!isCurrentSession(config)) return;
      setState((previous) => ({ ...previous, profile: data }));
      dispatch(updateDemoProfile(data));
      setDraft(null);
      setMessage("Profile updated successfully.");
    } catch (failure) {
      setError(
        failure.response?.status === 403
          ? "Names attached to indexed academic records are managed by the dataset administrator."
          : accountError(
              failure,
              "Your changes could not be saved. Please retry.",
            ),
      );
    } finally {
      setSaving(false);
    }
  }
  function logout() {
    clearAccessToken();
    dispatch(signOutDemo());
    dispatch(clearPreferences());
    navigate("/login", { replace: true });
  }
  const stats = [
    [
      "interests",
      "Saved research interests",
      preferences?.interests.length,
      "/interests",
    ],
    [
      "group",
      "Favourite scholars",
      preferences?.researchers.length,
      "/favourites",
    ],
    [
      "bookmarks",
      "Favourite publications",
      preferences?.publications.length,
      "/favourites?tab=publications",
    ],
    [
      "history",
      "Recommendation history",
      state.history,
      "/recommendations/history",
    ],
  ];
  return (
    <main className="profile-page">
      <nav aria-label="Breadcrumb" className="profile-breadcrumb">
        <Link to="/dashboard">Dashboard</Link>
        <Icon name="chevron_right" className="text-base" />
        <span>My Profile</span>
      </nav>
      <header className="profile-heading">
        <div>
          <p className="profile-eyebrow">Your research workspace</p>
          <h1>My Profile</h1>
          <p>
            Manage your account and make your research discovery more personal.
          </p>
        </div>
        <button
          type="button"
          className="rc-button primary"
          disabled={!profile}
          onClick={edit}
        >
          <Icon name="edit" className="text-lg" />
          Edit Profile
        </button>
      </header>
      {message && (
        <p role="status" className="profile-success">
          <Icon name="check_circle" />
          {message}
        </p>
      )}
      {!profile ? (
        state.profileError ? (
          <div role="alert" className="profile-panel">
            Profile is unavailable.{" "}
            <button
              className="rc-button secondary"
              onClick={() => setAttempt((n) => n + 1)}
            >
              Retry
            </button>
          </div>
        ) : (
          <div role="status" className="profile-skeleton">
            Loading your profile…
          </div>
        )
      ) : (
        <>
          <section className="profile-hero" aria-label="Profile overview">
            <div className="profile-cover">
              <span>
                <Icon name="auto_stories" />
                Research Companion
              </span>
              <span className="profile-cover-caption">
                A space for your next discovery
              </span>
            </div>
            <div className="profile-identity">
              <div className="profile-avatar" aria-hidden="true">
                {initials(profile.name)}
              </div>
              <div className="profile-identity-text">
                <h2>{profile.name}</h2>
                <p>
                  <Icon name="mail" className="text-base" />
                  {profile.email}
                </p>
                <span className="profile-role">
                  <span />
                  {roleLabel(profile.role)}
                </span>
              </div>
              <button
                type="button"
                className="rc-button secondary"
                onClick={edit}
              >
                <Icon name="edit" className="text-lg" />
                Edit Profile
              </button>
            </div>
          </section>
          <section aria-label="Account activity" className="profile-stats">
            {stats.map(([icon, title, count, to]) => (
              <Link key={title} to={to} className="profile-stat">
                <span className="profile-stat-icon">
                  <Icon name={icon} />
                </span>
                <span className="profile-stat-value">
                  {count == null ? "Not available" : count}
                </span>
                <span className="profile-stat-label">{title}</span>
                <span className="profile-stat-action">
                  Explore
                  <Icon name="arrow_forward" className="text-base" />
                </span>
              </Link>
            ))}
          </section>
          {(state.preferencesError || state.historyError) && (
            <p role="alert" className="profile-warning">
              Some account activity could not be loaded.{" "}
              <button type="button" onClick={() => setAttempt((n) => n + 1)}>
                Retry activity
              </button>
            </p>
          )}
          <div className="profile-columns">
            <section className="profile-panel">
              <div className="profile-section-title">
                <span className="profile-section-icon">
                  <Icon name="badge" />
                </span>
                <div>
                  <h2>Account information</h2>
                  <p>The details associated with your account.</p>
                </div>
              </div>
              <dl className="profile-information">
                {[
                  ["Full name", profile.name, "person"],
                  ["Email address", profile.email, "mail"],
                  ["Account role", roleLabel(profile.role), "verified_user"],
                ].map(([label, value, icon]) => (
                  <div key={label}>
                    <dt>
                      <Icon name={icon} className="text-lg" />
                      {label}
                    </dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section className="profile-panel">
              <div className="profile-section-title">
                <span className="profile-section-icon">
                  <Icon name="interests" />
                </span>
                <div>
                  <h2>Research interests</h2>
                  <p>The disciplines that guide your discovery.</p>
                </div>
              </div>
              {state.preferencesError ? (
                <p>Research interests are unavailable.</p>
              ) : areas.loading ? (
                <p role="status">Loading interests…</p>
              ) : areas.error ? (
                <p role="alert">
                  Interests unavailable.{" "}
                  <button onClick={areas.retry}>Retry interests</button>
                </p>
              ) : areas.data.length ? (
                <div className="profile-interest-tags">
                  {areas.data.map((area) => (
                    <Link key={area.id} to={"/research-areas/" + area.id}>
                      <ResearchAreaIcon name={area.name} />
                      {area.name}
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="profile-empty">
                  <Icon name="explore" />
                  <p>Your next discovery starts with an interest.</p>
                  <span>
                    Select research areas to personalize your workspace.
                  </span>
                </div>
              )}
              <Link className="rc-button secondary" to="/interests">
                Manage Interests
                <Icon name="arrow_forward" className="text-base" />
              </Link>
            </section>
          </div>
          <section className="profile-panel profile-management">
            <div className="profile-section-title">
              <span className="profile-section-icon">
                <Icon name="settings" />
              </span>
              <div>
                <h2>Account management</h2>
                <p>Everything you need to manage your research workspace.</p>
              </div>
            </div>
            <div className="profile-settings">
              {destinations.map(([icon, title, description, to]) =>
                to ? (
                  <Link key={title} to={to}>
                    <Icon name={icon} />
                    <span>
                      <strong>{title}</strong>
                      <small>{description}</small>
                    </span>
                    <Icon name="chevron_right" />
                  </Link>
                ) : (
                  <button key={title} onClick={edit}>
                    <Icon name={icon} />
                    <span>
                      <strong>{title}</strong>
                      <small>{description}</small>
                    </span>
                    <Icon name="chevron_right" />
                  </button>
                ),
              )}
              <button
                type="button"
                onClick={logout}
                className="profile-signout"
              >
                <Icon name="logout" />
                <span>
                  <strong>Sign out</strong>
                  <small>End your current account session.</small>
                </span>
                <Icon name="chevron_right" />
              </button>
            </div>
          </section>
        </>
      )}
      {draft !== null && (
        <Modal
          title="Edit Profile"
          onClose={close}
          className="profile-edit-dialog"
        >
          <form onSubmit={save} noValidate className="profile-edit-form">
            <p className="profile-edit-subtitle">
              Keep your personal information accurate across your workspace.
            </p>
            <div className="profile-edit-preview">
              <div className="profile-avatar" aria-hidden="true">
                {initials(draft)}
              </div>
              <div>
                <strong>{profile.name}</strong>
                <p>{roleLabel(profile.role)}</p>
              </div>
            </div>
            <h3>Personal information</h3>
            <label htmlFor="profile-name">Full name</label>
            <input
              id="profile-name"
              autoComplete="name"
              value={draft}
              maxLength={101}
              disabled={saving}
              aria-invalid={Boolean(error)}
              aria-describedby={
                "profile-name-help" + (error ? " profile-save-error" : "")
              }
              onChange={(event) => {
                setDraft(event.target.value);
                setError("");
              }}
            />
            <p id="profile-name-help" className="profile-helper">
              Use 1–100 characters. This name appears throughout your account.
            </p>
            <label htmlFor="profile-email">Email address</label>
            <input
              id="profile-email"
              type="email"
              value={profile.email}
              readOnly
              aria-describedby="profile-email-help"
            />
            <p id="profile-email-help" className="profile-helper">
              Your sign-in email is read-only. Email changes are not supported.
            </p>
            {error && (
              <p
                role="alert"
                id="profile-save-error"
                className="profile-form-error"
              >
                {error}
              </p>
            )}
            {discard && (
              <div className="profile-warning" role="alert">
                <p>You have unsaved changes. Discard them?</p>
                <div className="flex flex-wrap gap-3 mt-3">
                  <button
                    type="button"
                    className="rc-button secondary"
                    onClick={() => setDiscard(false)}
                  >
                    Keep editing
                  </button>
                  <button
                    type="button"
                    className="rc-button primary"
                    onClick={() => {
                      setDraft(null);
                      setDiscard(false);
                      setError("");
                    }}
                  >
                    Discard changes
                  </button>
                </div>
              </div>
            )}
            <footer className="profile-form-actions">
              <button
                type="button"
                className="rc-button secondary"
                disabled={saving}
                onClick={close}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rc-button primary"
                disabled={saving || !dirty}
              >
                {saving ? "Saving…" : "Save Changes"}
              </button>
            </footer>
          </form>
        </Modal>
      )}
    </main>
  );
}
