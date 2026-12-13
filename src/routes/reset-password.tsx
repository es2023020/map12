import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Shell } from "@/components/layout/Shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/lib/supabase";
import { AlertCircle, CheckCircle2, KeyRound, Mail, ShieldCheck } from "lucide-react";

// One page, two states, for the one flow that covers both "I have never set a
// password" and "I forgot it". Asking for the link looks identical in both
// cases, and the answer is identical whether or not the address has an
// account, so this cannot be used to find out who is registered.
export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Set or reset your password — Property Atlas" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ResetPasswordPage,
});

type Mode = "checking" | "request" | "set" | "sent" | "done";

function ResetPasswordPage() {
  const [mode, setMode] = useState<Mode>("checking");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // Arriving from the email link leaves a recovery session behind. If one is
  // there, this is the set-password step; if not, this is the request step.
  useEffect(() => {
    let cancelled = false;
    async function check() {
      if (!supabase) {
        if (!cancelled) setMode("request");
        return;
      }
      const { data } = await supabase.auth.getSession();
      if (cancelled) return;
      setMode(data?.session ? "set" : "request");
    }
    void check();
    return () => {
      cancelled = true;
    };
  }, []);

  const requestLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.trim()) {
      setError("Enter the email address on your account.");
      return;
    }
    if (!supabase) {
      setError("Sign-in is not configured for this build.");
      return;
    }
    setBusy(true);
    try {
      const { error: sendError } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      // A refused send is shown plainly; a send to an address with no account
      // looks the same as a successful one, on purpose.
      if (sendError && !/rate|limit/i.test(sendError.message)) {
        setError(sendError.message);
        return;
      }
      setMode("sent");
    } catch {
      setError("Could not reach the server. Try again.");
    } finally {
      setBusy(false);
    }
  };

  const setNewPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password.length < 10) {
      setError("Use at least 10 characters.");
      return;
    }
    if (password !== confirm) {
      setError("The two passwords do not match.");
      return;
    }
    if (!supabase) {
      setError("Sign-in is not configured for this build.");
      return;
    }
    setBusy(true);
    try {
      const { error: updateError } = await supabase.auth.updateUser({ password });
      if (updateError) {
        setError(updateError.message);
        return;
      }
      setPassword("");
      setConfirm("");
      setMode("done");
    } catch {
      setError("Could not reach the server. Try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Shell>
      <div className="mx-auto max-w-xl px-4 py-16">
        <div className="rounded-3xl border border-border bg-card p-8 shadow-soft-xl space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/15 text-accent">
              <KeyRound className="h-8 w-8" />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-accent">
              <ShieldCheck className="h-3.5 w-3.5" /> Password
            </span>
            <h1 className="font-display text-2xl font-extrabold text-primary">
              {mode === "set" ? "Choose a new password" : "Set or reset your password"}
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {mode === "set"
                ? "Pick a password for your account. You will be signed in straight away."
                : "Enter your email and we will send you a one-time link. It works whether you have never set a password or you have forgotten it."}
            </p>
          </div>

          {error && (
            <div className="rounded-xl bg-destructive/10 border border-destructive/20 p-3 text-xs text-destructive flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {mode === "checking" && <p className="text-xs text-muted-foreground text-center">Checking…</p>}

          {mode === "request" && (
            <form onSubmit={requestLink} className="space-y-4">
              <div>
                <Label htmlFor="reset-email" className="text-xs font-semibold">
                  Email
                </Label>
                <div className="relative mt-1.5">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="reset-email"
                    type="email"
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="pl-9 rounded-xl text-sm"
                    required
                  />
                </div>
              </div>
              <Button
                type="submit"
                disabled={busy}
                className="w-full rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 py-2.5 font-bold"
              >
                {busy ? "Sending…" : "Send me a one-time link"}
              </Button>
            </form>
          )}

          {mode === "sent" && (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-700 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>
                If that address has an account, a link is on its way. Open it and set your password.
              </span>
            </div>
          )}

          {mode === "set" && (
            <form onSubmit={setNewPassword} className="space-y-4">
              <div>
                <Label htmlFor="reset-new" className="text-xs font-semibold">
                  New password
                </Label>
                <Input
                  id="reset-new"
                  type="password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 10 characters"
                  className="mt-1.5 rounded-xl text-sm"
                  required
                  minLength={10}
                />
              </div>
              <div>
                <Label htmlFor="reset-confirm" className="text-xs font-semibold">
                  Repeat the password
                </Label>
                <Input
                  id="reset-confirm"
                  type="password"
                  autoComplete="new-password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="Same password again"
                  className="mt-1.5 rounded-xl text-sm"
                  required
                  minLength={10}
                />
              </div>
              <Button
                type="submit"
                disabled={busy}
                className="w-full rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 py-2.5 font-bold"
              >
                {busy ? "Saving…" : "Save password and sign in"}
              </Button>
            </form>
          )}

          {mode === "done" && (
            <div className="space-y-4 text-center">
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-700 flex items-center gap-2 justify-center">
                <CheckCircle2 className="h-4 w-4" />
                <span>Password saved. You are signed in.</span>
              </div>
              <Link
                to="/dashboard"
                className="inline-flex items-center rounded-xl bg-accent px-4 py-2 text-sm font-bold text-accent-foreground"
              >
                Go to the dashboard
              </Link>
            </div>
          )}

          <p className="text-center text-[11px] text-muted-foreground">
            <Link to="/auth" className="underline">
              Back to sign in
            </Link>
          </p>
        </div>
      </div>
    </Shell>
  );
}
