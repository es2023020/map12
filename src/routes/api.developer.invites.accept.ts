import { createFileRoute } from "@tanstack/react-router";
import { handleAcceptInvite } from "@/lib/developer-invites.server";

// POST /api/developer/invites/accept  { token, password, fullName? }
// Public, but the token is single-use, expires, and is bound to one developer.
// @ts-ignore
export const Route = createFileRoute("/api/developer/invites/accept")({
  server: {
    handlers: {
      POST: async (event: any) => handleAcceptInvite(event.request),
    },
  },
});
