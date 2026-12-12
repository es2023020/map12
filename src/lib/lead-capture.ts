// Lead capture handler.
//
// The rule this module exists to enforce: the visitor is told their request was
// saved only when a row was actually written. A failed write is reported as a
// failure, never swallowed. Leads are never written to the filesystem or to
// anything under public/.

import type { RateLimiter } from "./rate-limit";

export interface LeadRow {
  id: string;
  name: string;
  phone: string;
  email: string;
  projectSlug: string;
  projectName: string;
  developerSlug: string;
  destination: string;
  budget: string;
  notes: string;
  status: string;
  createdAt: string;
}

export interface LeadProjectInfo {
  projectName?: string;
  developerSlug?: string;
  destination?: string;
}

export type InsertLeadResult = { error: { message?: string } | null };

export interface SaveLeadDeps {
  /** Null when no database is configured. A null here means we cannot save. */
  insertLead: ((row: LeadRow) => Promise<InsertLeadResult>) | null;
  allowPrivateContact?: boolean;
  resolveProject?: (slug: string) => LeadProjectInfo | undefined;
  rateLimit?: RateLimiter;
  clientKey?: string;
  now?: () => number;
  log?: (message: string, error?: unknown) => void;
}

const MAX = {
  name: 100,
  phone: 35,
  email: 120,
  notes: 1000,
  budget: 60,
  slug: 100,
  projectName: 120,
};

function sanitizeString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .trim()
    .replace(/<[^>]*>?/gm, "")
    .replace(/[\u0000-\u0008\u000B-\u000C\u000E-\u001F]/g, "")
    .slice(0, maxLength);
}

function json(body: unknown, status: number, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...headers },
  });
}

export async function handleSaveLead(request: Request, deps: SaveLeadDeps): Promise<Response> {
  const now = deps.now ?? Date.now;
  const log = deps.log ?? ((message: string, error?: unknown) => console.error(message, error));

  let payload: any;
  try {
    payload = await request.json();
  } catch {
    return json({ error: "Invalid request body." }, 400);
  }

  if (!payload || typeof payload !== "object") {
    return json({ error: "Invalid request body." }, 400);
  }

  // Honeypot: a real person never fills these. Answer normally and store nothing.
  if (payload.website_hp || payload.fax_hp || payload.company_hp) {
    return json({ success: true }, 200);
  }

  if (deps.rateLimit) {
    const verdict = deps.rateLimit.check(deps.clientKey || "unknown");
    if (!verdict.allowed) {
      return json({ error: "Too many requests. Please try again in a few minutes." }, 429, {
        "Retry-After": String(verdict.retryAfterSeconds),
      });
    }
  }

  const name = sanitizeString(payload.name, MAX.name);
  const phone = sanitizeString(payload.phone, MAX.phone);

  if (name.length < 2 || phone.length < 6) {
    return json({ error: "Please provide a valid name and phone number." }, 400);
  }

  const privateContact = payload.source === "contact";
  if (privateContact && !deps.allowPrivateContact) {
    return json({ error: "Contact form is temporarily unavailable. Please use WhatsApp." }, 503);
  }
  const projectSlug = privateContact
    ? "atlas-contact-inbox"
    : sanitizeString(payload.projectSlug || payload.project || payload.interest, MAX.slug);
  if (!privateContact && projectSlug === "atlas-contact-inbox") {
    return json({ error: "Invalid lead source." }, 400);
  }
  const resolved =
    projectSlug && deps.resolveProject ? deps.resolveProject(projectSlug) : undefined;

  const row: LeadRow = {
    id: sanitizeString(payload.id, 64) || `lead-${now()}-${Math.random().toString(36).slice(2, 7)}`,
    name,
    phone,
    email: sanitizeString(payload.email, MAX.email),
    projectSlug,
    projectName: privateContact
      ? "Contact form"
      : sanitizeString(payload.projectName, MAX.projectName) || resolved?.projectName || "",
    developerSlug: privateContact
      ? ""
      : sanitizeString(payload.developerSlug, MAX.slug) || resolved?.developerSlug || "",
    destination: sanitizeString(payload.destination, MAX.slug) || resolved?.destination || "",
    budget: sanitizeString(payload.budget, MAX.budget),
    notes: sanitizeString(payload.notes || payload.message, MAX.notes),
    status: "new",
    createdAt: new Date(now()).toISOString(),
  };

  if (!deps.insertLead) {
    log("[lead-capture] No database configured: refusing to claim the lead was saved.", {
      projectSlug: row.projectSlug,
    });
    return json(
      {
        error:
          "Lead capture is temporarily unavailable. Please try again later or contact us directly.",
      },
      503,
    );
  }

  try {
    const { error } = await deps.insertLead(row);
    if (error) {
      log("[lead-capture] Database rejected the lead.", error);
      return json({ error: "We could not save your request. Please try again." }, 502);
    }
  } catch (err) {
    log("[lead-capture] Database write threw.", err);
    return json({ error: "We could not save your request. Please try again." }, 502);
  }

  return json({ success: true }, 200);
}
