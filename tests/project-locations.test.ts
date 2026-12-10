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

describe("Elm Tree Park carries its own facts, not another project's", () => {
  const c = compounds.find((x) => x.slug === "elm-tree-park")!;
  const text = [c.blurb, c.city, (c.highlights || []).join(" ")].join(" ");

  it("quotes the developer's own price, sizes and plan", () => {
    // Lowest unit still available in the developer's own availability sheet,
    // which is also what Nawy lists (4,184,637 EGP). Madinet Masr advertises a
    // 2,830,000 EGP headline start, and sizes are 36-239 m2 over 12 years.
    expect(c.priceFrom).toBeCloseTo(4.18, 2);
    expect(c.unitSizes).toBe("36–239 m²");
    expect(c.developer).toBe("Madinet Masr");
  });

  it("keeps no Westway or New Zayed copy on the record", () => {
    expect(text).not.toMatch(/Westway/i);
    expect(text).not.toMatch(/New Zayed/i);
    expect(text).not.toMatch(/Dabaa/i);
    expect(text).not.toMatch(/Belle Vie/i);
    expect(text).toMatch(/Sarai/);
  });

  it("leaves Westway copy only on Westway's own project", () => {
    const westway = compounds.filter((x) => /Westway/i.test([x.blurb, x.city, x.developer].join(" "))).map((x) => x.slug);
    expect(westway).toEqual(["elm-tree-new-zayed"]);
  });
});

describe("Elm Tree New Zayed is left as it was, pending the owner's answer", () => {
  const c = compounds.find((x) => x.slug === "elm-tree-new-zayed")!;

  it("stays coherent with the pin it already carried", () => {
    // Unresolved: name and developer say Westway in New Zayed, the pin and maps
    // link say elm Developments' elm Tree in the Northern Expansions. Nothing
    // here changes until that is settled.
    expect(c.destination).toBe("northern-expansion");
    expect((projectLocations as any)["elm-tree-new-zayed"].destination).toBe("northern-expansion");
    expect(c.developer).toBe("Westway Developments");
    expect((projectLocations as any)["elm-tree-new-zayed"].mapsUrl).toContain("query_place_id=ChIJF8z7BztXWBQRHdviliRnJjg");
  });

  it("keeps its pin where it was, because no source gives a New Zayed position", () => {
    // Deliberately unchanged: this coordinate belongs to elm Developments' elm
    // Tree in the Northern Expansions, and moving it without a source would be
    // a guess. If a real position turns up, change this test with it.
    expect(c.lat).toBeCloseTo(30.011195, 6);
    expect(c.lng).toBeCloseTo(30.924748, 6);
  });
});
