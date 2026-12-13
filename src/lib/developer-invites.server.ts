// Invite flow for developer portal accounts.
//
// Creating an invite is an admin action: it needs either ADMIN_API_TOKEN or a
// signed-in admin. Redeeming one is public but single-use, expiring, and bound
// to one developer slug and one email address at creation time.
//
// The invite token itself never touches the database: only its SHA-256 hash is
// stored, so a leaked database dump does not hand out working invite links.

import { verifyAdminRequest } from "./server-auth";
import {
  createInviteToken,
  inviteExpiry,
  inviteUrl,
  looksLikeEmail,
  normalizeEmail,
  originOf,
  passwordProblem,
  serverClient,
  sha256Hex,
  jsonResponse,
  failureResponse,
  type ApiFailure,
} from "./developer-auth.server";
import { createRateLimiter } from "./rate-limit";

const acceptLimiter = createRateLimiter({ limit: 20, windowMs: 60 * 60 * 1000 });
const inviteLimiter = createRateLimiter({ limit: 60, windowMs: 60 * 60 * 1000 });

function clientKeyFrom(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for") || "";
  const first = forwarded.split(",")[0].trim();
  return first || request.headers.get("x-real-ip") || "unknown";
}

interface InviteRow {
  id: string;
  developer_slug: string;
  email: string;
  expires_at: string;
  used_at: string | null;
}

/** POST /api/developer/invites  { developerSlug, email } - admin only. */
export async function handleCreateInvite(request: Request): Promise<Response> {
  const admin = await verifyAdminRequest(request);
  if (!admin.authorized) {
    return failureResponse({
      status: 403,
      code: "admin_required",
      error: admin.error || "Administrator access required.",
    });
  }

  const limit = inviteLimiter.check(`invite:${clientKeyFrom(request)}`);
  if (!limit.allowed) {
    return failureResponse({
      status: 429,
      code: "rate_limited",
      error: "Too many invites from this address. Try again later.",
    });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return failureResponse({ status: 400, code: "invalid_body", error: "Send a JSON body." });
  }

  const developerSlug = typeof body.developerSlug === "string" ? body.developerSlug.trim() : "";
  const email = normalizeEmail(typeof body.email === "string" ? body.email : "");

  if (!developerSlug) {
    return failureResponse({
      status: 400,
      code: "invalid_developer",
      error: "developerSlug is required.",
    });
  }
  if (!looksLikeEmail(email)) {
    return failureResponse({
      status: 400,
      code: "invalid_email",
      error: "Give a valid email address for the person who will sign in.",
    });
  }

  const supabase = serverClient();
  if (!supabase) {
    return failureResponse({
      status: 503,
      code: "invites_unavailable",
      error: "SUPABASE_SERVICE_ROLE_KEY is not set on the server, so invites cannot be created.",
    });
  }

  const { data: developer, error: developerError } = await supabase
    .from("developer_accounts")
    .select("slug, name")
    .eq("slug", developerSlug)
    .maybeSingle();

  if (developerError) {
    return failureResponse({
      status: 500,
      code: "data_unavailable",
      error: "Could not read developer accounts.",
      details: { reason: developerError.message },
    });
  }
  // A developer that has never been invited has no registry row yet. Create
  // one on the first invite, so the invite always points at a real slug and the
  // foreign key in developer_invites holds.
  let developerName = (developer as { name?: string } | null)?.name ?? "";
  if (!developer) {
    const suppliedName = typeof body.developerName === "string" ? body.developerName.trim() : "";
    if (!suppliedName) {
      return failureResponse({
        status: 404,
        code: "developer_not_found",
        error: `No developer account with slug "${developerSlug}". Send developerName to create one.`,
      });
    }
    const { error: createError } = await supabase.from("developer_accounts").insert({
      slug: developerSlug,
      name: suppliedName,
      email: `portal.${developerSlug}@propertyatlas.eg`,
      status: "active",
    });
    if (createError) {
      return failureResponse({
        status: 500,
        code: "developer_not_created",
        error: "Could not create the developer registry row.",
        details: { reason: createError.message },
      });
    }
    developerName = suppliedName;
  }

  // One live invite per (developer, email): the previous link stops working.
  await supabase
    .from("developer_invites")
    .delete()
    .eq("developer_slug", developerSlug)
    .ilike("email", email)
    .is("used_at", null);

  const token = createInviteToken();
  const tokenHash = await sha256Hex(token);
  const expiresAt = inviteExpiry();

  const { error: insertError } = await supabase.from("developer_invites").insert({
    developer_slug: developerSlug,
    email,
    token_hash: tokenHash,
    expires_at: expiresAt.toISOString(),
    created_by: (request.headers.get("x-admin-token") ? "admin-token" : "admin-session").slice(0, 60),
  });

  if (insertError) {
    return failureResponse({
      status: 500,
      code: "invite_not_created",
      error: "Could not create the invite.",
      details: { reason: insertError.message },
    });
  }

  return jsonResponse(
    {
      developerSlug,
      developerName: developerName || developerSlug,
      email,
      expiresAt: expiresAt.toISOString(),
      // The only copy of this link. It is shown once and never stored.
      inviteUrl: inviteUrl(originOf(request), token),
      note: "Send this link to the developer yourself. It works once, for this email only, until it expires.",
    },
    201,
  );
}

