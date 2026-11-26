import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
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
  toggleFavourite,
  saveInterests,
  toggleInterest as toggleSavedInterest,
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
  const [draftInterests, setDraftInterests] = useState(preferences.interests);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const type = detailTypes[name] || "researchers";
  const records = useCatalog(type);
  const publications = useCatalog("publications");
  const universities = useCatalog("universities");
  const researchAreas = useCatalog("researchAreas");
  const researcherRecords = useCatalog("researchers");
  const values = { ...fields, ...discovery.values };
  const entity = detailTypes[name]
    ? records.find((record) => record.id === Object.values(params)[0])
    : null;
  const editingInterests = [
    "my_research_interests",
    "research_interest_onboarding",
  ].includes(name);
  const interests = editingInterests ? draftInterests : preferences.interests;

  function setField(key, value) {
    if (urlFields.includes(key)) discovery.setField(key, value);
    else setFields((previous) => ({ ...previous, [key]: value }));
    setError("");
  }
  function reset() {
    discovery.reset();
    setFields({});
    setError("");
    setDraftInterests(preferences.interests);
  }
  function favourite(kind, id) {
    dispatch(
      toggleFavourite({
        type: kind,
        id: entity && kind === type ? entity.id : id,
      }),
    );
  }
  function toggleInterest(id) {
    if (editingInterests)
      setDraftInterests((previous) =>
        previous.includes(id)
          ? previous.filter((value) => value !== id)
          : [...previous, id],
      );
    else dispatch(toggleSavedInterest(id));
  }
  function fail(message) {
    setError(message);
    notify(message, "error");
  }
  function authenticate() {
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
    if (!password) return fail("Enter your demo password.");
    if (register && (!values.fullName?.trim() || password.length < 8))
      return fail(
        "Enter your name and a password of at least eight characters.",
      );
    if (register && password !== values.confirmPassword)
      return fail("Password confirmation does not match.");
    if (register && !values.terms)
      return fail("Accept the demo terms to continue.");
    // Passwords remain transient and are never included in a Redux action or persistence.
    dispatch(
      signInDemo({
        email,
        role: admin ? "admin" : "scholar",
        name: admin
          ? "Administrator"
          : register
            ? values.fullName
            : "Research Scholar",
      }),
    );
    setFields({});
    notify(
      "Demo session started. No authentication server is connected.",
      "success",
    );
    navigate(admin ? "/admin" : register ? "/onboarding" : "/dashboard");
  }
  function save(label = "") {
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
  function act(action, payload = {}) {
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
        "Sign out of demo?",
        "Your non-sensitive demo preferences remain saved in this browser.",
        () => {
          dispatch(signOutDemo());
          navigate(name.startsWith("admin") ? "/admin/login" : "/login");
        },
      );
    if (action === "save-interests") {
      dispatch(saveInterests(draftInterests));
      notify("Research interests saved locally.", "success");
      if (name === "research_interest_onboarding") navigate("/dashboard");
      return;
    }
    if (action === "save") return save(payload.label);
    if (action === "source")
      return explain(
        "Academic source unavailable",
        "The design did not supply a verified external source URL. This demo does not invent academic URLs, DOIs or abstracts.",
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
        const category = Object.values(values).find((value) =>
          [
            "Scholars",
            "Publications",
            "Universities",
            "Research Areas",
          ].includes(value),
        );
        const destination =
          {
            Scholars: "/researchers",
            Publications: "/publications",
            Universities: "/universities",
          }[category] || "/research-areas";
        return navigate(
          `${destination}${values.q ? `?q=${encodeURIComponent(values.q)}` : ""}`,
        );
      }
      return notify(
        "Search and filters applied to the available demo records.",
      );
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
    explain(
      label || "Frontend demonstration",
      "This control is available as a frontend preview. The operation requires a future backend integration; no live data is processed or submitted.",
    );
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
        ["Hamdard University", entity.universityName],
        ["2,375", String(entity.citations ?? "Not available")],
        ["145", String(entity.publications ?? 0)],
        ["28", String(entity.hIndex ?? "Not available")],
        ["Expert", entity.status],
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
          entity.researcherName,
        )
        .replaceAll(
          "Associated scholar information will be loaded from database",
          entity.researcherName,
        )
        .replaceAll("Dr. Database Researcher", entity.researcherName)
        .replaceAll(
          "Institute of Computational Inquiry & Informatics",
          entity.universityName,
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
    linkedResearcher: researcherRecords.find(
      (record) => record.id === entity?.researcherId,
    ),
    entityText,
    tab,
    setTab,
    view,
    setView,
    interests,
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
          entity && kind === type ? entity.id : id,
        ),
      ),
    select: selectItems,
    act,
    submit,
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
      {error && (
        <div role="alert" className="form-error-banner">
          {error}
        </div>
      )}
      {busy && (
        <div role="status" className="form-error-banner">
          Preparing demo preview…
        </div>
      )}
      {detailTypes[name] && !entity ? (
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
