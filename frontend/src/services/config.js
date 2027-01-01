const rawApiUrl = (import.meta.env.VITE_API_URL || "").trim().replace(/\/+$/, "");

const isLocalHost =
  typeof window !== "undefined" &&
  ["localhost", "127.0.0.1"].includes(window.location.hostname);

/**
 * Resolved API base URL (always without trailing slash).
 * - Uses VITE_API_URL whenever provided.
 * - Falls back to http://localhost:8080/api ONLY when running locally.
 */
export const API_BASE_URL =
  rawApiUrl || (isLocalHost ? "http://localhost:8080/api" : "");

/**
 * Backend origin derived from API_BASE_URL (strips trailing /api segment).
 */
export const BACKEND_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");

/**
 * True when an explicit VITE_API_URL is set OR the app is running locally.
 */
export const IS_BACKEND_CONFIGURED = Boolean(API_BASE_URL);

/**
 * Full Google OAuth2 authorization endpoint, or null if backend is unconfigured.
 */
export function getGoogleOAuthUrl() {
  if (!BACKEND_ORIGIN) return null;
  return `${BACKEND_ORIGIN}/oauth2/authorization/google`;
}

export const BACKEND_UNCONFIGURED_MESSAGE =
  "Authentication service is not configured for this deployment yet. Please set the VITE_API_URL environment variable to your deployed MediLens backend URL and redeploy.";

/**
 * Silent one-time wake-up ping for free-tier cloud hosts (e.g. Render) so the
 * backend starts warming up while the visitor reads the landing/auth page.
 */
let wakeupSent = false;

export function wakeBackend() {
  if (wakeupSent || !API_BASE_URL || isLocalHost || typeof fetch !== "function") {
    return;
  }
  wakeupSent = true;
  fetch(`${API_BASE_URL}/health`, {
    method: "GET",
    mode: "cors",
    cache: "no-store",
  }).catch(() => {
    // Allow a future retry if the first ping failed due to cold start
    wakeupSent = false;
  });
}
