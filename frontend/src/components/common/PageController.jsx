import { academicSourceDestination } from "../../utils/academicSource";
import { useEffect, useRef, useState } from "react";
import {
  accountError,
  api,
  setAccessToken,
  clearAccessToken,
  isCurrentSession,
} from "../../services/api";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { PageContext } from "../../hooks/PageContext";
import { useDiscovery, urlFields } from "../../hooks/useDiscovery";
import { useCatalog } from "../../hooks/useCatalog";
import { useFeedback } from "./FeedbackContext";
import {
  signInDemo,
  signOutDemo,
  updateDemoProfile,
} from "../../redux/slices/authSlice";
import {
  replacePreferences,
  clearPreferences,
  saveFeed,
} from "../../redux/slices/preferencesSlice";
import {
  removeRecord,
  assignPublication,
} from "../../redux/slices/recordsSlice";
import RecordEditor from "../forms/RecordEditor";
import ComparisonPanel from "../../pages/Rankings/components/ComparisonPanel";
import Modal from "../ui/Modal";
import EmptyState from "./EmptyState";
import { exportCSV } from "../../utils/csv";
import { getDemoAction } from "../../utils/demoActions";

const initialTabs = {
  research_area_details: "tab-overview",
  research_recommendations: "tab-scholars",
  my_favourites: "tab-scholars-content",
  my_profile_and_account_settings: "panel-personal",
  research_analytics: "tab-panel-scholars",
  university_profile_details: "tab-overview",
};
const detailTypes = {
  scholar_profile_details: "researchers",
  university_profile_details: "universities",
  publication_details: "publications",
  research_area_details: "researchAreas",
};

