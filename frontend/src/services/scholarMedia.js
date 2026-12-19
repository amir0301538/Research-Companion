import { api } from "./api";

const scholarId = /^[A-Za-z0-9_-]{12}$/;

export function scholarMediaUrl(id, baseURL = api.defaults.baseURL) {
  const filename = typeof id === "string" && id.length === 12 && scholarId.test(id) ? id : "default.svg";
  return `${baseURL.replace(/\/+$/, "")}/media/scholars/${filename}`;
}
