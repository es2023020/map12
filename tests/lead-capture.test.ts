import { describe, expect, it, vi } from "vitest";
import { handleSaveLead, type LeadRow, type SaveLeadDeps } from "../src/lib/lead-capture";

function request(body: unknown): Request {
  return new Request("https://propertyatlas.test/api/save-lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

const validLead = {
  name: "Mona Adel",
  phone: "+201000000000",
  interest: "scenes",
  notes: "Evening",
};

function deps(overrides: Partial<SaveLeadDeps> = {}): SaveLeadDeps {
  return {
    insertLead: vi.fn(async () => ({ error: null })),
    log: () => {},
    ...overrides,
  };
}

describe("handleSaveLead", () => {
  it("saves the lead and reports success when the database accepts it", async () => {
    const insertLead = vi.fn(async (_row: LeadRow) => ({ error: null }));
    const res = await handleSaveLead(request(validLead), deps({ insertLead }));

    expect(res.status).toBe(200);
    await expect(res.json()).resolves.toEqual({ success: true });
    expect(insertLead).toHaveBeenCalledTimes(1);
    const row = insertLead.mock.calls[0][0];
    expect(row.name).toBe("Mona Adel");
    expect(row.phone).toBe("+201000000000");
    expect(row.projectSlug).toBe("scenes");
  });

  // This is the regression the audit found: the old handler swallowed the insert
  // error and answered {success:true}. Against that code this test fails.
  it("reports failure and does NOT claim success when the database rejects the lead", async () => {
    const res = await handleSaveLead(
      request(validLead),
      deps({ insertLead: async () => ({ error: { message: "connection refused" } }) }),
    );

    expect(res.status).toBeGreaterThanOrEqual(400);
    const body = await res.json();
    expect(body.success).toBeUndefined();
    expect(body.error).toBeTruthy();
  });

  it("reports failure when the insert throws", async () => {
    const res = await handleSaveLead(
      request(validLead),
      deps({
        insertLead: async () => {
          throw new Error("boom");
        },
      }),
    );

    expect(res.status).toBe(502);
    await expect(res.json()).resolves.toMatchObject({ error: expect.any(String) });
  });

  it("refuses to answer success when no database is configured", async () => {
    const res = await handleSaveLead(request(validLead), deps({ insertLead: null }));

    expect(res.status).toBe(503);
    const body = await res.json();
    expect(body.success).toBeUndefined();
  });

  it("does not leak internal error text to the visitor", async () => {
    const res = await handleSaveLead(
      request(validLead),
      deps({
        insertLead: async () => ({
          error: { message: "duplicate key value violates unique constraint leads_pkey" },
        }),
      }),
    );
    const text = await res.text();

    expect(text).not.toContain("leads_pkey");
    expect(text).not.toContain("duplicate key");
  });

  it("rejects a malformed body without echoing the parser message", async () => {
    const res = await handleSaveLead(request("not-json"), deps());

    expect(res.status).toBe(400);
    const text = await res.text();
    expect(text).not.toContain("Unexpected token");
  });

  it("requires a usable name and phone number", async () => {
    const res = await handleSaveLead(request({ name: "M", phone: "1" }), deps());
    expect(res.status).toBe(400);
  });

  it("silently drops honeypot submissions and stores nothing", async () => {
    const insertLead = vi.fn(async (_row: LeadRow) => ({ error: null }));
    const res = await handleSaveLead(
      request({ ...validLead, website_hp: "http://spam.example" }),
      deps({ insertLead }),
    );

    expect(res.status).toBe(200);
    expect(insertLead).not.toHaveBeenCalled();
  });

  it("rate limits by client key", async () => {
    let t = 1_000;
    const { createRateLimiter } = await import("../src/lib/rate-limit");
    const rateLimit = createRateLimiter({ limit: 2, windowMs: 60_000, now: () => t });

    const first = await handleSaveLead(
      request(validLead),
      deps({ rateLimit, clientKey: "1.2.3.4" }),
    );
    const second = await handleSaveLead(
      request(validLead),
      deps({ rateLimit, clientKey: "1.2.3.4" }),
    );
    const third = await handleSaveLead(
      request(validLead),
      deps({ rateLimit, clientKey: "1.2.3.4" }),
    );

    expect(first.status).toBe(200);
    expect(second.status).toBe(200);
    expect(third.status).toBe(429);
    expect(third.headers.get("Retry-After")).toBeTruthy();

    t += 61_000;
    const afterWindow = await handleSaveLead(
      request(validLead),
      deps({ rateLimit, clientKey: "1.2.3.4" }),
    );
    expect(afterWindow.status).toBe(200);
  });

  it("fills project, developer and destination from the project database", async () => {
    const insertLead = vi.fn(async (_row: LeadRow) => ({ error: null }));
    await handleSaveLead(
      request({ name: "Omar", phone: "+201111111111", projectSlug: "scenes" }),
      deps({
        insertLead,
        resolveProject: (slug) =>
          slug === "scenes"
            ? {
                projectName: "Scenes",
                developerSlug: "tatweer-misr",
                destination: "mostakbal-city",
              }
            : undefined,
      }),
    );

    const row = insertLead.mock.calls[0][0];
    expect(row.projectName).toBe("Scenes");
    expect(row.developerSlug).toBe("tatweer-misr");
    expect(row.destination).toBe("mostakbal-city");
  });
});

describe("private contact form", () => {
  const contact = {
    source: "contact",
    name: "Synthetic",
    phone: "+201000000000",
    message: "Test only",
  };
  it("does not write or claim success before the private inbox is enabled", async () => {
    const insertLead = vi.fn(async () => ({ error: null }));
    const res = await handleSaveLead(request(contact), deps({ insertLead }));
    expect(res.status).toBe(503);
    expect(insertLead).not.toHaveBeenCalled();
    expect((await res.json()).success).toBeUndefined();
  });
  it("stores enabled contact forms in the private inbox namespace", async () => {
    const insertLead = vi.fn(async (_row: LeadRow) => ({ error: null }));
    const res = await handleSaveLead(
      request(contact),
      deps({ insertLead, allowPrivateContact: true }),
    );
    expect(res.status).toBe(200);
    expect(insertLead.mock.calls[0][0]).toMatchObject({
      projectSlug: "atlas-contact-inbox",
      developerSlug: "",
      notes: "Test only",
    });
  });
});
