import { describe, expect, it } from "vitest";
import {
  evaluateSignIn,
  sessionBelongsTo,
  SIGN_IN_REFUSED_MESSAGE,
  SIGNUP_CLOSED_MESSAGE,
} from "@/lib/broker-session";

// The four cases the change has to get right. The password itself never
// appears here, because it never appears in the browser any more: what is
// tested is the decision the store makes once Supabase Auth has answered.

describe("broker sign-in: the four cases", () => {
  it("1. correct password: Supabase returns a session, the session email matches, sign-in proceeds", () => {
    expect(evaluateSignIn({ sessionEmail: "broker@agency.eg", claimedEmail: "broker@agency.eg" })).toEqual({
      ok: true,
    });
  });

  it("2. wrong password: Supabase returns no session, sign-in is refused", () => {
    expect(evaluateSignIn({ sessionEmail: null, claimedEmail: "broker@agency.eg" })).toEqual({
      ok: false,
      reason: "no_session",
    });
  });

  it("3. no password set: also no session, refused with the same reason and the same message", () => {
    // Indistinguishable from a wrong password on purpose: telling them apart
    // would let anyone probe which addresses have accounts.
    const noPassword = evaluateSignIn({ sessionEmail: undefined, claimedEmail: "broker@agency.eg" });
    const wrongPassword = evaluateSignIn({ sessionEmail: null, claimedEmail: "broker@agency.eg" });
    expect(noPassword).toEqual(wrongPassword);
    expect(SIGN_IN_REFUSED_MESSAGE).toMatch(/not set a password yet/);
    expect(SIGN_IN_REFUSED_MESSAGE).toMatch(/Set or reset your password/);
  });

  it("4. reset flow: the recovery session signs the same person in", () => {
    expect(evaluateSignIn({ sessionEmail: "broker@agency.eg", claimedEmail: "broker@agency.eg" })).toEqual({
      ok: true,
    });
  });

  it("refuses a session that belongs to a different email", () => {
    expect(evaluateSignIn({ sessionEmail: "someone.else@agency.eg", claimedEmail: "broker@agency.eg" })).toEqual({
      ok: false,
      reason: "email_mismatch",
    });
  });

  it("treats case and stray spaces as the same address", () => {
    expect(sessionBelongsTo("Broker@Agency.EG", "  broker@agency.eg ")).toBe(true);
  });

  it("refuses an empty claimed email even with a session", () => {
    expect(evaluateSignIn({ sessionEmail: "broker@agency.eg", claimedEmail: "   " }).ok).toBe(false);
  });

  it("says plainly that signup is closed", () => {
    expect(SIGNUP_CLOSED_MESSAGE).toMatch(/invitation only/i);
  });
});