export default function PageController({ name, children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const params = useParams();
  const discovery = useDiscovery();
  const { notify, explain } = useFeedback();
  const preferences = useSelector((state) => state.preferences);
  const user = useSelector((state) => state.auth.user);
  const [fields, setFields] = useState({
    fullName: name === "scholar_signup" ? "" : user?.name || "Research Scholar",
    emailAddr: user?.email || "scholar@example.test",
  });
  const [visiblePasswords, setVisiblePasswords] = useState({});
  const [tab, setTab] = useState(
    name === "my_favourites" && discovery.values.tab === "publications"
      ? "tab-publications-content"
      : initialTabs[name] || "overview",
  );
  const [view, setView] = useState("grid");
  const [dialog, setDialog] = useState(null);
  const [editor, setEditor] = useState(null);
  const [interestDraft, setDraftInterests] = useState(null);
  const draftInterests = interestDraft ?? preferences.interests;
  const saving = useRef(false);
  const preferencePending = useRef(false);
  const [error, setError] = useState("");
  const [loginRejection, setLoginRejection] = useState(0);
  const loginRejectionSequence = useRef(0);
  const [busy, setBusy] = useState(false);
  const [authSuccess, setAuthSuccess] = useState(false);
  const authMounted = useRef(true);
  useEffect(() => { authMounted.current = true; return () => { authMounted.current = false; }; }, []);
  const type = detailTypes[name] || "researchers";
  const records = useCatalog(type, false);
  const publications = useCatalog("publications", false);
  const universities = useCatalog("universities", false);
  const researchAreas = useCatalog("researchAreas", false);
  const researcherRecords = useCatalog("researchers", false);
  const values = { ...fields, ...discovery.values };
  const entityId = Object.values(params)[0];
  const detailType = detailTypes[name];
  const useRemoteDetail =
    Boolean(detailType) && import.meta.env.VITE_DATA_SOURCE !== "frontend-demo";
  const detailKey = `${detailType}:${entityId}`;
  const [detailState, setDetailState] = useState({});
  const [detailAttempt, setDetailAttempt] = useState(0);
  useEffect(() => {
    if (!useRemoteDetail || !entityId) return;
    const controller = new AbortController();
    const pathType =
      detailType === "researchAreas" ? "research-areas" : detailType;
    api
      .get(`/catalog/${pathType}/${encodeURIComponent(entityId)}`, {
        signal: controller.signal,
      })
      .then(({ data }) => setDetailState({ key: detailKey, data }))
      .catch((failure) => {
        if (!controller.signal.aborted)
          setDetailState({
            key: detailKey,
            error:
              failure.response?.status === 404 ? "not-found" : "unavailable",
          });
      });
    return () => controller.abort();
  }, [useRemoteDetail, detailType, entityId, detailKey, detailAttempt]);
  const entity = useRemoteDetail
    ? detailState.key === detailKey
      ? detailState.data
      : null
    : detailType
      ? records.find((record) => record.id === entityId)
      : null;
  const editingInterests = [
    "my_research_interests",
    "research_interest_onboarding",
  ].includes(name);
  const interests = editingInterests ? draftInterests : preferences.interests;

  function setField(key, value) {
    if (key === "scholar-password" || key === "scholar-email") setLoginRejection(0);
    if (
      urlFields.includes(key) ||
      (/^(university:|status:)/.test(key) &&
        ["scholar_search", "publication_search"].includes(name))
    )
      discovery.setField(key, value);
    else setFields((previous) => ({ ...previous, [key]: value }));
    setError("");
  }
  function reset() {
    discovery.reset();
    setFields({});
    setError("");
    setDraftInterests(null);
  }
  async function updatePreference(kind, id, add) {
    if (!user) {
      navigate("/login", {
        state: { from: location.pathname + location.search },
      });
      return false;
    }
    if (user.role !== "USER") {
      fail("Sign in as a scholar to save preferences.");
      return false;
    }
    if (!id || preferencePending.current) return false;
    preferencePending.current = true;
    try {
      const path = `/users/me/preferences/${kind}/${encodeURIComponent(id)}`;
      const { data, config } = add
        ? await api.post(path)
        : await api.delete(path);
      if (!isCurrentSession(config)) return false;
      dispatch(replacePreferences(data));
      return true;
    } catch (error) {
      fail(
        accountError(
          error,
          "Could not update saved preferences. Please retry.",
        ),
      );
      return false;
    } finally {
      preferencePending.current = false;
    }
  }
  function favourite(kind, id) {
    const target = id ?? (kind === type ? entity?.id : undefined);
    return updatePreference(
      kind,
      target,
      !preferences.favourites[kind]?.includes(target),
    );
  }
  function toggleInterest(id) {
    if (editingInterests) {
      if (saving.current) return;
      setDraftInterests((previous) => {
        const current = previous ?? preferences.interests;
        return current.includes(id)
          ? current.filter((value) => value !== id)
          : [...current, id];
      });
    } else
      return updatePreference(
        "interests",
        id,
        !preferences.interests.includes(id),
      );
  }
  function fail(message) {
    setError(message);
    if (name !== "scholar_login") notify(message, "error");
  }
  async function authenticateGoogle(credential, nonce) {
    if (saving.current) throw new Error("Another sign-in is in progress.");
    saving.current=true; setBusy(true); setError(""); setLoginRejection(0);
    try {
      const {data}=await api.post("/auth/google",{credential,nonce},{timeout:25000});
      setAccessToken(data.accessToken);
      dispatch(clearPreferences());
      dispatch(signInDemo(data.user));
      setFields({});
      if(authMounted.current){
        setAuthSuccess(true);
        if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)await new Promise(resolve=>setTimeout(resolve,1050));
        if(!authMounted.current)return;
      }
      const next=location.state?.from;
      const returnPath=typeof next==="string" && /^\/(?!\/)/.test(next) && !/^\/dashboard(?:[/?#]|$)/i.test(next)?next:"/";
      navigate(data.created?"/onboarding":returnPath,{replace:true});
    } finally {saving.current=false;setBusy(false);}
  }
  async function authenticate() {
    if (saving.current) return;
    const admin = name === "admin_login";
    const register = name === "scholar_signup";
    const email = String(
      values[
        admin ? "admin-identifier" : register ? "email" : "scholar-email"
      ] || "",
    ).trim();
    const password =
      values[
        admin ? "admin-password" : register ? "password" : "scholar-password"
      ] || "";
    if (!/^\S+@\S+\.\S+$/.test(email))
      return fail("Enter a valid email address.");
    if (!password) return fail("Enter your password.");
    if (register && (!values.fullName?.trim() || password.length < 12))
      return fail(
        "Enter your name and a password of at least twelve characters.",
      );
    if (register && password !== values.confirmPassword)
      return fail("Password confirmation does not match.");
    if (register && !values.terms)
      return fail("Confirm the account notice to continue.");
    setError("");
    setLoginRejection(0);
    saving.current = true;
    setBusy(true);
    let registered = false;
    try {
      if (register) {
        await api.post("/auth/register", {
          name: values.fullName.trim(),
          email,
          password,
        });
        registered = true;
      }
      const { data } = await api.post(
        admin ? "/auth/admin/login" : "/auth/login",
        { email, password },
      );
      setAccessToken(data.accessToken);
      dispatch(clearPreferences());
      dispatch(signInDemo(data.user));
      setFields({});
      if (!admin && authMounted.current) {
        setAuthSuccess(true);
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          await new Promise(resolve => setTimeout(resolve, 1050));
        }
        if (!authMounted.current) return;
      }
      const next = location.state?.from;
      const returnPath =
        typeof next === "string" && /^\/(?!\/)/.test(next) && !/^\/dashboard(?:[/?#]|$)/i.test(next)
          ? next
          : "/";
      navigate(admin ? "/admin" : register ? "/onboarding" : returnPath, {
        replace: true,
      });
    } catch (error) {
      if (registered) {
        notify("Account created. Sign in to continue.");
        navigate("/login", { replace: true });
      } else {
        const status = error.response?.status;
        // Only rejected credentials on the normal scholar login trigger the effect.
        // No password content or length is passed to the decorative animation.
        if (!admin && !register && status === 401) {
          setLoginRejection(++loginRejectionSequence.current);
          setVisiblePasswords(previous => ({ ...previous, "scholar-password": false }));
          setFields(previous => previous["scholar-password"] === password
            ? { ...previous, "scholar-password": "" }
            : previous);
        }
        fail(
          status === 409
            ? "This email address is already in use."
            : status === 401
              ? "The email or password was incorrect."
              : status === 429
                ? "Too many attempts. Wait a minute and retry."
                : status === 400
                  ? "Check the name, email, and password requirements."
                  : accountError(
                      error,
                      "The account request failed. Please retry.",
                    ),
        );
      }
    } finally {
      saving.current = false;
      setBusy(false);
    }
  }
  function save(label = "") {
    if (import.meta.env.VITE_DATA_SOURCE !== "frontend-demo") {
      return fail("This action is unavailable.");
    }
    if (name === "my_profile_and_account_settings") {
      if (label.toLowerCase().includes("password")) {
        if (!values.currentPassword)
          return fail("Enter your current demo password.");
        if ((values.newPassword || "").length < 12)
          return fail("Use at least 12 characters for the new password.");
        if (values.newPassword !== values.confirmPassword)
          return fail("Password confirmation does not match.");
        setFields((previous) => ({
          ...previous,
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        }));
        return notify(
          "Password update simulated. No password was stored.",
          "success",
        );
      }
      if (tab === "panel-preferences") {
        dispatch(saveFeed(values.feed || "balanced"));
        return notify("Demo feed preferences saved.", "success");
      }
      if (
        !values.fullName?.trim() ||
        !/^\S+@\S+\.\S+$/.test(values.emailAddr || "")
      )
        return fail("Enter your name and a valid email address.");
      if (!user)
        dispatch(
          signInDemo({
            email: values.emailAddr,
            name: values.fullName,
            role: "scholar",
          }),
        );
      else
        dispatch(
          updateDemoProfile({ name: values.fullName, email: values.emailAddr }),
        );
      return notify("Demo profile saved locally.", "success");
    }
    if (name === "publication_research_area_review") {
      if (!values.area) return fail("Select one research area first.");
      dispatch(
        assignPublication({
          id: values.publicationId || "pub-1042",
          areaId: values.area,
        }),
      );
      setDialog(null);
      return notify("Publication area assignment saved locally.", "success");
    }
    notify("Local demo changes saved. No backend was contacted.", "success");
    setDialog(null);
  }
  async function act(action, payload = {}) {
    if (action === "demo") {
      const mapped = getDemoAction(payload.label || "");
      if (mapped?.kind === "navigate") return navigate(mapped.path);
      if (mapped?.kind === "close") return setDialog(null);
      if (mapped?.kind === "tab") return setTab(mapped.value);
      if (mapped?.kind === "field") return setField(mapped.field, mapped.value);
      if (mapped?.kind === "reset") return reset();
      if (mapped?.kind === "edit-publication")
        return setEditor({ type: "publications", id: publications[0]?.id });
      if (mapped?.kind === "module") {
        setField("module", mapped.value);
        return explain(
          mapped.value,
          "This module is a frontend preview. Its prerequisites and pending processing state are shown in the execution matrix. No backend calculation is run.",
        );
      }
      if (/copy command/i.test(payload.label || ""))
        return navigator.clipboard
          .writeText(
            'python run_scraper.py --url "https://scholar.google.com/citations?user=EXAMPLE" --export-format csv',
          )
          .then(() => notify("Example command copied.", "success"))
          .catch(() =>
            notify("Clipboard unavailable in this browser.", "error"),
          );
    }
    if (action === "authenticate") return authenticate();
    if (action === "logout")
      return explain(
        "Sign out?",
        "You can sign in again to access your account.",
        () => {
          clearAccessToken();
          dispatch(signOutDemo());
          dispatch(clearPreferences());
          navigate(name.startsWith("admin") ? "/admin/login" : "/login");
        },
      );
    if (action === "save-interests") {
      if (!user || user.role !== "USER")
        return fail("Sign in as a scholar to save interests.");
      if (saving.current) return;
      saving.current = true;
      setBusy(true);
      try {
        const { data, config } = await api.put("/users/me/interests", {
          areaIds: draftInterests,
        });
        if (!isCurrentSession(config)) return;
        dispatch(replacePreferences(data));
        setDraftInterests(null);
        setError("");
      } catch (error) {
        return fail(
          accountError(error, "Could not save your interests. Please retry."),
        );
      } finally {
        saving.current = false;
        setBusy(false);
      }
      notify("Research interests saved.", "success");
      if (name === "research_interest_onboarding") navigate("/");
      return;
    }
    if (action === "save") return save(payload.label);
    if (action === "source") {
      const destination = academicSourceDestination(
        payload.record || entity || {},
        type === "researchers",
      );
      if (destination) return window.open(destination.url, "_blank", "noopener,noreferrer");
      return explain(
        "Academic source unavailable",
        "This record has no verified source link.",
      );
    }
    if (action === "explain" && ["scholar_login", "admin_login"].includes(name))
      return explain(
        "Sign-in help",
        "Check your email address and password. The project maintainer can help with account access.",
      );
    if (action === "explain" && name === "influential_scholars")
      return setDialog("methodologyModal");
    if (action === "explain" && name === "influential_universities")
      return setDialog("methodology-modal");
    if (action === "explain" && name === "google_scholar_data_acquisition")
      return setDialog("workflow-dialog");
    if (action === "explain")
      return explain(
        payload.label || "Research methodology",
        "This is a frontend demonstration. Research-area assignments, citation timelines, influence rankings and recommendations require validated source data and future backend calculations. Existing charts and statistics are illustrative samples from the supplied designs.",
      );
    if (action === "create" || action === "edit") return setEditor(payload);
    if (action === "delete") {
      const linked =
        payload.type === "universities"
          ? publications.some((record) => record.universityId === payload.id)
          : payload.type === "researchers"
            ? publications.some((record) => record.researcherId === payload.id)
            : false;
      if (linked)
        return explain(
          "Linked record safeguard",
          "This demo record has linked publications. Unlink dependent records before deleting it.",
        );
      return explain(
        "Delete local demo record?",
        "The record will be hidden in this browser. The original designs are unchanged.",
        () => dispatch(removeRecord(payload)),
      );
    }
    if (action === "search") {
      if (name === "landing_page") {
        const types = {
          Scholars: "researchers",
          Publications: "publications",
          HEIs: "universities",
          "Research Areas": "research-areas",
        };
        const params = new URLSearchParams();
        const query = values.q?.trim();
        const type = types[values["field-1"]];
        if (query) params.set("q", query);
        if (type) params.set("type", type);
        return navigate(params.size ? `/search?${params}` : "/search");
      }
      if (name === "publication_details") {
        const query = new URLSearchParams({
          type: "publications",
          q: values.q?.trim() ?? "",
        });
        return navigate(`/search?${query}`);
      }
      discovery.setField("page", 1);
      document
        .getElementById("catalog-results")
        ?.scrollIntoView({ block: "start" });
      return;
    }
    if (action === "export") {
      const exportType =
        name.includes("publication") || name === "data_quality_review"
          ? "publications"
          : name.includes("university")
            ? "universities"
            : "researchers";
      exportCSV(
        exportType,
        exportType === "publications"
          ? publications
          : exportType === "universities"
            ? universities
            : records,
      );
      return notify("Sample records exported as CSV.", "success");
    }
    const label = payload.label || "";
    if (/generate|run calc|refresh|validate|check pipeline/i.test(label)) {
      setBusy(true);
      return Promise.resolve().then(() => {
        setBusy(false);
        explain(
          "Demo processing preview",
          "No recommendation, ranking, scraping or analytics algorithm was executed. This screen preserves the original pending-data state.",
        );
      });
    }
    explain(label || "Frontend demonstration", "This feature is unavailable.");
  }
  function submit() {
    if (["scholar_login", "scholar_signup", "admin_login"].includes(name))
      authenticate();
    else if (name === "my_profile_and_account_settings") save();
    else act("search");
  }
  function entityText(text) {
    if (!entity) return text;
    let value = text;
    if (type === "researchers") {
      for (const [from, to] of [
        ["Prof. Dr. Umar Shahbaz Khan", entity.name],
        ["Hamdard University", entity.universityName || "Affiliation not available"],
        ["2,375", String(entity.citations ?? "Not available")],
        ["145", String(entity.publications ?? 0)],
        ["28", String(entity.hIndex ?? "Not available")],
        ["Expert", entity.status || "Not available"],
      ])
        value = value.replaceAll(from, to);
    }
    if (type === "universities") {
      for (const [from, to] of [
        ["Hamdard University", entity.name],
        [
          "Prof. Dr. Umar Shahbaz Khan",
          entity.researcherName || "Not available",
        ],
        ["2,375", String(entity.citations ?? "Not available")],
        ["145", String(entity.publications ?? 0)],
        ["28", String(entity.hIndex ?? "Not available")],
      ])
        value = value.replaceAll(from, to);
    }
    if (type === "researchAreas")
      value = value.includes("(AI) encompasses")
        ? entity.description
        : value.replaceAll("Artificial Intelligence", entity.name);
    if (type === "researchers")
      value = value.replaceAll(
        "5 primary academic fields",
        `${entity.areaIds.length} associated academic fields`,
      );
    if (type === "publications") {
      const assignedArea = researchAreas.find(
        (area) => area.id === entity.areaId,
      );
      if (assignedArea) {
        if (
          /^Research area not assigned\.?$|^Research Area: Not assigned$/.test(
            value.trim(),
          )
        )
          return assignedArea.name;
        if (/classification pending|pending classification/i.test(value))
          return "Manual demo assignment";
        if (value.includes("awaiting research-area classification"))
          return `This publication is manually assigned to ${assignedArea.name} in this browser. No classification algorithm was run.`;
        if (
          value.includes("until this publication has an assigned research area")
        )
          return "Related publications will appear when additional sample records share this manual area assignment.";
        if (value.trim() === "Available after classification")
          return "Explore the manually assigned sample area";
      }
      value = value
        .replaceAll("Publication Title from Database", entity.title)
        .replaceAll(
          "Associated scholar information will be loaded from the database.",
          entity.researcherName || "Linked author details unavailable",
        )
        .replaceAll(
          "Associated scholar information will be loaded from database",
          entity.researcherName || "Linked author details unavailable",
        )
        .replaceAll("Dr. Database Researcher", entity.researcherName || "Linked author details unavailable")
        .replaceAll(
          "Institute of Computational Inquiry & Informatics",
          entity.universityName || "Affiliation not available",
        );
      if (value.trim() === "Year: Not available")
        value = `Year: ${entity.year ?? "Not available"}`;
      if (value.trim() === "Venue: Not available")
        value = `Venue: ${entity.venue ?? "Not available"}`;
      if (value.trim() === "Citations: Not available")
        value = `Citations: ${entity.citations ?? "Not available"}`;
    }
    return value;
  }
  function selectItems(items) {
    const scoped =
      name === "manage_scholars" &&
      fields["field-1"] &&
      !fields["field-1"].startsWith("All")
        ? items.filter((record) => fields["field-1"].startsWith(record.status))
        : items;
    return discovery.select(
      scoped,
      {
        sort:
          name === "scholar_search"
            ? "h-index"
            : name === "publication_search"
              ? "recent"
              : "name",
        ...fields,
      },
      interests,
    );
  }
  const page = {
    name,
    values,
    setField,
    reset,
    entity,
    entityText,
    tab,
    setTab,
    view,
    setView,
    interests,
    savedInterests: preferences.interests,
    busy,
    authSuccess,
    loginRejection,
    loginError: name === "scholar_login" ? error : "",
    favouriteCounts: {
      researchers: preferences.favourites.researchers.length,
      publications: preferences.favourites.publications.length,
    },
    areaName: (id) => researchAreas.find((area) => area.id === id)?.name,
    researchAreas,
    count: (kind) =>
      selectItems(
        {
          researchers: researcherRecords,
          publications,
          universities,
          researchAreas,
        }[kind] || [],
      ).total,
    toggleInterest,
    draftInterests,
    setDraftInterests,
    visiblePasswords,
    togglePassword: (key) =>
      setVisiblePasswords((previous) => ({
        ...previous,
        [key]: !previous[key],
      })),
    dialog,
    openDialog: setDialog,
    closeDialog: () => setDialog(null),
    go: (destination) => {
      if (
        entity &&
        name === "scholar_profile_details" &&
        destination === "/universities/hamdard"
      )
        return navigate("/universities/" + entity.universityId);
      if (
        entity &&
        ["publication_details", "university_profile_details"].includes(name) &&
        destination === "/researchers/umar-khan"
      )
        return navigate("/researchers/" + entity.researcherId);
      navigate(destination);
    },
    favourite,
    isFavourite: (kind, id) =>
      Boolean(
        preferences.favourites[kind]?.includes(
          id ?? (kind === type ? entity?.id : undefined),
        ),
      ),
    select: selectItems,
    act,
    submit,
    authenticateGoogle,
    paginate: (label) =>
      discovery.setField(
        "page",
        /^\d+$/.test(label)
          ? label
          : Math.max(
              1,
              Number(values.page || 1) +
                (label.includes("left") || label.includes("Previous") ? -1 : 1),
            ),
      ),
    selectFile: () =>
      explain(
        "CSV file selection",
        "Use the CSV ingestion panel to select, validate and preview a local dataset.",
      ),
  };
  return (
    <PageContext.Provider value={page}>
      {import.meta.env.VITE_DATA_SOURCE === "frontend-demo" &&
        [
          "scholar_search",
          "publication_search",
          "universities_directory",
          "explore_research_areas",
          "scholar_profile_details",
          "university_profile_details",
          "publication_details",
          "research_area_details",
          "research_analytics",
          "trending_research_areas",
          "influential_scholars",
          "influential_universities",
          "research_recommendations",
          "admin_login",
        ].includes(name) && (
          <div
            role="note"
            className="mt-20 mx-6 rounded-lg bg-surface-container p-3 text-body-sm"
          >
            Demonstration preview: some charts, counts, dates, pipeline
            descriptions and example text on this screen are design
            illustrations and are not verified academic data. Use the labeled
            API-backed records and metrics for the current sample.
          </div>
        )}
      {error && name !== "scholar_login" && (
        <div role="alert" className="form-error-banner">
          {error}
        </div>
      )}
      {busy && name !== "scholar_login" && (
        <div role="status" className="form-error-banner">
          Preparing demo preview…
        </div>
      )}
      {useRemoteDetail && detailState.key !== detailKey ? (
        <div className="pt-28 px-8" role="status">
          Loading record…
        </div>
      ) : useRemoteDetail && detailState.error === "unavailable" ? (
        <div className="pt-28 px-8" role="alert">
          Record unavailable.{" "}
          <button
            type="button"
            onClick={() => {
              setDetailState({});
              setDetailAttempt((n) => n + 1);
            }}
          >
            Retry
          </button>
        </div>
      ) : detailTypes[name] && !entity ? (
        <div className="pt-28 px-8">
          <EmptyState
            title="Record not found"
            message="This identifier is not part of the local sample dataset."
            onReset={() =>
              navigate(
                type === "researchAreas" ? "/research-areas" : `/${type}`,
              )
            }
          />
        </div>
      ) : (
        children
      )}
      {editor && (
        <RecordEditor
          key={`${editor.type}-${editor.id || "new"}`}
          {...editor}
          onClose={() => setEditor(null)}
        />
      )}
      {dialog === "comparison" && (
        <Modal title="Compare sample records" onClose={() => setDialog(null)}>
          <ComparisonPanel
            type={name.includes("universit") ? "universities" : "researchers"}
          />
        </Modal>
      )}
    </PageContext.Provider>
  );
}
