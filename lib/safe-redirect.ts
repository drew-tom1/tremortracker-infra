/** Allow only same-origin relative paths after sign-in. */
export function sanitizeRedirectPath(raw: string | string[] | null | undefined): string {
  const v = Array.isArray(raw) ? raw[0] : raw;
  const t = typeof v === "string" ? v.trim() : "";
  if (t.startsWith("/") && !t.startsWith("//")) return t;
  return "/dashboard";
}
