import { describe, expect, it } from "vitest";
import { findWorkspaceProjects } from "../src/lib/workspace-project-search";
import { summarizeFinishing } from "../src/lib/project-finishing";
import { compoundBySlug, compounds } from "../src/data/compounds";

describe("workspace search", () => {
  it("matches both a project name and a unit type across separate fields", () => {
    const matches = findWorkspaceProjects(compounds, "  marassi Chalet  ");
    expect(matches.some((entry) => entry.slug === "marassi")).toBe(true);
  });
  it("treats compact and expanded EGP figures as starting-price budgets", () => {
    const matches = findWorkspaceProjects(compounds, "12M");
    expect(matches.length).toBeGreaterThan(0);
    expect(matches.every((entry) => entry.priceFrom > 0 && entry.priceFrom <= 12)).toBe(true);
    expect(findWorkspaceProjects(compounds, "EGP 12,000,000").map((x) => x.slug)).toEqual(
      matches.map((x) => x.slug),
    );
  });
});

describe("comparison facts", () => {
  it("uses the project's canonical readiness and reports variant finishes without guessing", () => {
    expect(compoundBySlug("vye-sodic")?.status).toBe("RTM");
    expect(
      summarizeFinishing([
        {
          finishing: "Semi Finished",
          units: [
            { finishing: "Finished" },
            { finishing: "Semi Finished" },
            { finishing: "Core & Shell" },
          ],
        },
      ]),
    ).toBe("Core & Shell · Finished · Semi Finished");
    expect(summarizeFinishing([])).toBe("Not stated");
  });
});
