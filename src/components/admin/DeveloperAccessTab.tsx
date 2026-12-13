import { useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";
import { developers } from "@/data/developers";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, CheckCircle2, Copy, KeyRound, Mail, Search, Send } from "lucide-react";

interface InviteResult {
  developerSlug: string;
  developerName: string;
  email: string;
  expiresAt: string;
  inviteUrl: string;
}

interface ActiveAccount {
  email: string;
  developerSlug: string;
  role: string | null;
}

async function adminToken(): Promise<string> {
  if (!supabase) return "";
  const { data } = await supabase.auth.getSession();
  return data?.session?.access_token || "";
}

function formatExpiry(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * Creates single-use, expiring developer invites. The portal passcode that
 * used to be derived from the developer slug is gone: an account now exists
 * only because an admin sent an invite to a named person, and that person set
 * their own password.
 */
export function DeveloperAccessTab() {
  const [query, setQuery] = useState("");
  const [selectedSlug, setSelectedSlug] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [invite, setInvite] = useState<InviteResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [accounts, setAccounts] = useState<ActiveAccount[]>([]);
  const [accountsNote, setAccountsNote] = useState("");

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = developers.filter((d) => !q || d.name.toLowerCase().includes(q) || d.slug.includes(q));
    return list.slice(0, 8);
  }, [query]);

  const selectedDeveloper = useMemo(
    () => developers.find((d) => d.slug === selectedSlug) || null,
    [selectedSlug],
  );

  const sendInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInvite(null);
    setCopied(false);

    if (!selectedDeveloper) {
      setError("Choose the developer this person works for.");
      return;
    }
    if (!email.trim()) {
      setError("Enter the email address of the person who will sign in.");
      return;
    }

    const token = await adminToken();
    if (!token) {
      setError("Sign in with your admin account first.");
      return;
    }

    setBusy(true);
    try {
      const response = await fetch("/api/developer/invites", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          developerSlug: selectedDeveloper.slug,
          developerName: selectedDeveloper.name,
          email: email.trim().toLowerCase(),
        }),
      });
      const payload = (await response.json().catch(() => null)) as
        | (InviteResult & { error?: string })
        | null;

      if (!response.ok) {
        setError(payload?.error || `Could not create the invite (HTTP ${response.status}).`);
        return;
      }

      setInvite(payload as InviteResult);
      setAccounts((current) => [
        { email: payload?.email || "", developerSlug: payload?.developerSlug || "", role: "developer" },
        ...current,
      ]);
    } catch {
      setError("Could not reach the server. Try again.");
    } finally {
      setBusy(false);
    }
  };

  const copyLink = async () => {
    if (!invite) return;
    try {
      await navigator.clipboard.writeText(invite.inviteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setError("Could not copy. Select the link and copy it by hand.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-card p-6 shadow-soft space-y-2">
        <h2 className="font-display text-lg font-bold text-foreground flex items-center gap-2">
          <KeyRound className="h-4 w-4 text-accent" /> Developer portal access
        </h2>
        <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl">
          Each developer portal is opened with a named account. Send an invite to one person at one
          developer; they set their own password and can then sign in. The invite works once, only
          for that email, and expires after seven days. Nobody at Property Atlas can see the
          password, and there is no shared code to pass around.
        </p>
      </div>

      <form onSubmit={sendInvite} className="rounded-2xl border border-border bg-card p-6 shadow-soft space-y-4">
        {error && (
          <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div>
          <Label htmlFor="invite-developer-search" className="text-xs font-semibold">
            Developer
          </Label>
          <div className="relative mt-1.5">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              id="invite-developer-search"
              value={selectedDeveloper ? selectedDeveloper.name : query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedSlug("");
              }}
              placeholder="Search the developer list…"
              className="pl-8 h-9 rounded-xl text-xs"
            />
          </div>
          {!selectedDeveloper && query.trim().length > 0 && (
            <div className="mt-1.5 divide-y divide-border/60 rounded-xl border border-border bg-background">
              {matches.length === 0 ? (
                <p className="p-3 text-xs text-muted-foreground">No developer matches that name.</p>
              ) : (
                matches.map((developer) => (
                  <button
                    key={developer.slug}
                    type="button"
                    onClick={() => {
                      setSelectedSlug(developer.slug);
                      setQuery("");
                    }}
                    className="w-full text-left px-3 py-2 text-xs hover:bg-secondary/40"
                  >
                    <span className="font-semibold text-foreground">{developer.name}</span>
                    <span className="ml-2 font-mono text-[10px] text-muted-foreground">
                      {developer.slug}
                    </span>
                  </button>
                ))
              )}
            </div>
          )}
          {selectedDeveloper && (
            <p className="mt-1 text-[11px] text-muted-foreground font-mono">{selectedDeveloper.slug}</p>
          )}
        </div>

        <div>
          <Label htmlFor="invite-email" className="text-xs font-semibold">
            Email of the person who will sign in
          </Label>
          <div className="relative mt-1.5">
            <Mail className="absolute left-3 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              id="invite-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@developer.com"
              className="pl-8 h-9 rounded-xl text-xs"
              required
            />
          </div>
        </div>

        <Button
          type="submit"
          disabled={busy}
          className="rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 font-bold text-xs gap-1.5"
        >
          <Send className="h-3.5 w-3.5" /> {busy ? "Creating…" : "Create invite link"}
        </Button>
      </form>

      {invite && (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-6 space-y-3">
          <div className="flex items-center gap-2 text-emerald-700 text-sm font-bold">
            <CheckCircle2 className="h-4 w-4" /> Invite ready for {invite.developerName}
          </div>
          <p className="text-xs text-muted-foreground">
            Send this link to {invite.email}. It works once and expires{" "}
            {formatExpiry(invite.expiresAt)}. It is shown here and nowhere else, so copy it now.
          </p>
          <div className="flex flex-col sm:flex-row gap-2">
            <Input readOnly value={invite.inviteUrl} className="rounded-xl text-xs font-mono" />
            <Button
              type="button"
              onClick={copyLink}
              variant="outline"
              className="rounded-xl text-xs gap-1.5 shrink-0"
            >
              <Copy className="h-3.5 w-3.5" /> {copied ? "Copied" : "Copy link"}
            </Button>
          </div>
        </div>
      )}

      {accounts.length > 0 && (
        <div className="rounded-2xl border border-border bg-card p-6 space-y-2">
          <h3 className="text-sm font-bold text-foreground">Invited in this session</h3>
          <ul className="space-y-1">
            {accounts.map((account) => (
              <li key={`${account.developerSlug}-${account.email}`} className="text-xs text-muted-foreground">
                <span className="font-semibold text-foreground">{account.email}</span> · {account.developerSlug}
              </li>
            ))}
          </ul>
        </div>
      )}

      {accountsNote && <p className="text-xs text-muted-foreground">{accountsNote}</p>}
    </div>
  );
}
