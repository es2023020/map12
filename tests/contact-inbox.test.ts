import { describe, expect, it, vi } from "vitest";
const { auth, eq, db } = vi.hoisted(() => {
  const auth = vi.fn();
  const eq = vi.fn();
  const db = { auth: { getUser: auth }, from: vi.fn(() => ({ delete: () => ({ eq }) })) };
  return { auth, eq, db };
});
vi.mock("@tanstack/react-router", () => ({ createFileRoute: () => (x: unknown) => x }));
vi.mock("@/lib/supabase", () => ({ getSupabaseAdminClient: () => db }));
import { Route } from "../src/routes/api.admin-contact-inbox";
const remove = (
  Route as unknown as {
    server: { handlers: { DELETE: (args: { request: Request }) => Promise<Response> } };
  }
).server.handlers.DELETE;
function request(token = "") {
  return new Request("https://atlas.test", {
    method: "DELETE",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: JSON.stringify({ id: "lead-test-123" }),
  });
}
describe("contact inbox deletion", () => {
  it("rejects signed-out and non-founder users, and deletes only an exact contact row for the founder", async () => {
    vi.stubEnv("ATLAS_PRIVATE_CONTACT_READY", "true");
    expect((await remove({ request: request() })).status).toBe(401);
    auth.mockResolvedValue({
      data: { user: { email: "broker@example.invalid", email_confirmed_at: "yes" } },
      error: null,
    });
    expect((await remove({ request: request("mock") })).status).toBe(403);
    expect(db.from).not.toHaveBeenCalled();
    auth.mockResolvedValue({
      data: { user: { email: "elsayedshoeip70@gmail.com", email_confirmed_at: "yes" } },
      error: null,
    });
    const maybeSingle = vi
      .fn()
      .mockResolvedValueOnce({ data: null, error: null })
      .mockResolvedValueOnce({ data: { id: "lead-test-123" }, error: null });
    const select = vi.fn(() => ({ maybeSingle }));
    const eqId = vi.fn(() => ({ select }));
    eq.mockReturnValue({ eq: eqId });
    expect((await remove({ request: request("mock") })).status).toBe(404);
    const result = await remove({ request: request("mock") });
    expect(result.status).toBe(200);
    expect(await result.json()).toEqual({ deleted: "lead-test-123" });
    expect(eq).toHaveBeenCalledWith("project_slug", "atlas-contact-inbox");
    expect(eqId).toHaveBeenCalledWith("id", "lead-test-123");
    vi.unstubAllEnvs();
  });
});
