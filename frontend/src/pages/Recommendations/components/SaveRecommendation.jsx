import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { accountError, api } from "../../../services/api";

export default function SaveRecommendation({ kind, areaId, entityId }) {
  const user = useSelector(state => state.auth.user);
  const [state, setState] = useState("");
  const [error, setError] = useState("");
  if (!user) return <Link to="/login" state={{ from: "/recommendations" }}>Sign in to save to history</Link>;
  if (user.role !== "USER") return null;
  async function save() {
    if (state === "saving" || state === "saved") return;
    setState("saving");
    setError("");
    try {
      await api.post("/users/me/recommendation-history", { kind, areaId, entityId });
      setState("saved");
    } catch (error) {
      setState("");
      setError(accountError(error, "Recommendation could not be saved. Please retry."));
    }
  }
  return <>
    <button type="button" className="rc-button secondary" onClick={save} disabled={["saving", "saved"].includes(state)}>
      {state === "saved" ? "Saved to history" : state === "saving" ? "Saving…" : "Save to history"}
    </button>
    {error && <p role="alert">{error}</p>}
  </>;
}
