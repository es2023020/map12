// Minimal HTML escaping for the few places where we build markup as a string.
// React escapes interpolated values for us; string templates do not.

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
  "`": "&#96;",
};

export function escapeHtml(value: unknown): string {
  if (value === null || value === undefined) return "";
  return String(value).replace(/[&<>"'`]/g, (ch) => HTML_ESCAPES[ch] ?? ch);
}

/**
 * Returns the URL when it is an http(s) or same-origin URL, and an empty string
 * otherwise. Blocks javascript:, data:, vbscript: and anything else that could
 * smuggle script through an attribute we interpolate into markup.
 */
export function safeUrl(value: unknown): string {
  const raw = String(value ?? "").trim();
  if (!raw) return "";
  if (/^(https?:\/\/|\/\/|\/)/i.test(raw)) return raw;
  return "";
}
