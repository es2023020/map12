import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { verifyAdminRequest } from "../src/lib/server-auth";

const SERVICE_KEY = "sb_secret_service_role_key_value";
const ADMIN_TOKEN = "admin_api_token_value";

function req(headers: Record<string, string> = {}): Request {
  return new Request("https://propertyatlas.test/api/save-database", { method: "POST", headers });
}

const saved: Record<string, string | undefined> = {};

beforeEach(() => {
  saved.ADMIN_API_TOKEN = process.env.ADMIN_API_TOKEN;
  saved.SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
  saved.ALLOW_INSECURE_ADMIN = process.env.ALLOW_INSECURE_ADMIN;
  process.env.ADMIN_API_TOKEN = ADMIN_TOKEN;
  process.env.SUPABASE_SERVICE_ROLE_KEY = SERVICE_KEY;
  delete process.env.ALLOW_INSECURE_ADMIN;
});

afterEach(() => {
  for (const [key, value] of Object.entries(saved)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

describe("verifyAdminRequest", () => {
  it("accepts the dedicated admin token", async () => {
    await expect(verifyAdminRequest(req({ "x-admin-token": ADMIN_TOKEN }))).resolves.toMatchObject({
      authorized: true,
    });
  });

  it("still accepts the legacy header name when it carries the admin token", async () => {
    await expect(verifyAdminRequest(req({ "x-admin-secret": ADMIN_TOKEN }))).resolves.toMatchObject({
      authorized: true,
    });
  });

  // The audit finding: the service role key doubled as the admin secret. Against
  // the old implementation this returns authorized:true.
  it("rejects the database service role key used as an admin secret", async () => {
    const result = await verifyAdminRequest(req({ "x-admin-secret": SERVICE_KEY }));

    expect(result.authorized).toBe(false);
    expect(result.error).toContain("ADMIN_API_TOKEN");
  });

  it("rejects a wrong token", async () => {
    await expect(verifyAdminRequest(req({ "x-admin-token": "nope" }))).resolves.toMatchObject({
      authorized: false,
    });
  });

  it("rejects a request with no credentials at all", async () => {
    await expect(verifyAdminRequest(req())).resolves.toMatchObject({ authorized: false });
  });

  // Old code authorised any Bearer token whenever NODE_ENV was not "production",
  // which is one misconfigured env var away from an open door.
  it("does not authorise on a Bearer token when no auth backend is configured", async () => {
    delete process.env.SUPABASE_URL;
    delete process.env.VITE_SUPABASE_URL;
    const result = await verifyAdminRequest(req({ Authorization: "Bearer anything" }));

    expect(result.authorized).toBe(false);
  });
});
