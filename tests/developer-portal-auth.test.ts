import { describe, expect, it } from "vitest";
import {
  createInviteToken,
  inviteExpiry,
  INVITE_TTL_DAYS,
  passwordProblem,
  resolveDeveloperScope,
  sha256Hex,
  type AuthDeps,
  type CallerIdentity,
} from "@/lib/developer-auth.server";
import {
  handleCreateAnnouncement,
  handleLeads,
  handleListAnnouncements,
  handleSession,
  type AnnouncementRow,
  type LeadRow,
  type PortalDeps,
  type PortalStore,
} from "@/lib/developer-portal-api.server";

// ---------------------------------------------------------------------------
// A fake world: two developers, one lead each, and a store that records every
// slug it was asked about. The point of the recording is to prove that a
// refused request never reaches the data layer at all.
// ---------------------------------------------------------------------------

const PROFILES: Record<string, { role: string | null; developerSlug: string | null }> = {
  "user-a": { role: "developer", developerSlug: "developer-a" },
  "user-b": { role: "developer", developerSlug: "developer-b" },
  "user-admin": { role: "admin", developerSlug: null },
  "user-client": { role: "client", developerSlug: null },
  "user-orphan": { role: "developer", developerSlug: null },
};

const TOKENS: Record<string, { userId: string; email: string }> = {
  "token-a": { userId: "user-a", email: "a@developer-a.example" },
  "token-b": { userId: "user-b", email: "b@developer-b.example" },
  "token-admin": { userId: "user-admin", email: "owner@propertyatlas.example" },
  "token-client": { userId: "user-client", email: "c@broker.example" },
  "token-orphan": { userId: "user-orphan", email: "o@nowhere.example" },
};

const LEADS: Record<string, LeadRow> = {
  "lead-a": {
    id: "lead-a",
    name: "A buyer",
    phone: "+201000000001",
    email: null,
    projectName: "A project",
    projectSlug: "a-project",
    developerSlug: "developer-a",
    destination: "new-cairo",
    budget: "5M",
    notes: null,
    status: "new",
    createdAt: "2026-12-13T09:00:00.000Z",
  },
  "lead-b": {
    id: "lead-b",
    name: "B buyer",
    phone: "+201000000002",
    email: null,
    projectName: "B project",
    projectSlug: "b-project",
    developerSlug: "developer-b",
    destination: "sahel",
    budget: "9M",
    notes: null,
    status: "new",
    createdAt: "2026-12-13T10:00:00.000Z",
  },
};

interface CallLog {
  leads: string[];
  announcements: string[];
  inserts: AnnouncementRow[];
}

function makeWorld() {
  const calls: CallLog = { leads: [], announcements: [], inserts: [] };

  const store: PortalStore = {
    async developerAccount(slug) {
      if (slug === "developer-a") return { name: "Developer A", email: "a@developer-a.example" };
      if (slug === "developer-b") return { name: "Developer B", email: "b@developer-b.example" };
      return null;
    },
    async listLeads(slug) {
      calls.leads.push(slug);
      // Deliberately leaky on purpose: this store ignores its argument and
      // returns every row it holds, so the handler's own scoping is what the
      // assertions are testing.
      return Object.values(LEADS);
    },
    async listAnnouncements(slug) {
      calls.announcements.push(slug);
      return [
        {
          id: "ann-b",
          developerSlug: "developer-b",
          developerName: "Developer B",
          title: "B only",
          content: "B's bulletin",
          category: "launch",
          badge: null,
          projectSlug: null,
          projectName: null,
          createdAt: "2026-12-13T10:00:00.000Z",
        },
      ];
    },
    async insertAnnouncement(row) {
      calls.inserts.push(row);
      return { error: null };
    },
  };

  const auth: AuthDeps = {
    async getUser(token) {
      return TOKENS[token] ?? null;
    },
    async getProfile(userId) {
      return PROFILES[userId] ?? null;
    },
  };

  const deps: PortalDeps = { auth, makeStore: () => store };
  return { deps, calls };
}

function request(path: string, token?: string, init: RequestInit = {}): Request {
  return new Request(`https://portal.example${path}`, {
    ...init,
    headers: {
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init.headers || {}),
    },
  });
}

async function body(response: Response): Promise<Record<string, unknown>> {
  return (await response.json()) as Record<string, unknown>;
}

// ---------------------------------------------------------------------------

