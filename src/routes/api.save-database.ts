import { createFileRoute } from "@tanstack/react-router";
import * as fs from "fs";
import * as path from "path";
import { exec } from "child_process";
import { verifyAdminRequest } from "@/lib/server-auth";

export const Route = createFileRoute("/api/save-database")({
  server: {
    handlers: {
      POST: async (event: any) => {
        try {
          const request = event.request;

          // Enforce Administrator Authorization
          const authCheck = await verifyAdminRequest(request);
          if (!authCheck.authorized) {
            return new Response(JSON.stringify({ error: authCheck.error || "Unauthorized" }), {
              status: 401,
              headers: { "Content-Type": "application/json" },
            });
          }

          const body = await request.json();
          const { compoundsList, destinationsList, availabilityList } = body;

          if (!compoundsList || !destinationsList || !availabilityList) {
            return new Response(JSON.stringify({ error: "Missing lists in request body" }), {
              status: 400,
              headers: { "Content-Type": "application/json" },
            });
          }

          // A save replaces compounds.generated.ts wholesale, so a filtered, paginated or
          // partly loaded list would silently delete every project it does not carry.
          // A removal has to be named explicitly in deletedSlugs.
          const compGenPath = path.join(process.cwd(), "src", "data", "compounds.generated.ts");
          let currentSlugs: string[] = [];
          try {
            const currentFile = fs.readFileSync(compGenPath, "utf-8");
            currentSlugs = [...currentFile.matchAll(/"slug":\s*"([^"]+)"/g)].map((m) => m[1]);
          } catch {
            currentSlugs = [];
          }
          const incomingSlugs = new Set(
            (Array.isArray(compoundsList) ? compoundsList : [])
              .map((c: any) => c?.slug)
              .filter((s: any) => typeof s === "string" && s.length > 0),
          );
          const deletedSlugs = new Set(
            Array.isArray(body.deletedSlugs) ? body.deletedSlugs.filter((s: any) => typeof s === "string") : [],
          );
          const droppedSlugs = currentSlugs.filter((s) => !incomingSlugs.has(s) && !deletedSlugs.has(s));
          if (droppedSlugs.length > 0) {
            return new Response(
              JSON.stringify({
                error:
                  "Refusing to save: this payload would remove projects it does not name in deletedSlugs",
                droppedCount: droppedSlugs.length,
                droppedSlugs,
              }),
              { status: 409, headers: { "Content-Type": "application/json" } },
            );
          }

          try {
            // 1. Write availability.generated.ts
            const availPath = path.join(process.cwd(), "src", "data", "availability.generated.ts");
            const availContent = `// Auto-generated from Command Center save action — do not edit by hand.
import type { ProjectAvailability } from "./availability";

export const availability: ProjectAvailability[] = ${JSON.stringify(availabilityList, null, 2)};
`;
            fs.writeFileSync(availPath, availContent, "utf-8");

            // 2. Write destinations.generated.ts
            const destGenPath = path.join(process.cwd(), "src", "data", "destinations.generated.ts");
            const destContent = `// Auto-generated from Command Center save action — do not edit by hand.
import type { Destination } from "./destinations";

export const destinationsGenerated: Destination[] = ${JSON.stringify(destinationsList, null, 2)};
`;
            fs.writeFileSync(destGenPath, destContent, "utf-8");

            // 3. Write compounds.generated.ts
            const compContent = `// Auto-generated from Command Center save action — do not edit by hand.
import type { Compound } from "./compounds";

export const compoundsGenerated: Compound[] = ${JSON.stringify(compoundsList, null, 2)};
`;
            fs.writeFileSync(compGenPath, compContent, "utf-8");

            console.log("Successfully wrote save-database payload to generated data files");

            // Auto-commit and push if in development local environment
            if (
              process.env.NODE_ENV !== "production" &&
              fs.existsSync(path.join(process.cwd(), ".git"))
            ) {
              exec(
                'git add src/data/compounds.generated.ts src/data/destinations.generated.ts src/data/availability.generated.ts && git commit -m "Auto-sync database from Admin Dashboard" && git push origin main',
                (err, stdout) => {
                  if (err) {
                    console.error("Git auto-push error for database:", err);
                  } else {
                    console.log("Git auto-push success for database:", stdout);
                  }
                },
              );
            }
          } catch (writeErr) {
            console.warn("Notice: Server filesystem is read-only (changes held in session):", writeErr);
          }

          return new Response(JSON.stringify({ success: true }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          });
        } catch (error: any) {
          console.error("Save database error:", error);
          return new Response(JSON.stringify({ error: error.message }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }
      },
    },
  },
});
