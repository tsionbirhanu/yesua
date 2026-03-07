/**
 * Client-side helper to safely retrieve the access token from localStorage.
 * This file has NO server-only imports so it is safe to use in "use client" components.
 */
export function getClientToken(): string | null {
  if (typeof window === "undefined") return null;

  try {
    const stored = localStorage.getItem("yesua_user");
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed?.access_token) return parsed.access_token;
    }
  } catch {}

  try {
    const direct = localStorage.getItem("access_token");
    if (direct) return direct;
  } catch {}

  try {
    const keys = Object.keys(localStorage);
    const supabaseKey = keys.find(
      (k) => k.startsWith("sb-") && k.endsWith("-auth-token"),
    );
    if (supabaseKey) {
      const session = JSON.parse(localStorage.getItem(supabaseKey) || "null");
      if (session?.access_token) return session.access_token;
    }
  } catch {}

  return null;
}