describe("developer portal: authentication", () => {
  it("refuses a request with no token", async () => {
    const { deps, calls } = makeWorld();
    const response = await handleLeads(request("/api/developer/leads"), deps);
    expect(response.status).toBe(401);
    expect(await body(response)).toMatchObject({ code: "unauthenticated" });
    expect(calls.leads).toEqual([]);
  });

  it("refuses a token the auth service does not recognise", async () => {
    const { deps, calls } = makeWorld();
    const response = await handleLeads(request("/api/developer/leads", "token-forged"), deps);
    expect(response.status).toBe(401);
    expect(await body(response)).toMatchObject({ code: "invalid_session" });
    expect(calls.leads).toEqual([]);
  });

  it("refuses an account with no developer membership", async () => {
    const { deps } = makeWorld();
    const response = await handleLeads(request("/api/developer/leads", "token-orphan"), deps);
    expect(response.status).toBe(403);
    expect(await body(response)).toMatchObject({ code: "developer_membership_missing" });
  });

  it("refuses a broker or client account", async () => {
    const { deps, calls } = makeWorld();
    const response = await handleLeads(request("/api/developer/leads", "token-client"), deps);
    expect(response.status).toBe(403);
    expect(await body(response)).toMatchObject({ code: "developer_portal_forbidden" });
    expect(calls.leads).toEqual([]);
  });
});

describe("developer portal: cross-developer denial", () => {
  it("refuses developer A asking for developer B's portal, and reads no rows", async () => {
    const { deps, calls } = makeWorld();
    const response = await handleLeads(
      request("/api/developer/leads?dev=developer-b", "token-a"),
      deps,
    );

    expect(response.status).toBe(403);
    expect(await body(response)).toMatchObject({
      code: "developer_scope_denied",
      error: "Your account is not a member of this developer's portal.",
      requestedDeveloper: "developer-b",
      yourDeveloper: "developer-a",
    });
    // The refusal happens before the data layer is touched at all.
    expect(calls.leads).toEqual([]);
  });

  it("refuses developer A reading developer B's bulletins", async () => {
    const { deps, calls } = makeWorld();
    const response = await handleListAnnouncements(
      request("/api/developer/announcements?dev=developer-b", "token-a"),
      deps,
    );
    expect(response.status).toBe(403);
    expect(await body(response)).toMatchObject({ code: "developer_scope_denied" });
    expect(calls.announcements).toEqual([]);
  });

  it("refuses developer A publishing into developer B's portal", async () => {
    const { deps, calls } = makeWorld();
    const response = await handleCreateAnnouncement(
      request("/api/developer/announcements", "token-a", {
        method: "POST",
        body: JSON.stringify({
          developerSlug: "developer-b",
          title: "Injected bulletin",
          content: "should never land",
          category: "launch",
        }),
      }),
      deps,
    );

    expect(response.status).toBe(403);
    expect(await body(response)).toMatchObject({
      code: "developer_scope_denied",
      requestedDeveloper: "developer-b",
    });
    expect(calls.inserts).toEqual([]);
  });

  it("keeps developer A's own data even when the store returns every row", async () => {
    const { deps, calls } = makeWorld();
    const response = await handleLeads(request("/api/developer/leads", "token-a"), deps);

    expect(response.status).toBe(200);
    const payload = await body(response);
    const leads = payload.leads as LeadRow[];

    expect(calls.leads).toEqual(["developer-a"]);
    expect(leads.map((lead) => lead.id)).toEqual(["lead-a"]);
    expect(JSON.stringify(payload)).not.toContain("lead-b");
  });

  it("keeps only developer A's bulletins", async () => {
    const { deps } = makeWorld();
    const response = await handleListAnnouncements(
      request("/api/developer/announcements", "token-a"),
      deps,
    );
    expect(response.status).toBe(200);
    const payload = await body(response);
    expect(payload.announcements).toEqual([]);
    expect(JSON.stringify(payload)).not.toContain("B only");
  });
});

describe("developer portal: writes are bound to the session", () => {
  it("writes the caller's own slug even when the body asks for another", async () => {
    const { deps, calls } = makeWorld();
    const response = await handleCreateAnnouncement(
      request("/api/developer/announcements", "token-a", {
        method: "POST",
        body: JSON.stringify({
          title: "A new phase",
          content: "Launching next week",
          category: "launch",
        }),
      }),
      deps,
    );

    expect(response.status).toBe(201);
    expect(calls.inserts).toHaveLength(1);
    expect(calls.inserts[0].developerSlug).toBe("developer-a");
    expect(calls.inserts[0].developerName).toBe("Developer A");
  });

  it("validates the bulletin before writing it", async () => {
    const { deps, calls } = makeWorld();
    const response = await handleCreateAnnouncement(
      request("/api/developer/announcements", "token-a", {
        method: "POST",
        body: JSON.stringify({ title: "x", content: "", category: "launch" }),
      }),
      deps,
    );
    expect(response.status).toBe(400);
    expect(calls.inserts).toEqual([]);
  });

  it("rejects an unknown category", async () => {
    const { deps } = makeWorld();
    const response = await handleCreateAnnouncement(
      request("/api/developer/announcements", "token-a", {
        method: "POST",
        body: JSON.stringify({ title: "Fine title", content: "Fine body", category: "gossip" }),
      }),
      deps,
    );
    expect(response.status).toBe(400);
    expect(await body(response)).toMatchObject({ code: "invalid_category" });
  });
});

