import { createFileRoute } from "@tanstack/react-router";
import {
  handleCreateAnnouncement,
  handleListAnnouncements,
} from "@/lib/developer-portal-api.server";

// GET  /api/developer/announcements?dev=<slug>
// POST /api/developer/announcements   { developerSlug?, title, content, category }
// The slug written is the one the server resolved from the session, never the
// one the browser asked for.
// @ts-ignore
export const Route = createFileRoute("/api/developer/announcements")({
  server: {
    handlers: {
      GET: async (event: any) => handleListAnnouncements(event.request),
      POST: async (event: any) => handleCreateAnnouncement(event.request),
    },
  },
});
