import { createFileRoute } from "@tanstack/react-router";
import { compounds } from "@/data/compounds";
import { getSupabaseAdminClient, getSupabaseClient } from "@/lib/supabase";
import { handleSaveLead, type LeadRow } from "@/lib/lead-capture";
import { createRateLimiter } from "@/lib/rate-limit";

// Per-instance best effort. The hard limit belongs at the edge (Vercel Firewall).
const leadLimiter = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

function clientKeyFrom(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for") || "";
  const first = forwarded.split(",")[0].trim();
  return first || request.headers.get("x-real-ip") || "unknown";
}

function resolveProject(slug: string) {
  const match = compounds.find(
    (c) => c.slug === slug || c.name.toLowerCase() === slug.toLowerCase(),
  );
  if (!match) return undefined;
  return {
    projectName: match.name,
    developerSlug: match.developerSlug,
    destination: match.destination,
  };
}

// @ts-ignore
export const Route = createFileRoute("/api/save-lead")({
  server: {
    handlers: {
      POST: async (event: any) => {
        const request: Request = event.request;
        const adminClient = getSupabaseAdminClient();
        const supabase = adminClient || getSupabaseClient();

        return handleSaveLead(request, {
          rateLimit: leadLimiter,
          allowPrivateContact: Boolean(
            adminClient && process.env.ATLAS_PRIVATE_CONTACT_READY === "true",
          ),
          clientKey: clientKeyFrom(request),
          resolveProject,
          insertLead: supabase
            ? async (row: LeadRow) => {
                const { error } = await supabase.from("leads").insert([
                  {
                    id: row.id,
                    name: row.name,
                    phone: row.phone,
                    email: row.email,
                    project_slug: row.projectSlug,
                    project_name: row.projectName,
                    developer_slug: row.developerSlug,
                    destination: row.destination,
                    budget: row.budget,
                    notes: row.notes,
                    status: row.status,
                    created_at: row.createdAt,
                  },
                ]);
                return { error };
              }
            : null,
        });
      },
    },
  },
});