/** POST /api/developer/invites/accept  { token, password, fullName? } */
export async function handleAcceptInvite(request: Request): Promise<Response> {
  const limit = acceptLimiter.check(`accept:${clientKeyFrom(request)}`);
  if (!limit.allowed) {
    return failureResponse({
      status: 429,
      code: "rate_limited",
      error: "Too many attempts from this address. Try again later.",
    });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return failureResponse({ status: 400, code: "invalid_body", error: "Send a JSON body." });
  }

  const token = typeof body.token === "string" ? body.token.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const fullName = typeof body.fullName === "string" ? body.fullName.trim().slice(0, 120) : "";

  if (!token) {
    return failureResponse({
      status: 400,
      code: "invalid_token",
      error: "This invite link is missing its token.",
    });
  }

  const supabase = serverClient();
  if (!supabase) {
    return failureResponse({
      status: 503,
      code: "invites_unavailable",
      error: "Sign-in is not configured on the server.",
    });
  }

  const tokenHash = await sha256Hex(token);
  const { data: inviteData, error: inviteError } = await supabase
    .from("developer_invites")
    .select("id, developer_slug, email, expires_at, used_at")
    .eq("token_hash", tokenHash)
    .maybeSingle();

  if (inviteError) {
    return failureResponse({
      status: 500,
      code: "data_unavailable",
      error: "Could not check the invite.",
      details: { reason: inviteError.message },
    });
  }

  const invite = inviteData as InviteRow | null;
  if (!invite) {
    return failureResponse({
      status: 410,
      code: "invite_invalid",
      error: "This invite link is not valid. Ask Property Atlas for a new one.",
    });
  }
  if (invite.used_at) {
    return failureResponse({
      status: 410,
      code: "invite_used",
      error: "This invite has already been used. Sign in, or ask for a new invite.",
    });
  }
  if (new Date(invite.expires_at).getTime() < Date.now()) {
    return failureResponse({
      status: 410,
      code: "invite_expired",
      error: "This invite has expired. Ask Property Atlas for a new one.",
    });
  }

  const problem = passwordProblem(password, invite.email, invite.developer_slug);
  if (problem) {
    return failureResponse({ status: 400, code: "weak_password", error: problem });
  }

  // Create the named account. If one already exists for this email we only
  // proceed when it is the same developer, and we reset its password rather
  // than refusing: that keeps a re-issued invite from locking someone out.
  const { data: created, error: createError } = await supabase.auth.admin.createUser({
    email: invite.email,
    password,
    email_confirm: true,
    user_metadata: {
      role: "developer",
      developer_slug: invite.developer_slug,
      full_name: fullName || null,
    },
  });

  let userId = created?.user?.id ?? null;

  if (createError || !userId) {
    const alreadyExists = /already|exists|registered/i.test(createError?.message || "");
    if (!alreadyExists) {
      return failureResponse({
        status: 500,
        code: "account_not_created",
        error: "Could not create the account.",
        details: { reason: createError?.message || "unknown" },
      });
    }

    const { data: existingProfile } = await supabase
      .from("profiles")
      .select("id, role, developer_slug")
      .ilike("email", invite.email)
      .maybeSingle();

    const profile = existingProfile as
      | { id: string; role: string | null; developer_slug: string | null }
      | null;

    if (!profile || profile.role !== "developer" || profile.developer_slug !== invite.developer_slug) {
      return failureResponse({
        status: 409,
        code: "account_conflict",
        error:
          "An account already exists for this email that is not this developer's portal account. Ask Property Atlas to sort it out before trying again.",
      });
    }

    const { error: updateError } = await supabase.auth.admin.updateUserById(profile.id, {
      password,
      email_confirm: true,
      user_metadata: {
        role: "developer",
        developer_slug: invite.developer_slug,
        full_name: fullName || null,
      },
    });

    if (updateError) {
      return failureResponse({
        status: 500,
        code: "password_not_set",
        error: "Could not set the password on the existing account.",
        details: { reason: updateError.message },
      });
    }
    userId = profile.id;
  }

  // The membership record. Written with the service role on purpose: this is
  // the one place a developer_slug may be attached to an account.
  const { error: profileError } = await supabase.from("profiles").upsert(
    {
      id: userId,
      email: invite.email,
      role: "developer",
      developer_slug: invite.developer_slug,
      full_name: fullName || null,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "id" },
  );

  if (profileError) {
    return failureResponse({
      status: 500,
      code: "membership_not_saved",
      error: "The account was created but its portal membership could not be saved.",
      details: { reason: profileError.message },
    });
  }

  await supabase
    .from("developer_invites")
    .update({ used_at: new Date().toISOString() })
    .eq("id", invite.id);

  return jsonResponse({
    ok: true,
    email: invite.email,
    developerSlug: invite.developer_slug,
    message: "Your account is ready. Sign in with your email and the password you just set.",
  });
}