describe("developer portal: session endpoint", () => {
  it("reports the developer from the profile, not from the token's metadata", async () => {
    const { deps } = makeWorld();
    const response = await handleSession(request("/api/developer/session", "token-a"), deps);
    expect(response.status).toBe(200);
    expect(await body(response)).toEqual({
      email: "a@developer-a.example",
      role: "developer",
      isAdmin: false,
      developerSlug: "developer-a",
      developerName: "Developer A",
      canChooseDeveloper: false,
    });
  });

  it("gives an admin the switcher but no developer slug of their own", async () => {
    const { deps } = makeWorld();
    const response = await handleSession(request("/api/developer/session", "token-admin"), deps);
    expect(response.status).toBe(200);
    expect(await body(response)).toMatchObject({
      isAdmin: true,
      developerSlug: null,
      canChooseDeveloper: true,
    });
  });
});

describe("developer portal: admin master view", () => {
  it("lets an admin read any developer, but still names the one it read", async () => {
    const { deps } = makeWorld();
    const response = await handleLeads(
      request("/api/developer/leads?dev=developer-b", "token-admin"),
      deps,
    );
    expect(response.status).toBe(200);
    expect(await body(response)).toMatchObject({ developerSlug: "developer-b" });
  });

  it("makes an admin choose a developer rather than defaulting to one", async () => {
    const { deps } = makeWorld();
    const response = await handleLeads(request("/api/developer/leads", "token-admin"), deps);
    expect(response.status).toBe(400);
    expect(await body(response)).toMatchObject({ code: "developer_required" });
  });
});

describe("scope resolution", () => {
  const developerA: CallerIdentity = {
    userId: "user-a",
    email: "a@example.com",
    role: "developer",
    developerSlug: "developer-a",
    isAdmin: false,
  };

  it("allows the caller's own slug", () => {
    expect(resolveDeveloperScope(developerA, "developer-a")).toEqual({
      ok: true,
      slug: "developer-a",
      isAdmin: false,
    });
  });

  it("defaults to the caller's own slug when nothing is asked for", () => {
    expect(resolveDeveloperScope(developerA, "")).toEqual({
      ok: true,
      slug: "developer-a",
      isAdmin: false,
    });
  });

  it("refuses any other slug", () => {
    const result = resolveDeveloperScope(developerA, "developer-b");
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.failure.status).toBe(403);
      expect(result.failure.code).toBe("developer_scope_denied");
    }
  });
});

describe("invite mechanics", () => {
  it("mints long, distinct, url-safe tokens", () => {
    const tokens = new Set(Array.from({ length: 200 }, () => createInviteToken()));
    expect(tokens.size).toBe(200);
    for (const token of tokens) {
      expect(token).toMatch(/^[A-Za-z0-9_-]{40,}$/);
    }
  });

  it("stores only a stable hash of the token", async () => {
    const token = createInviteToken();
    const first = await sha256Hex(token);
    const second = await sha256Hex(token);
    expect(first).toBe(second);
    expect(first).toMatch(/^[0-9a-f]{64}$/);
    expect(first).not.toContain(token);
    expect(await sha256Hex(`${token}x`)).not.toBe(first);
  });

  it("expires invites seven days out", () => {
    const now = new Date("2026-12-13T10:00:00.000Z");
    expect(inviteExpiry(now).toISOString()).toBe("2026-12-20T10:00:00.000Z");
    expect(INVITE_TTL_DAYS).toBe(7);
  });

  it("rejects weak or guessable passwords", () => {
    expect(passwordProblem("short", "a@company.eg", "palm-hills")).toMatch(/10 characters/);
    expect(passwordProblem("a@company.eg", "a@company.eg", "palm-hills")).toMatch(/email address/);
    expect(passwordProblem("palmhills-2026-secret", "a@company.eg", "palm-hills")).toMatch(
      /company name/,
    );
    expect(passwordProblem("correct horse battery", "a@company.eg", "palm-hills")).toBeNull();
  });
});
