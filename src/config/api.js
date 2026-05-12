/** Backend origin, no trailing slash. Set VITE_BACKEND_URL in .env for local vs deployed API. */
export const API_BASE_URL = (
  import.meta.env.VITE_BACKEND_URL || "http://localhost:8080"
).replace(/\/$/, "");
