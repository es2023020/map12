import { createFileRoute } from "@tanstack/react-router";
import { handleLeads } from "@/lib/developer-portal-api.server";

// GET /api/developer/leads?dev=<slug>
// A developer gets their own rows and nothing else; asking for another
// developer's slug is refused with 403 before any row is read.
// @ts-ignore
export const Route = createFileRoute("/api/developer/leads")({
  server: {
    handlers: {
      GET: async (event: any) => handleLeads(event.request),
    },
  },
});
