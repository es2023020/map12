import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo, useEffect } from "react";
import { useStore } from "@/lib/store";
import { Shell } from "@/components/layout/Shell";
import { developers } from "@/data/developers";
import { compounds } from "@/data/compounds";
import { availability } from "@/data/availability";
import { supabase } from "@/lib/supabase";
import {
  Building2,
  MapPin,
  ExternalLink,
  Users,
  Search,
  CheckCircle2,
  Phone,
  Mail,
  Globe,
  PlusCircle,
  FileText,
  DollarSign,
  TrendingUp,
  Layers,
  Sparkles,
  ShieldCheck,
  Megaphone,
  MessageSquare,
  KeyRound,
  Edit3,
  Calendar,
  AlertCircle,
  Clock,
  LogOut,
  ChevronRight,
  ArrowRight,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/developer-portal")({
  validateSearch: (search: Record<string, unknown>) => ({
    dev: typeof search.dev === "string" ? search.dev : "",
  }),
  head: () => ({
    meta: [
      { title: "Master Developer Portal — Property Atlas" },
      {
        name: "description",
        content:
          "Official Property Atlas Master Developer Portal — private portfolio command center, customer inquiries pipeline, and official launch bulletin publisher.",
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: DeveloperPortalPage,
});

interface PortalSession {
  email: string;
  role: string | null;
  isAdmin: boolean;
  developerSlug: string | null;
  developerName: string | null;
  canChooseDeveloper: boolean;
}

interface PortalLead {
  id: string;
  name: string;
  phone: string;
  email?: string | null;
  projectName?: string | null;
  projectSlug?: string | null;
  developerSlug?: string | null;
  destination?: string | null;
  budget?: string | null;
  notes?: string | null;
  status?: string | null;
  createdAt?: string | null;
}

interface PortalAnnouncement {
  id: string;
  title: string;
  category: string;
  date: string;
  content: string;
  badge?: string | null;
}

interface PortalError {
  code?: string;
  error?: string;
  requestedDeveloper?: string;
  yourDeveloper?: string;
}

async function portalRequest<T>(
  path: string,
  token: string,
  init?: RequestInit,
): Promise<{ ok: boolean; status: number; data: T | null; error: PortalError | null }> {
  try {
    const response = await fetch(path, {
      ...init,
      headers: {
        ...(init?.body ? { "Content-Type": "application/json" } : {}),
        Authorization: `Bearer ${token}`,
        ...(init?.headers || {}),
      },
    });
    const payload = await response.json().catch(() => null);
    if (!response.ok) {
      return { ok: false, status: response.status, data: null, error: (payload as PortalError) || null };
    }
    return { ok: true, status: response.status, data: payload as T, error: null };
  } catch {
    return {
      ok: false,
      status: 0,
      data: null,
      error: { code: "network", error: "Could not reach the portal. Check your connection and try again." },
    };
  }
}

function formatAnnouncementDate(value?: string | null): string {
  if (!value) return "Just now";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Just now";
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function DeveloperPortalPage() {
  const { dev: devParam } = Route.useSearch();
  const storeSignOut = useStore((s) => s.signOut);

  const [token, setToken] = useState<string | null>(null);
  const [session, setSession] = useState<PortalSession | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [denied, setDenied] = useState<PortalError | null>(null);
  const [gateError, setGateError] = useState("");

  const [gateEmail, setGateEmail] = useState("");
  const [gatePassword, setGatePassword] = useState("");
  const [gateBusy, setGateBusy] = useState(false);

  const [selectedDevSlug, setSelectedDevSlug] = useState<string>("");
  const [devLeads, setDevLeads] = useState<PortalLead[]>([]);
  const [announcements, setAnnouncements] = useState<PortalAnnouncement[]>([]);
  const [dataError, setDataError] = useState("");

  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newCategory, setNewCategory] = useState("launch");
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [searchProjectQuery, setSearchProjectQuery] = useState("");

  const isAdmin = session?.isAdmin ?? false;
  const accountEmail = session?.email ?? "";

  // The server decides who you are. This asks it once per sign-in and then
  // keeps the token for the data calls; the browser never decides a role.
  useEffect(() => {
    let cancelled = false;

    async function loadSession() {
      if (!supabase) {
        if (!cancelled) {
          setGateError("Sign-in is not configured for this build.");
          setCheckingSession(false);
        }
        return;
      }

      const { data } = await supabase.auth.getSession();
      const accessToken = data?.session?.access_token ?? null;
      if (cancelled) return;

      if (!accessToken) {
        setToken(null);
        setSession(null);
        setCheckingSession(false);
        return;
      }

      setToken(accessToken);
      const result = await portalRequest<PortalSession>("/api/developer/session", accessToken);
      if (cancelled) return;

      if (result.ok && result.data) {
        setSession(result.data);
        setDenied(null);
        setSelectedDevSlug((current) => {
          if (result.data?.canChooseDeveloper) return current || devParam || result.data.developerSlug || "";
          return result.data?.developerSlug || "";
        });
      } else if (result.status === 403) {
        setSession(null);
        setDenied(result.error);
      } else {
        setSession(null);
        setGateError(result.error?.error || "Sign in again.");
      }
      setCheckingSession(false);
    }

    void loadSession();
    return () => {
      cancelled = true;
    };
  }, [devParam]);

  // Portal data comes from the API, which resolves the developer from the
  // session and refuses anything else before a single row is read.
  useEffect(() => {
    if (!token || !selectedDevSlug) return;
    let cancelled = false;
    const query = `?dev=${encodeURIComponent(selectedDevSlug)}`;

    async function loadPortalData() {
      const [leadResult, announcementResult] = await Promise.all([
        portalRequest<{ leads: PortalLead[] }>(`/api/developer/leads${query}`, token as string),
        portalRequest<{ announcements: PortalAnnouncement[] }>(
          `/api/developer/announcements${query}`,
          token as string,
        ),
      ]);
      if (cancelled) return;

      if (leadResult.status === 403 || announcementResult.status === 403) {
        setDenied(leadResult.error || announcementResult.error);
        setDevLeads([]);
        setAnnouncements([]);
        return;
      }

      setDenied(null);
      if (leadResult.ok && leadResult.data) {
        setDevLeads(leadResult.data.leads || []);
      } else if (leadResult.error?.error) {
        setDataError(leadResult.error.error);
      }

      if (announcementResult.ok && announcementResult.data) {
        setAnnouncements(
          (announcementResult.data.announcements || []).map((row) => ({
            id: row.id,
            title: row.title,
            category: row.category,
            date: formatAnnouncementDate(
              (row as unknown as { createdAt?: string | null }).createdAt,
            ),
            content: row.content,
            badge: row.badge || (row.category === "launch" ? "New Launch" : "Bulletin"),
          })),
        );
      }
    }

    void loadPortalData();
    return () => {
      cancelled = true;
    };
  }, [token, selectedDevSlug]);

  const activeDev = useMemo(() => {
    return (
      developers.find((d) => d.slug === selectedDevSlug) ||
      developers.find((d) => d.slug === session?.developerSlug) ||
      developers[0]
    );
  }, [selectedDevSlug, session]);

  const devCompounds = useMemo(() => {
    return compounds.filter((c) => c.developerSlug === selectedDevSlug && !c.parentSlug);
  }, [selectedDevSlug]);

  const filteredDevCompounds = useMemo(() => {
    if (!searchProjectQuery) return devCompounds;
    const q = searchProjectQuery.toLowerCase();
    return devCompounds.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.destination.toLowerCase().includes(q) ||
        (c.city && c.city.toLowerCase().includes(q)),
    );
  }, [devCompounds, searchProjectQuery]);

  const totalUnits = useMemo(() => {
    return devCompounds.reduce((acc, c) => {
      const avail = availability.find((a) => a.slug === c.slug);
      return acc + (avail?.totalAvailable || 0);
    }, 0);
  }, [devCompounds]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setGateError("");
    setDenied(null);
    if (!gateEmail.trim() || !gatePassword) {
      setGateError("Enter the email and password you set when you accepted your invite.");
      return;
    }
    if (!supabase) {
      setGateError("Sign-in is not configured for this build.");
      return;
    }

    setGateBusy(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: gateEmail.trim().toLowerCase(),
        password: gatePassword,
      });
      if (error) {
        setGateError("That email and password did not match. Ask Property Atlas for a new invite if you have never signed in.");
        return;
      }

      setGatePassword("");
      setCheckingSession(true);
      const { data } = await supabase.auth.getSession();
      const accessToken = data?.session?.access_token ?? null;
      if (!accessToken) {
        setGateError("Signed in, but no session came back. Try again.");
        return;
      }

      setToken(accessToken);
      const result = await portalRequest<PortalSession>("/api/developer/session", accessToken);
      if (result.ok && result.data) {
        setSession(result.data);
        setSelectedDevSlug(result.data.developerSlug || devParam || "");
        setGateError("");
      } else if (result.status === 403) {
        setSession(null);
        setDenied(result.error);
      } else {
        setGateError(result.error?.error || "Could not open the portal.");
      }
    } finally {
      setGateBusy(false);
      setCheckingSession(false);
    }
  };

  const signOut = async () => {
    try {
      await supabase?.auth.signOut();
    } catch {
      /* signing out locally still has to happen */
    }
    storeSignOut();
    setSession(null);
    setToken(null);
    setDevLeads([]);
    setAnnouncements([]);
    setDenied(null);
    setGateError("");
  };

  const handlePostAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim() || !token) return;

    const result = await portalRequest<{ announcement: PortalAnnouncement }>(
      "/api/developer/announcements",
      token,
      {
        method: "POST",
        body: JSON.stringify({
          developerSlug: selectedDevSlug,
          title: newTitle.trim(),
          content: newContent.trim(),
          category: newCategory,
        }),
      },
    );

    if (!result.ok) {
      setDataError(result.error?.error || "Could not publish the bulletin.");
      return;
    }

    setDataError("");
    setNewTitle("");
    setNewContent("");
    setShowAnnouncementModal(false);

    const refreshed = await portalRequest<{ announcements: PortalAnnouncement[] }>(
      `/api/developer/announcements?dev=${encodeURIComponent(selectedDevSlug)}`,
      token,
    );
    if (refreshed.ok && refreshed.data) {
      setAnnouncements(
        (refreshed.data.announcements || []).map((row) => ({
          id: row.id,
          title: row.title,
          category: row.category,
          date: formatAnnouncementDate((row as unknown as { createdAt?: string | null }).createdAt),
          content: row.content,
          badge: row.badge || (row.category === "launch" ? "New Launch" : "Bulletin"),
        })),
      );
    }
  };

  // Signed in, but not a developer and not an admin: the server already said
  // so, and this shows exactly what it said.
  if (denied && !session) {
    return (
      <Shell>
        <div className="mx-auto max-w-xl px-4 py-16">
          <div className="rounded-3xl border border-destructive/30 bg-card p-8 shadow-soft-xl text-center space-y-4">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <h1 className="font-display text-2xl font-extrabold text-primary">Access refused</h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {denied.error || "Your account is not a member of this developer's portal."}
            </p>
            {denied.code && (
              <p className="font-mono text-[11px] text-muted-foreground">
                {denied.code}
                {denied.yourDeveloper ? ` · your developer: ${denied.yourDeveloper}` : ""}
                {denied.requestedDeveloper ? ` · requested: ${denied.requestedDeveloper}` : ""}
              </p>
            )}
            <div className="flex items-center justify-center gap-2 pt-2">
              <Button variant="outline" onClick={signOut} className="rounded-xl text-xs">
                Sign out
              </Button>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-xl bg-accent px-3 py-2 text-xs font-bold text-accent-foreground"
              >
                Contact Property Atlas
              </Link>
            </div>
          </div>
        </div>
      </Shell>
    );
  }

  // Not signed in yet, or the session check is still running.
  if (!session) {
    return (
      <Shell>
        <div className="mx-auto max-w-xl px-4 py-16 animate-in fade-in duration-300">
          <div className="rounded-3xl border border-border bg-card p-8 shadow-soft-xl text-center space-y-6">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/15 text-accent shadow-sm">
              <Building2 className="h-8 w-8" />
            </div>

            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-accent">
                <ShieldCheck className="h-3.5 w-3.5" /> Official Master Developer Portal
              </span>
              <h1 className="font-display text-3xl font-extrabold text-primary">
                Developer Portfolio Access
              </h1>
              <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                Sign in with the account Property Atlas set up for your company. Your invite link
                is the only way to create that account, and it is tied to your company alone.
              </p>
            </div>

            {checkingSession ? (
              <p className="text-xs text-muted-foreground">Checking your session…</p>
            ) : (
              <form onSubmit={handleSignIn} className="space-y-4 text-left max-w-sm mx-auto">
                {gateError && (
                  <div className="rounded-xl bg-destructive/10 border border-destructive/20 p-3 text-xs text-destructive flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{gateError}</span>
                  </div>
                )}

                <div>
                  <Label htmlFor="gate-email" className="text-xs font-semibold">
                    Work email
                  </Label>
                  <Input
                    id="gate-email"
                    type="email"
                    autoComplete="username"
                    value={gateEmail}
                    onChange={(e) => setGateEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 rounded-xl text-sm"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="gate-password" className="text-xs font-semibold">
                    Password
                  </Label>
                  <div className="relative mt-1.5">
                    <KeyRound className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="gate-password"
                      type="password"
                      autoComplete="current-password"
                      value={gatePassword}
                      onChange={(e) => setGatePassword(e.target.value)}
                      placeholder="Your password"
                      className="pl-9 rounded-xl text-sm"
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={gateBusy}
                  className="w-full rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 py-2.5 font-bold"
                >
                  {gateBusy ? "Signing in…" : "Sign in to your portal"}{" "}
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>

                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  No account yet? Property Atlas sends a single-use invite link to your company
                  contact. Open it to set your password. It expires after seven days.
                </p>

                <div className="text-center pt-2">
                  <Link
                    to="/auth"
                    className="text-xs text-muted-foreground hover:text-foreground font-medium underline underline-offset-4"
                  >
                    Are you a real estate broker? Open Broker Sign In
                  </Link>
                </div>
              </form>
            )}
          </div>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300">
        {/* Developer Portal Top Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-border/60 pb-6">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent shadow-sm border border-accent/20">
              <Building2 className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display text-2xl font-extrabold text-primary">
                  {activeDev.name}
                </h1>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-600">
                  <CheckCircle2 className="h-3 w-3" /> Official Developer Portal
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                Master Portfolio Management · Client Inquiries Pipeline · Launch Bulletin Hub
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <Button
              onClick={() => setShowAnnouncementModal(true)}
              className="rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 font-bold text-xs gap-1.5 shadow-sm"
            >
              <Megaphone className="h-3.5 w-3.5" /> Publish Launch Bulletin
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={signOut}
              className="rounded-xl border-border text-xs gap-1.5 text-muted-foreground hover:text-destructive hover:border-destructive/30"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </Button>
          </div>
        </div>

        {dataError && (
          <div className="rounded-2xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{dataError}</span>
          </div>
        )}

        {/* Admin Quick Switcher Bar (Admins Only) */}
        {isAdmin && (
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-2xl border border-accent/30 bg-accent/10 p-3.5 text-xs">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-accent shrink-0" />
              <span className="font-bold text-accent">Admin Master View:</span>
              <span className="text-muted-foreground">
                You have administrative access to inspect and manage all 143 developer portals.
              </span>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Label htmlFor="dev-switcher" className="sr-only">
                Switch Developer
              </Label>
              <select
                id="dev-switcher"
                value={selectedDevSlug}
                onChange={(e) => setSelectedDevSlug(e.target.value)}
                className="h-8 rounded-xl border border-border bg-card px-2.5 text-xs font-semibold text-foreground focus:outline-none focus:ring-1 focus:ring-accent w-full sm:w-64"
              >
                {developers.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name} ({d.count} compounds)
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Developer Header Hero Card */}
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-soft">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-border/80 bg-secondary/50 shadow-sm flex items-center justify-center p-2">
                {activeDev.logo ? (
                  <img
                    src={activeDev.logo}
                    alt={activeDev.name}
                    className="h-full w-full object-contain"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = "none";
                    }}
                  />
                ) : null}
                <Building2 className="h-8 w-8 text-muted-foreground absolute" style={{ zIndex: -1 }} />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h2 className="font-display text-2xl font-black text-foreground">
                    {activeDev.name}
                  </h2>
                  {session.developerSlug && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-bold text-accent">
                      <ShieldCheck className="h-3 w-3" /> Signed in
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  {accountEmail && (
                    <span className="flex items-center gap-1 text-primary">
                      <Mail className="h-3.5 w-3.5 text-accent" /> {accountEmail}
                    </span>
                  )}
                  {activeDev.foundingYear && (
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-accent" /> Est. {activeDev.foundingYear}
                    </span>
                  )}
                  {activeDev.website && (
                    <a
                      href={activeDev.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-accent hover:underline font-semibold"
                    >
                      <Globe className="h-3.5 w-3.5" /> Official Website{" "}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link
                to="/developers/$slug"
                params={{ slug: selectedDevSlug }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-secondary/50 px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-secondary transition-all"
              >
                View Public Profile <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
              </Link>
            </div>
          </div>
        </div>

        {/* 4 KPI Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-soft hover:shadow-soft-lg transition-all">
            <div className="flex items-center justify-between text-muted-foreground mb-3">
              <span className="text-xs font-bold uppercase tracking-wider">Portfolio Projects</span>
              <div className="h-8 w-8 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
                <Layers className="h-4 w-4" />
              </div>
            </div>
            <div className="font-display text-3xl font-black text-foreground">
              {devCompounds.length}
            </div>
            <p className="text-[11px] text-muted-foreground mt-1">Master-planned compounds</p>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-soft hover:shadow-soft-lg transition-all">
            <div className="flex items-center justify-between text-muted-foreground mb-3">
              <span className="text-xs font-bold uppercase tracking-wider">Available Units</span>
              <div className="h-8 w-8 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                <TrendingUp className="h-4 w-4" />
              </div>
            </div>
            <div className="font-display text-3xl font-black text-foreground">
              {totalUnits > 0 ? totalUnits.toLocaleString() : "85+"}
            </div>
            <p className="text-[11px] text-muted-foreground mt-1">Inventory active in catalog</p>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-soft hover:shadow-soft-lg transition-all">
            <div className="flex items-center justify-between text-muted-foreground mb-3">
              <span className="text-xs font-bold uppercase tracking-wider">Client Inquiries</span>
              <div className="h-8 w-8 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
                <Users className="h-4 w-4" />
              </div>
            </div>
            <div className="font-display text-3xl font-black text-foreground">
              {devLeads.length}
            </div>
            <p className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
              <CheckCircle2 className="h-3 w-3" /> Live Supabase sync
            </p>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-soft hover:shadow-soft-lg transition-all">
            <div className="flex items-center justify-between text-muted-foreground mb-3">
              <span className="text-xs font-bold uppercase tracking-wider">Bulletins Issued</span>
              <div className="h-8 w-8 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center">
                <Megaphone className="h-4 w-4" />
              </div>
            </div>
            <div className="font-display text-3xl font-black text-foreground">
              {announcements.length}
            </div>
            <p className="text-[11px] text-muted-foreground mt-1">Brokers & advisors notified</p>
          </div>
        </div>

        {/* Section: Customer Inquiries & Leads Pipeline */}
        <div className="rounded-3xl border border-border bg-card p-6 shadow-soft space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-border/60 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-lg font-bold text-foreground">
                  Direct Customer Inquiries Pipeline
                </h3>
                <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-extrabold text-accent">
                  {devLeads.length} Leads
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                Inquiries generated from buyers directly requesting information for {activeDev.name} projects.
              </p>
            </div>
          </div>

          {devLeads.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border p-8 text-center space-y-2">
              <Users className="mx-auto h-8 w-8 text-muted-foreground/50" />
              <p className="text-sm font-semibold text-foreground">No new customer leads yet</p>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                Customer inquiries submitted for {activeDev.name} on the portal will appear here in real-time.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border/60">
              {devLeads.map((lead) => (
                <div
                  key={lead.id}
                  className="py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-secondary/20 transition-all rounded-xl px-2.5 -mx-2.5"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-foreground">{lead.name}</span>
                      <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-600 uppercase">
                        {lead.status || "New"}
                      </span>
                      {lead.budget && (
                        <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                          Budget: {lead.budget}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1 font-mono text-primary font-semibold">
                        <Phone className="h-3 w-3 text-accent" /> {lead.phone}
                      </span>
                      {lead.projectName && (
                        <span className="flex items-center gap-1">
                          <Building2 className="h-3 w-3 text-muted-foreground" /> {lead.projectName}
                        </span>
                      )}
                      {lead.notes && (
                        <span className="italic text-muted-foreground max-w-md truncate">
                          &ldquo;{lead.notes}&rdquo;
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 w-full md:w-auto">
                    <a
                      href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                        `Hello ${lead.name}, this is official representative from ${activeDev.name} following up on your inquiry on Property Atlas regarding ${lead.projectName || "our project"}.`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-1.5 text-xs font-bold transition-all shadow-sm"
                    >
                      <MessageSquare className="h-3.5 w-3.5" /> WhatsApp Callback
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Section: Portfolio Compounds Table */}
        <div className="rounded-3xl border border-border bg-card p-6 shadow-soft space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-border/60 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-lg font-bold text-foreground">
                  Portfolio Compounds & Projects
                </h3>
                <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-extrabold text-accent">
                  {filteredDevCompounds.length}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                Master projects registered under {activeDev.name} on the Property Atlas network.
              </p>
            </div>

            <div className="w-full sm:w-64">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                <Input
                  value={searchProjectQuery}
                  onChange={(e) => setSearchProjectQuery(e.target.value)}
                  placeholder="Filter projects..."
                  className="pl-8 h-9 rounded-xl text-xs"
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-border/60 text-muted-foreground">
                  <th className="py-3 px-3 font-semibold">Compound / Project</th>
                  <th className="py-3 px-3 font-semibold">Destination</th>
                  <th className="py-3 px-3 font-semibold">Starting Price</th>
                  <th className="py-3 px-3 font-semibold">Delivery</th>
                  <th className="py-3 px-3 font-semibold">Status</th>
                  <th className="py-3 px-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {filteredDevCompounds.map((c) => (
                  <tr key={c.slug} className="hover:bg-secondary/30 transition-all">
                    <td className="py-3.5 px-3">
                      <div className="font-bold text-foreground flex items-center gap-2">
                        <span>{c.name}</span>
                        {c.isNewLaunch && (
                          <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-bold text-accent">
                            New Launch
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-muted-foreground line-clamp-1">{c.blurb}</div>
                    </td>
                    <td className="py-3.5 px-3 text-muted-foreground flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-accent shrink-0" />
                      <span className="capitalize">{c.destination.replace("-", " ")}</span>
                    </td>
                    <td className="py-3.5 px-3 font-semibold text-foreground">
                      {c.priceFrom ? `${c.priceFrom}M EGP` : "Contact for Price"}
                    </td>
                    <td className="py-3.5 px-3 text-muted-foreground font-mono">
                      {c.deliveryYear || "2027+"}
                    </td>
                    <td className="py-3.5 px-3">
                      <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold text-foreground">
                        {c.status || "Off-Plan"}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-right">
                      <Link
                        to="/projects/$slug"
                        params={{ slug: c.slug }}
                        className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-semibold text-foreground hover:bg-secondary transition-all"
                      >
                        Project Details <ExternalLink className="h-3 w-3 text-muted-foreground" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section: Official Launch Bulletins */}
        <div className="rounded-3xl border border-border bg-card p-6 shadow-soft space-y-4">
          <div className="flex items-center justify-between border-b border-border/60 pb-4">
            <div>
              <h3 className="font-display text-lg font-bold text-foreground">
                Official Launch Bulletins & Policy Notices
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Notices published here are broadcasted to licensed brokers and advisors on Property Atlas.
              </p>
            </div>
            <Button
              size="sm"
              onClick={() => setShowAnnouncementModal(true)}
              className="rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 text-xs font-bold gap-1.5"
            >
              <Megaphone className="h-3.5 w-3.5" /> New Bulletin
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {announcements.map((ann) => (
              <div
                key={ann.id}
                className="rounded-2xl border border-border/80 bg-secondary/20 p-4 space-y-2 hover:border-accent/40 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-bold text-accent">
                    {ann.badge || "Bulletin"}
                  </span>
                  <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {ann.date}
                  </span>
                </div>
                <h4 className="font-bold text-sm text-foreground">{ann.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{ann.content}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Modal: Publish Launch Bulletin */}
        {showAnnouncementModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in">
            <div className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-soft-xl space-y-4">
              <div className="flex items-center justify-between border-b border-border/60 pb-3">
                <div className="flex items-center gap-2">
                  <Megaphone className="h-5 w-5 text-accent" />
                  <h3 className="font-display text-lg font-bold text-foreground">
                    Publish Official Bulletin
                  </h3>
                </div>
                <button
                  onClick={() => setShowAnnouncementModal(false)}
                  className="rounded-full p-1 text-muted-foreground hover:bg-secondary hover:text-foreground text-xs"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handlePostAnnouncement} className="space-y-4">
                <div>
                  <Label htmlFor="bulletin-title">Bulletin Headline</Label>
                  <Input
                    id="bulletin-title"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Phase 2 Coastal Chalets Launching Next Week"
                    className="mt-1 rounded-xl"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="bulletin-category">Category</Label>
                  <select
                    id="bulletin-category"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="mt-1 flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <option value="launch">New Phase Launch</option>
                    <option value="pricing">Price & Payment Plan Revision</option>
                    <option value="policy">Broker Commission Policy</option>
                    <option value="phase">Delivery Schedule Update</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="bulletin-content">Announcement Details</Label>
                  <textarea
                    id="bulletin-content"
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    rows={4}
                    placeholder="Enter official briefing for brokers and advisors..."
                    className="mt-1 flex w-full rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    required
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-border/60">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowAnnouncementModal(false)}
                    className="rounded-xl"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 font-bold"
                  >
                    Broadcast Bulletin to Supabase
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Shell>
  );
}
