// The developer portal's HTTP surface, kept separate from the route files so
// the whole decision path can be exercised by a test with no network and no
// database: token -> identity -> scope -> data.
//
// Every handler here follows the same order and stops at the first refusal:
//   1. authenticate the caller from their Supabase token
//   2. resolve which developer slug the call may touch
//   3. only then read or write, always with the caller's own token so RLS
//      applies on top of this check

import {
  authenticateCaller,
  bearerToken,
  callerClient,
  defaultAuthDeps,
  failureResponse,
  jsonResponse,
  requestedSlug,
  resolveDeveloperScope,
  type ApiFailure,
  type AuthDeps,
  type CallerIdentity,
} from "./developer-auth.server";

export interface LeadRow {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  projectName: string | null;
  projectSlug: string | null;
  developerSlug: string | null;
  destination: string | null;
  budget: string | null;
  notes: string | null;
  status: string | null;
  createdAt: string | null;
}

export interface AnnouncementRow {
  id: string;
  developerSlug: string;
  developerName: string;
  title: string;
  content: string;
  category: string;
  badge: string | null;
  projectSlug: string | null;
  projectName: string | null;
  createdAt: string | null;
}

export interface AnnouncementInput {
  title: string;
  content: string;
  category: string;
  badge?: string | null;
  projectSlug?: string | null;
  projectName?: string | null;
}

/** Everything a handler needs from storage, all of it scoped by the caller's token. */
export interface PortalStore {
  developerAccount(slug: string): Promise<{ name: string; email: string | null } | null>;
  listLeads(slug: string): Promise<LeadRow[]>;
  listAnnouncements(slug: string): Promise<AnnouncementRow[]>;
  insertAnnouncement(row: AnnouncementRow): Promise<{ error: string | null }>;
}

export interface PortalDeps {
  auth: AuthDeps;
  makeStore: (accessToken: string) => PortalStore;
}

const CATEGORIES = new Set(["launch", "pricing", "policy", "phase"]);

function storeFailure(message: string): ApiFailure {
  return {
    status: 500,
    code: "data_unavailable",
    error: "Could not read the portal data just now. Try again.",
    details: { reason: message },
  };
}

// ---------------------------------------------------------------------------
// Real storage, through Supabase with the caller's token
// ---------------------------------------------------------------------------

export function supabasePortalStore(accessToken: string): PortalStore {
  const client = callerClient(accessToken);

  function require() {
    if (!client) throw new Error("Supabase is not configured on the server");
    return client;
  }

  return {
    async developerAccount(slug) {
      const { data, error } = await require()
        .from("developer_accounts")
        .select("name, email")
        .eq("slug", slug)
        .maybeSingle();
      if (error || !data) return null;
      const row = data as { name?: string; email?: string | null };
      return { name: row.name ?? slug, email: row.email ?? null };
    },

    async listLeads(slug) {
      const { data, error } = await require()
        .from("leads")
        .select(
          "id, name, phone, email, project_name, project_slug, developer_slug, destination, budget, notes, status, created_at",
        )
        .eq("developer_slug", slug)
        .order("created_at", { ascending: false })
        .limit(500);
      if (error) throw new Error(error.message);
      return (data || []).map((row: Record<string, unknown>) => ({
        id: String(row.id ?? ""),
        name: String(row.name ?? ""),
        phone: String(row.phone ?? ""),
        email: (row.email as string | null) ?? null,
        projectName: (row.project_name as string | null) ?? null,
        projectSlug: (row.project_slug as string | null) ?? null,
        developerSlug: (row.developer_slug as string | null) ?? null,
        destination: (row.destination as string | null) ?? null,
        budget: (row.budget as string | null) ?? null,
        notes: (row.notes as string | null) ?? null,
        status: (row.status as string | null) ?? null,
        createdAt: (row.created_at as string | null) ?? null,
      }));
    },

    async listAnnouncements(slug) {
      const { data, error } = await require()
        .from("developer_announcements")
        .select(
          "id, developer_slug, developer_name, title, content, category, badge, project_slug, project_name, created_at",
        )
        .eq("developer_slug", slug)
        .order("created_at", { ascending: false })
        .limit(200);
      if (error) throw new Error(error.message);
      return (data || []).map((row: Record<string, unknown>) => ({
        id: String(row.id ?? ""),
        developerSlug: String(row.developer_slug ?? ""),
        developerName: String(row.developer_name ?? ""),
        title: String(row.title ?? ""),
        content: String(row.content ?? ""),
        category: String(row.category ?? "launch"),
        badge: (row.badge as string | null) ?? null,
        projectSlug: (row.project_slug as string | null) ?? null,
        projectName: (row.project_name as string | null) ?? null,
        createdAt: (row.created_at as string | null) ?? null,
      }));
    },

    async insertAnnouncement(row) {
      const { error } = await require().from("developer_announcements").insert({
        developer_slug: row.developerSlug,
        developer_name: row.developerName,
        title: row.title,
        content: row.content,
        category: row.category,
        badge: row.badge,
        project_slug: row.projectSlug,
        project_name: row.projectName,
      });
      return { error: error ? error.message : null };
    },
  };
}

export function defaultPortalDeps(): PortalDeps {
  return { auth: defaultAuthDeps(), makeStore: supabasePortalStore };
}

// ---------------------------------------------------------------------------
// Handlers
// ---------------------------------------------------------------------------

interface AuthorizedCall {
  identity: CallerIdentity;
  slug: string;
  isAdmin: boolean;
  token: string;
  store: PortalStore;
}

