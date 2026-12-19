import axios from "axios";
import { reportUniversityMetricResponse } from "../utils/universityMetrics";

let accessToken = null;
export function setAccessToken(token) { accessToken = token; }
export function clearAccessToken() { accessToken = null; }
export function accountError(error, fallback) {
  const status = error.response?.status;
  if (error.response?.data?.code === "WRITES_DISABLED") return "Account changes are currently disabled.";
  if (error.code === "ECONNABORTED" || status === 504) return "The account request timed out. Please retry.";
  if (!error.response) return "Could not reach the application server. Check the connection and retry.";
  if (status === 503) return "The account service or database is temporarily unavailable.";
  return fallback;
}
export function isCurrentSession(config) {
  return Boolean(accessToken && config?.headers?.Authorization === `Bearer ${accessToken}`);
}
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:3000/api/v1",
  timeout: 15000,
  headers: { Accept: "application/json" },
});
api.interceptors.request.use((config) => {
  if (accessToken && (!config.url?.startsWith('/auth/') || config.url === '/auth/me')) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});
api.interceptors.response.use((response) => {
  reportUniversityMetricResponse(response.config?.url, response.data);
  return response;
}, (error) => { if (error.response?.status === 401 && isCurrentSession(error.config)) { clearAccessToken(); if (typeof window !== 'undefined') window.dispatchEvent(new Event('research-companion:session-ended')); } return Promise.reject(error); });
