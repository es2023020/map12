// Server-side authority for the developer portal.
//
// The rule this module exists to enforce: a developer portal request is
// answered only after the server has established, from the caller's own
// Supabase Auth token, which developer that person belongs to. Nothing the
// browser says about itself is trusted, and the developer slug a request asks
// for is a request, never a permission.
//
// Two gates, deliberately independent:
//   1. this module: token -> auth user -> profiles row -> developer_slug
//   2. the database: every portal read and write runs with the caller's own
//      token, so the RLS policies in
//      supabase/migrations/20261213150000_developer_portal_membership.sql
//      apply as a second, unavoidable check.
//
// Kept free of imports that only exist on the server beyond @supabase/supabase-js
// so the route handlers can use it directly on every runtime the app targets.

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/** The account that owns the site. Kept in one place, on the server only. */
const OWNER_EMAILS = ["elsayedshoeip70@gmail.com"];

export interface CallerIdentity {
  userId: string;
  email: string;
  role: "admin" | "broker" | "developer" | "client" | null;
  /** The one developer this account is a member of. Null for admins. */
  developerSlug: string | null;
  isAdmin: boolean;
}

export interface ApiFailure {
  status: 400 | 401 | 403 | 404 | 409 | 410 | 429 | 500 | 503;
  code: string;
  error: string;
  details?: Record<string, unknown>;
}

export type AuthResult = { ok: true; identity: CallerIdentity } | { ok: false; failure: ApiFailure };

export interface AuthDeps {
  /** Resolves a bearer token to a real auth user, or null when it is not valid. */
  getUser: (token: string) => Promise<{ userId: string; email: string } | null>;
  /** Reads the caller's profile row. Server-side lookup, never the client's. */
  getProfile: (
    userId: string,
  ) => Promise<{ role: string | null; developerSlug: string | null } | null>;
}

// ---------------------------------------------------------------------------
// Environment
// ---------------------------------------------------------------------------

function env(name: string): string {
  const fromProcess = typeof process !== "undefined" ? process.env?.[name] : undefined;
  if (fromProcess) return fromProcess;
  const viteEnv = (import.meta as { env?: Record<string, string | undefined> }).env;
  return viteEnv?.[name] ?? "";
}

export function supabaseUrl(): string {
  return env("SUPABASE_URL") || env("VITE_SUPABASE_URL");
}

export function supabaseAnonKey(): string {
  return env("SUPABASE_ANON_KEY") || env("VITE_SUPABASE_ANON_KEY");
}

export function supabaseServiceKey(): string {
  return env("SUPABASE_SERVICE_ROLE_KEY");
}

/** A client that acts as the caller, so RLS applies to everything it does. */
export function callerClient(accessToken: string): SupabaseClient | null {
  const url = supabaseUrl();
  const key = supabaseAnonKey();
  if (!url || !key || !accessToken) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: `Bearer ${accessToken}` } },
  });
}

