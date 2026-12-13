// The rule for broker and agent sign-in, in one place so it can be tested and
// so no screen can accidentally reintroduce a password comparison.
//
// A password is never checked in the browser. The browser has no stored hash to
// check it against, and it never will: the only place a password is verified is
// Supabase Auth, on the server, against its own hash. What this module decides
// is narrower and answerable: given the session Supabase just gave us, is the
// person who is now signed in the same person the screen claims to be signing
// in? If there is no session, or the session belongs to someone else, the
// answer is no and the store refuses.
//
// Consequences, deliberately:
//   - Typing anything at all into the password field cannot open an account.
//   - An account with no password set behaves exactly like a wrong password,
//     because both produce "no session". One message, one recovery path, and
//     no way to probe which email addresses exist.

export interface SignInCheck {
  /** The email of the session Supabase handed back, or null when there is none. */
  sessionEmail: string | null | undefined;
  /** The email the person typed into the sign-in form. */
  claimedEmail: string;
}

export type SignInVerdict = { ok: true } | { ok: false; reason: "no_session" | "email_mismatch" };

export const SIGN_IN_REFUSED_MESSAGE =
  "That email and password did not match an account. If you have not set a password yet, or you have forgotten it, use Set or reset your password below.";

export const SIGNUP_CLOSED_MESSAGE =
  "Signup is closed. Property Atlas access is by invitation only.";

function normalize(value: string | null | undefined): string {
  return (value || "").trim().toLowerCase();
}

export function evaluateSignIn({ sessionEmail, claimedEmail }: SignInCheck): SignInVerdict {
  const claimed = normalize(claimedEmail);
  const session = normalize(sessionEmail);

  if (!session) return { ok: false, reason: "no_session" };
  if (!claimed || session !== claimed) return { ok: false, reason: "email_mismatch" };
  return { ok: true };
}

/** True only when a verified session exists for exactly this email. */
export function sessionBelongsTo(sessionEmail: string | null | undefined, email: string): boolean {
  return evaluateSignIn({ sessionEmail, claimedEmail: email }).ok;
}
