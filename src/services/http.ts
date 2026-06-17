/**
 * Live HTTP client — used only when VITE_API_MODE=live (Phase 2).
 * In MVP every service short-circuits to the mock branch before reaching this,
 * so these are intentionally unimplemented stubs documenting the contract.
 *
 * Phase 2: set the base URL + auth header injection here; the service
 * signatures above it never change, so hooks and components are untouched.
 */
const BASE_URL = "/api";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} on ${path}`);
  return res.json() as Promise<T>;
}

export const http = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body: unknown) =>
    request<T>(path, { method: "POST", body: JSON.stringify(body) }),
  patch: <T>(path: string, body: unknown) =>
    request<T>(path, { method: "PATCH", body: JSON.stringify(body) }),
  del: <T>(path: string) => request<T>(path, { method: "DELETE" }),
};
