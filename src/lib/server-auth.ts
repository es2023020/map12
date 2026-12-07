import { getSupabaseAdminClient } from "./supabase";

// Constant-time comparison without importing node:crypto, so this module stays
// usable on every runtime the app targets.
function tokensMatch(a: string, b: string): boolean {
  if (typeof a !== "string" || typeof b !== "string") return false;
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/**
 * Two ways in, and only two:
 *   1. ADMIN_API_TOKEN in the x-admin-token header (server-to-server, CI, scripts).
 *   2. A Supabase user token in the Authorization header, whose profile role is
 *      admin (or the owner account).
 *
 * The database service role key is deliberately NOT accepted as an admin secret
 * any more. It used to be, which made one leaked environment variable both full
 * database access and the password to endpoints that write files and run scripts.
 */
export async function verifyAdminRequest(request: Request): Promise<{ authorized: boolean; error?: string }> {
  const provided = request.headers.get("x-admin-token") || request.headers.get("x-admin-secret");

  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (provided && serviceKey && tokensMatch(provided, serviceKey)) {
    return {
      authorized: false,
      error: "The database service key is not accepted here. Send ADMIN_API_TOKEN as x-admin-token.",
    };
  }

  if (provided) {
    const adminToken = process.env.ADMIN_API_TOKEN;
    if (adminToken && tokensMatch(provided, adminToken)) {
      return { authorized: true };
    }
    return { authorized: false, error: "Invalid admin token" };
  }

  const authHeader = request.headers.get("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return { authorized: false, error: "Missing or malformed Authorization header" };
  }

  const token = authHeader.replace("Bearer ", "").trim();
  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    // Local development convenience, opt in explicitly. Never implied by NODE_ENV.
    if (process.env.ALLOW_INSECURE_ADMIN === "true") {
      return { authorized: true };
    }
    return { authorized: false, error: "Authentication service unavailable" };
  }

  try {
    const {
      data: { user },
      error: authErr,
    } = await supabase.auth.getUser(token);
    if (authErr || !user) {
      return { authorized: false, error: "Invalid or expired authorization token" };
    }

    if (user.email?.toLowerCase() === "elsayedshoeip70@gmail.com") {
      return { authorized: true };
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profile?.role === "admin") {
      return { authorized: true };
    }

    return { authorized: false, error: "Forbidden: Administrator role required" };
  } catch (err: any) {
    return { authorized: false, error: err?.message || "Authentication verification failed" };
  }
}
