import { createFileRoute } from "@tanstack/react-router";
import { handleSession } from "@/lib/developer-portal-api.server";

// Who the caller is, according to the server: their email, their role, and the
// single developer slug their account is a member of. The portal renders from
// this response, not from anything it keeps in the browser.
// @ts-ignore
export const Route = createFileRoute("/api/developer/session")({
  server: {
    handlers: {
      GET: async (event: any) => handleSession(event.request),
    },
  },
});