type Authorization = { ok: true; call: AuthorizedCall } | { ok: false; failure: ApiFailure };

function authorize(request: Request, deps: PortalDeps): Promise<Authorization> {
  return authenticateCaller(request, deps.auth).then((auth) => {
    if (!auth.ok) return { ok: false as const, failure: auth.failure };

    const scope = resolveDeveloperScope(auth.identity, requestedSlug(request));
    if (!scope.ok) return { ok: false as const, failure: scope.failure };

    const token = bearerToken(request) as string;
    return {
      ok: true as const,
      call: {
        identity: auth.identity,
        slug: scope.slug,
        isAdmin: scope.isAdmin,
        token,
        store: deps.makeStore(token),
      },
    };
  });
}

/** GET /api/developer/session - who am I, and which developer am I? */
export async function handleSession(
  request: Request,
  deps: PortalDeps = defaultPortalDeps(),
): Promise<Response> {
  const auth = await authenticateCaller(request, deps.auth);
  if (!auth.ok) return failureResponse(auth.failure);

  const identity = auth.identity;
  const token = bearerToken(request) as string;
  const store = deps.makeStore(token);
  const slug = identity.developerSlug;
  const account = slug ? await store.developerAccount(slug) : null;

  return jsonResponse({
    email: identity.email,
    role: identity.role,
    isAdmin: identity.isAdmin,
    developerSlug: slug,
    developerName: account?.name ?? slug,
    canChooseDeveloper: identity.isAdmin,
  });
}

/** GET /api/developer/leads?dev=<slug> - inquiries for exactly one developer. */
export async function handleLeads(
  request: Request,
  deps: PortalDeps = defaultPortalDeps(),
): Promise<Response> {
  const authorized = await authorize(request, deps);
  if (!authorized.ok) return failureResponse(authorized.failure);

  const { call } = authorized;
  try {
    const leads = await call.store.listLeads(call.slug);
    // Defence in depth: the query is already scoped and RLS agrees, but a row
    // from another developer never leaves this function even if a future query
    // change loses the filter.
    const scoped = leads.filter((lead) => !lead.developerSlug || lead.developerSlug === call.slug);
    return jsonResponse({ developerSlug: call.slug, count: scoped.length, leads: scoped });
  } catch (err) {
    return failureResponse(storeFailure((err as Error)?.message || "unknown"));
  }
}

/** GET /api/developer/announcements?dev=<slug> */
export async function handleListAnnouncements(
  request: Request,
  deps: PortalDeps = defaultPortalDeps(),
): Promise<Response> {
  const authorized = await authorize(request, deps);
  if (!authorized.ok) return failureResponse(authorized.failure);

  const { call } = authorized;
  try {
    const announcements = await call.store.listAnnouncements(call.slug);
    const scoped = announcements.filter(
      (row) => !row.developerSlug || row.developerSlug === call.slug,
    );
    return jsonResponse({ developerSlug: call.slug, announcements: scoped });
  } catch (err) {
    return failureResponse(storeFailure((err as Error)?.message || "unknown"));
  }
}

/** POST /api/developer/announcements - the slug is taken from the session. */
export async function handleCreateAnnouncement(
  request: Request,
  deps: PortalDeps = defaultPortalDeps(),
): Promise<Response> {
  const authorized = await authorize(request, deps);
  if (!authorized.ok) return failureResponse(authorized.failure);

  const { call } = authorized;

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return failureResponse({ status: 400, code: "invalid_body", error: "Send a JSON body." });
  }

  const requestedDeveloper = typeof body.developerSlug === "string" ? body.developerSlug : "";
  const scope = resolveDeveloperScope(call.identity, requestedDeveloper);
  if (!scope.ok) return failureResponse(scope.failure);

  const title = typeof body.title === "string" ? body.title.trim() : "";
  const content = typeof body.content === "string" ? body.content.trim() : "";
  const category = typeof body.category === "string" ? body.category.trim() : "launch";

  if (title.length < 3 || title.length > 140) {
    return failureResponse({
      status: 400,
      code: "invalid_title",
      error: "Give the bulletin a headline between 3 and 140 characters.",
    });
  }
  if (content.length < 1 || content.length > 4000) {
    return failureResponse({
      status: 400,
      code: "invalid_content",
      error: "Give the bulletin a body up to 4000 characters.",
    });
  }
  if (!CATEGORIES.has(category)) {
    return failureResponse({
      status: 400,
      code: "invalid_category",
      error: "Category must be one of: launch, pricing, policy, phase.",
    });
  }

  const account = await call.store.developerAccount(scope.slug);
  const row: AnnouncementRow = {
    id: "",
    developerSlug: scope.slug,
    developerName: account?.name ?? scope.slug,
    title,
    content,
    category,
    badge: typeof body.badge === "string" ? body.badge.slice(0, 40) : null,
    projectSlug: typeof body.projectSlug === "string" ? body.projectSlug : null,
    projectName: typeof body.projectName === "string" ? body.projectName : null,
    createdAt: new Date().toISOString(),
  };

  try {
    const result = await call.store.insertAnnouncement(row);
    if (result.error) return failureResponse(storeFailure(result.error));
  } catch (err) {
    return failureResponse(storeFailure((err as Error)?.message || "unknown"));
  }

  return jsonResponse(
    {
      developerSlug: scope.slug,
      developerName: account?.name ?? scope.slug,
      announcement: row,
    },
    201,
  );
}
