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

describe("the two corrections from this batch", () => {
  const bySlug = (slug: string) => compounds.find((c) => c.slug === slug)!;

  it("puts Elm Tree Park in Sarai, with its pin in the Sarai cluster", () => {
    const c = bySlug("elm-tree-park");
    expect(c.destination).toBe("sarai");
    expect((projectLocations as any)["elm-tree-park"].destination).toBe("sarai");
    // The Sarai project's own pin, and the Elm Tree Park pin, are in one cluster.
    const sarai = bySlug("sarai");
    const dLat = Math.abs(c.lat - sarai.lat);
    const dLng = Math.abs(c.lng - sarai.lng);
    expect(dLat).toBeLessThan(0.05);
    expect(dLng).toBeLessThan(0.05);
    expect(c.developer).toBe("Madinet Masr");
  });

  it("puts Mountain View Grand Valley at the position its own maps link gives", () => {
    const c = bySlug("mountain-view-grand-valley");
    expect(c.lat).toBeCloseTo(29.95928, 5);
    expect(c.lng).toBeCloseTo(31.64318, 5);
    expect((projectLocations as any)["mountain-view-grand-valley"].mapsUrl).toContain("29.95928,31.64318");
  });
});
