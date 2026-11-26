import axios from "axios";

// Reserved for future backend integration. Mock services never send HTTP requests.
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api/v1",
  timeout: 15000,
  headers: { Accept: "application/json" },
});
