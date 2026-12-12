import { createFileRoute } from "@tanstack/react-router";
import { getSupabaseAdminClient } from "@/lib/supabase";

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "private, no-store" },
  });
}

const CONTACT_INBOX = "atlas-contact-inbox";

async function handleInbox(request: Request) {
  const bearer = request.headers.get("Authorization")?.match(/^Bearer (\S+)$/i);
  if (!bearer) return json({ error: "Sign in as the founder to access messages." }, 401);
  const db = getSupabaseAdminClient();
  if (!db || process.env.ATLAS_PRIVATE_CONTACT_READY !== "true") {
    return json({ error: "The contact inbox is not yet configured." }, 503);
  }
  const deleting = request.method === "DELETE";
  const failure = deleting ? "The message could not be deleted." : "The inbox could not be loaded.";
  try {
    const {
      data: { user },
      error: authError,
    } = await db.auth.getUser(bearer[1]);
    if (authError || !user) return json({ error: "Sign in again to access messages." }, 401);
    if (!user.email_confirmed_at || user.email?.toLowerCase() !== "elsayedshoeip70@gmail.com") {
      return json({ error: "Only the founder can access these messages." }, 403);
    }
    if (deleting) {
      const body = await request.json().catch(() => null);
      const id = body?.id;
      if (typeof id !== "string" || !/^lead-[a-zA-Z0-9-]{1,59}$/.test(id)) {
        return json({ error: "Invalid contact message ID." }, 400);
      }
      const { data, error } = await db
        .from("leads")
        .delete()
        .eq("project_slug", CONTACT_INBOX)
        .eq("id", id)
        .select("id")
        .maybeSingle();
      if (error) return json({ error: failure }, 502);
      if (!data) return json({ error: "That contact message was not found." }, 404);
      return json({ deleted: data.id });
    }
    const { data, error } = await db
      .from("leads")
      .select("id,name,phone,notes,created_at")
      .eq("project_slug", CONTACT_INBOX)
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) return json({ error: "The inbox could not be loaded." }, 502);
    return json({ messages: data ?? [] });
  } catch {
    return json({ error: failure }, 502);
  }
}

export const Route = createFileRoute("/api/admin-contact-inbox")({
  server: {
    handlers: {
      GET: ({ request }) => handleInbox(request),
      DELETE: ({ request }) => handleInbox(request),
    },
  },
});
