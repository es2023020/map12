import { createFileRoute } from "@tanstack/react-router";
import { handleCreateInvite } from "@/lib/developer-invites.server";

// POST /api/developer/invites  { developerSlug, email } - administrator only.
// Returns the one-time invite link; the token is never stored, only its hash.
// @ts-ignore
export const Route = createFileRoute("/api/developer/invites")({
  server: {
    handlers: {
      POST: async (event: any) => handleCreateInvite(event.request),
    },
  },
});
