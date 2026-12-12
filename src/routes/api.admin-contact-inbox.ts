import { createFileRoute } from "@tanstack/react-router";
import { getSupabaseAdminClient } from "@/lib/supabase";

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "private, no-store" },
  });
}

export const Route = createFileRoute("/api/admin-contact-inbox")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const bearer = request.headers.get("Authorization")?.match(/^Bearer (\S+)$/i);
        if (!bearer) return json({ error: "Sign in as the founder to view messages." }, 401);
        const db = getSupabaseAdminClient();
        if (!db || process.env.ATLAS_PRIVATE_CONTACT_READY !== "true") {
          return json({ error: "The contact inbox is not yet configured." }, 503);
        }
        try {
          const {
            data: { user },
            error: authError,
          } = await db.auth.getUser(bearer[1]);
          if (authError || !user) return json({ error: "Sign in again to view messages." }, 401);
          if (
            !user.email_confirmed_at ||
            user.email?.toLowerCase() !== "elsayedshoeip70@gmail.com"
          ) {
            return json({ error: "Only the founder can view these messages." }, 403);
          }
          const { data, error } = await db
            .from("leads")
            .select("id,name,phone,notes,created_at")
            .eq("project_slug", "atlas-contact-inbox")
            .order("created_at", { ascending: false })
            .limit(100);
          if (error) return json({ error: "The inbox could not be loaded." }, 502);
          return json({ messages: data ?? [] });
        } catch {
          return json({ error: "The inbox could not be loaded." }, 502);
        }
      },
    },
  },
});
