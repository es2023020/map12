import { describe, it, expect } from "vitest";
import { compounds } from "@/data/compounds";
import { projectLocations } from "@/data/project-locations";

describe("the second location map agrees with the main record", () => {
  const pairs = compounds
    .filter((c) => (projectLocations as any)[c.slug])
    .map((c) => ({ slug: c.slug, dest: c.destination, loc: (projectLocations as any)[c.slug].destination }));

  it("covers most of the atlas", () => {
    expect(pairs.length).toBeGreaterThan(300);
  });

  it("has no project whose location entry points at another destination", () => {
    const wrong = pairs.filter((p) => p.dest !== p.loc);
    expect(wrong).toEqual([]);
  });

  it("keeps the two projects from this batch in step", () => {
    expect((projectLocations as any)["la-vista-cascada"].destination).toBe("new-alamein");
    expect((projectLocations as any)["zahw-assuit"].destination).toBe("assiut");
  });
});
