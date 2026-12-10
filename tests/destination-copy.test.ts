import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { compoundsByDestination } from "@/data/compounds";
import { destinations } from "@/data/destinations";
import { plansForProject } from "@/data/payment-plans";

const route = readFileSync(
  fileURLToPath(new URL("../src/routes/destinations.$slug.tsx", import.meta.url)),
  "utf8",
);

describe("destination 'why buy' copy is read off the data", () => {
  it("no longer names developers that are not in the destination", () => {
    // The old copy named the same five developers on every page, including Assiut.
    expect(route).not.toContain("Home to master plans by Palm Hills, Ora");
    expect(route).toContain("destDevelopers.slice(0, 5)");
    const assiut = compoundsByDestination("assiut").map((c) => c.developer);
    expect(assiut).toEqual(["Madinet Masr"]);
    expect(assiut).not.toContain("Palm Hills Developments");
  });

  it("only claims beachfront where the destination has beachfront projects", () => {
    expect(route).not.toContain("swimmable lagoons, beach");
    expect(route).toContain("beachProjects.length > 0");
    expect(compoundsByDestination("assiut").filter((c) => c.beachfront)).toHaveLength(0);
    const sahel = compoundsByDestination("ras-el-hekma");
    expect(sahel.filter((c) => c.beachfront).length).toBeGreaterThan(0);
  });

  it("states the longest real payment term instead of a fixed eight years", () => {
    expect(route).not.toContain("payment schedules up\n                    to 8 years");
    expect(route).toContain("destPlanYears");
    const years = compoundsByDestination("assiut").flatMap((c) =>
      plansForProject(c).map((p) => p.years ?? 0),
    );
    expect(Math.max(0, ...years)).toBeGreaterThan(0);
  });

  it("keeps every destination renderable", () => {
    for (const d of destinations) {
      expect(() => compoundsByDestination(d.slug)).not.toThrow();
    }
  });
});
