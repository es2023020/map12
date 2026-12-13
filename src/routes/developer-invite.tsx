import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Shell } from "@/components/layout/Shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/lib/supabase";
import { AlertCircle, Building2, CheckCircle2, KeyRound, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/developer-invite")({
  validateSearch: (search: Record<string, unknown>) => ({
    token: typeof search.token === "string" ? search.token : "",
  }),
  head: () => ({
    meta: [
      { title: "Set up your developer account — Property Atlas" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: DeveloperInvitePage,
});

function DeveloperInvitePage() {
  const { token } = Route.useSearch();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ email: string; developerSlug: string } | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!token) {
      setError("This link is missing its invite token. Ask Property Atlas for a new invite.");
      return;
    }
    if (password !== confirm) {
      setError("The two passwords do not match.");
      return;
    }

    setBusy(true);
    try {
      const response = await fetch("/api/developer/invites/accept", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password, fullName: fullName.trim() }),
      });
      const payload = (await response.json().catch(() => null)) as
        | { email?: string; developerSlug?: string; error?: string }
        | null;

      if (!response.ok) {
        setError(payload?.error || "Could not set up the account. Ask Property Atlas for a new invite.");
        return;
      }

      setDone({
        email: payload?.email || "",
        developerSlug: payload?.developerSlug || "",
      });

      // Sign in straight away so the developer lands on their portal.
      if (supabase && payload?.email) {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: payload.email,
          password,
        });
        if (!signInError) {
          setTimeout(() => {
            navigate({
              to: (`/developer-portal?dev=${payload.developerSlug || ""}` as any),
            });
          }, 900);
        }
      }
      setPassword("");
      setConfirm("");
    } catch {
      setError("Could not reach Property Atlas. Check your connection and try again.");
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
              <Building2 className="h-8 w-8" />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-accent">
              <ShieldCheck className="h-3.5 w-3.5" /> Developer portal invite
            </span>
            <h1 className="font-display text-2xl font-extrabold text-primary">
              Set up your developer account
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              This invite belongs to one company and one email address. Set a password and it
              becomes your sign-in for the Property Atlas developer portal.
            </p>
          </div>

          {done ? (
            <div className="space-y-4 text-center">
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-700 flex items-center gap-2 justify-center">
                <CheckCircle2 className="h-4 w-4" />
                <span>Your account is ready. Opening your portal…</span>
              </div>
              <Link
                to={(("/developer-portal" + (done.developerSlug ? `?dev=${done.developerSlug}` : "")) as any)}
                className="inline-flex items-center rounded-xl bg-accent px-4 py-2 text-sm font-bold text-accent-foreground"
              >
                Open the developer portal
              </Link>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              {error && (
                <div className="rounded-xl bg-destructive/10 border border-destructive/20 p-3 text-xs text-destructive flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <Label htmlFor="invite-name" className="text-xs font-semibold">
                  Your name
                </Label>
                <Input
                  id="invite-name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full name"
                  className="mt-1.5 rounded-xl text-sm"
                />
              </div>

              <div>
                <Label htmlFor="invite-password" className="text-xs font-semibold">
                  Password
                </Label>
                <div className="relative mt-1.5">
                  <KeyRound className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="invite-password"
                    type="password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 10 characters"
                    className="pl-9 rounded-xl text-sm"
                    required
                    minLength={10}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="invite-confirm" className="text-xs font-semibold">
                  Repeat the password
                </Label>
                <Input
                  id="invite-confirm"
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
                {busy ? "Setting up…" : "Create my account"}
              </Button>

              <p className="text-[11px] text-muted-foreground leading-relaxed text-center">
                Already set up? <Link to="/developer-portal" search={{ dev: "" }} className="underline">Sign in to the portal</Link>.
              </p>
            </form>
          )}
        </div>
      </div>
    </Shell>
  );
}