/** The service-role client. Bypasses RLS: only for invites and profile writes. */
export function serverClient(): SupabaseClient | null {
  const url = supabaseUrl();
  const key = supabaseServiceKey();
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

// ---------------------------------------------------------------------------
// Authentication
// ---------------------------------------------------------------------------

export function bearerToken(request: Request): string | null {
  const header = request.headers.get("Authorization") || request.headers.get("authorization");
  if (!header || !header.toLowerCase().startsWith("bearer ")) return null;
  const token = header.slice(7).trim();
  return token.length > 0 ? token : null;
}

export function defaultAuthDeps(): AuthDeps {
  const admin = serverClient();
  const verifier =
    admin ??
    (supabaseUrl() && supabaseAnonKey()
      ? createClient(supabaseUrl(), supabaseAnonKey(), {
          auth: { persistSession: false, autoRefreshToken: false },
        })
      : null);

  return {
    async getUser(token) {
      if (!verifier) return null;
      const { data, error } = await verifier.auth.getUser(token);
      if (error || !data?.user) return null;
      return { userId: data.user.id, email: (data.user.email || "").toLowerCase() };
    },
    async getProfile(userId) {
      if (!verifier) return null;
      const { data, error } = await verifier
        .from("profiles")
        .select("role, developer_slug")
        .eq("id", userId)
        .maybeSingle();
      if (error || !data) return null;
      return {
        role: (data as { role?: string | null }).role ?? null,
        developerSlug: (data as { developer_slug?: string | null }).developer_slug ?? null,
      };
    },
  };
}

const UNAUTHENTICATED: ApiFailure = {
  status: 401,
  code: "unauthenticated",
  error: "Sign in with your Property Atlas developer account to open the portal.",
};

/**
 * Establishes who is calling. Returns the identity, or the exact refusal to
 * send back. The role comes from the profiles row, never from user_metadata:
 * user_metadata is writable by the signed-in user, so it can only ever be a
 * hint, never an authority.
 */
export async function authenticateCaller(
  request: Request,
  deps: AuthDeps = defaultAuthDeps(),
): Promise<AuthResult> {
  const token = bearerToken(request);
  if (!token) return { ok: false, failure: UNAUTHENTICATED };

  const user = await deps.getUser(token);
  if (!user) {
    return {
      ok: false,
      failure: {
        status: 401,
        code: "invalid_session",
        error: "Your session is not valid or has expired. Sign in again.",
      },
    };
  }

  const profile = await deps.getProfile(user.userId);
  const email = user.email.toLowerCase();
  const role = (profile?.role ?? null) as CallerIdentity["role"];
  const isAdmin = role === "admin" || OWNER_EMAILS.includes(email);

  return {
    ok: true,
    identity: {
      userId: user.userId,
      email,
      role,
      developerSlug: role === "developer" ? (profile?.developerSlug ?? null) : null,
      isAdmin,
    },
  };
}

// ---------------------------------------------------------------------------
// Scope: which developer's data may this call touch?
// ---------------------------------------------------------------------------

export function requestedSlug(request: Request): string {
  try {
    const url = new URL(request.url);
    return (url.searchParams.get("dev") || url.searchParams.get("developer") || "").trim();
  } catch {
    return "";
  }
}

export type ScopeResult = { ok: true; slug: string; isAdmin: boolean } | { ok: false; failure: ApiFailure };

/**
 * The single place that decides whether a caller may touch a developer's data.
 *
 * A developer may only ever reach their own slug, and asking for someone
 * else's is refused with 403 rather than quietly rewritten to their own: the
 * refusal is the behaviour we want to be able to demonstrate.
 */
export function resolveDeveloperScope(identity: CallerIdentity, requested: string): ScopeResult {
  const wanted = requested.trim();

  if (identity.isAdmin) {
    if (!wanted) {
      return {
        ok: false,
        failure: {
          status: 400,
          code: "developer_required",
          error: "Choose which developer to view.",
        },
      };
    }
    return { ok: true, slug: wanted, isAdmin: true };
  }

  if (identity.role !== "developer") {
    return {
      ok: false,
      failure: {
        status: 403,
        code: "developer_portal_forbidden",
        error: "This account is not a developer account.",
      },
    };
  }

  if (!identity.developerSlug) {
    return {
      ok: false,
      failure: {
        status: 403,
        code: "developer_membership_missing",
        error: "This account is not linked to a developer. Ask Property Atlas to re-send your invite.",
      },
    };
  }

  if (wanted && wanted !== identity.developerSlug) {
    return {
      ok: false,
      failure: {
        status: 403,
        code: "developer_scope_denied",
        error: "Your account is not a member of this developer's portal.",
        details: { requestedDeveloper: wanted, yourDeveloper: identity.developerSlug },
      },
    };
  }

  return { ok: true, slug: identity.developerSlug, isAdmin: false };
}

// ---------------------------------------------------------------------------
// Responses
// ---------------------------------------------------------------------------

export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

export function failureResponse(failure: ApiFailure): Response {
  return jsonResponse(
    { error: failure.error, code: failure.code, ...(failure.details || {}) },
    failure.status,
  );
}

// ---------------------------------------------------------------------------
// Invites
// ---------------------------------------------------------------------------

export const INVITE_TTL_DAYS = 7;

export function inviteExpiry(now: Date = new Date()): Date {
  return new Date(now.getTime() + INVITE_TTL_DAYS * 24 * 60 * 60 * 1000);
}

/** 32 bytes of randomness, url-safe. The invite link carries this. */
export function createInviteToken(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

export function looksLikeEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

/** A password the developer sets for themselves, never one we generate or show. */
export function passwordProblem(password: string, email: string, slug: string): string | null {
  if (password.length < 10) return "Use at least 10 characters.";
  const lowered = password.toLowerCase();
  if (email && lowered === email.toLowerCase()) return "The password cannot be your email address.";
  if (email && lowered.includes(email.split("@")[0].toLowerCase()) && email.split("@")[0].length >= 4) {
    return "The password cannot contain your email address.";
  }
  if (slug && lowered.includes(slug.toLowerCase().replace(/-/g, ""))) {
    return "The password cannot contain your company name.";
  }
  return null;
}

export function inviteUrl(origin: string, token: string): string {
  const base = origin.replace(/\/+$/, "");
  return `${base}/developer-invite?token=${encodeURIComponent(token)}`;
}

export function originOf(request: Request): string {
  try {
    const url = new URL(request.url);
    const forwardedHost = request.headers.get("x-forwarded-host");
    const forwardedProto = request.headers.get("x-forwarded-proto");
    if (forwardedHost) return `${forwardedProto || url.protocol.replace(":", "")}://${forwardedHost}`;
    return url.origin;
  } catch {
    return "";
  }
}
