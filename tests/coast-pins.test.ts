import { describe, it, expect } from "vitest";
import { compoundRegistry } from "@/data/compound-registry";
import { compounds } from "@/data/compounds";
import { destinations } from "@/data/destinations";
import { projectLocations } from "@/data/project-locations";

const R = 6371;
function km(a: [number, number], b: [number, number]) {
  const dLat = ((b[0] - a[0]) * Math.PI) / 180;
  const dLng = ((b[1] - a[1]) * Math.PI) / 180;
  const la1 = (a[0] * Math.PI) / 180;
  const la2 = (b[0] * Math.PI) / 180;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

describe("Mountain View Crystal", () => {
  it("is on the Sidi Abdelrahman coast, not Ain Sokhna", () => {
    const reg = (compoundRegistry as any)["mountain-view-crystal"];
    expect(reg.destination).toBe("sidi-abdelrahman");
    // The pasted coordinate was in Sheikh Zayed; it is gone so the area rule places the pin.
    expect(reg.lat).toBeUndefined();
    expect(reg.lng).toBeUndefined();
  });

  it("lands inside its own destination after the area rule places it", () => {
    const c = compounds.find((x) => x.slug === "mountain-view-crystal")!;
    const centre = (destinations.find((d) => d.slug === "sidi-abdelrahman") as any).center as [
      number,
      number,
    ];
    expect(km([c.lat, c.lng], centre)).toBeLessThan(25);
  });
});

describe("La Vista Cascada and Kynd Residence", () => {
  it("puts La Vista Cascada at km 130 in New Alamein, keeping the pin that already sits there", () => {
    const reg = (compoundRegistry as any)["la-vista-cascada"];
    expect(reg.destination).toBe("new-alamein");
    expect(reg.km).toBe(130);
    // Google's place name is km 130 on the Alexandria-Marsa Matrouh road, and this pin is the
    // one that already falls on it; the destination and the km field were the wrong side.
    expect(reg.lat).toBeCloseTo(30.990769, 5);
    expect(reg.lng).toBeCloseTo(28.719552, 5);
  });

  it("sets Kynd's pin to the coordinates his Google place link resolves to", () => {
    const reg = (compoundRegistry as any)["kynd-residence-gaia"];
    expect(reg.lat).toBeCloseTo(31.081416, 5);
    expect(reg.lng).toBeCloseTo(28.081628, 5);
    const c = compounds.find((x) => x.slug === "kynd-residence-gaia")!;
    expect(c.destination).toBe("ras-el-hekma");
  });
});

describe("the second location map stays in step", () => {
  const loc = (slug: string) => (projectLocations as any)[slug];

  it("has La Vista Cascada at km 130 El Alamein in both records", () => {
    const c = compounds.find((x) => x.slug === "la-vista-cascada")!;
    expect(c.destination).toBe("new-alamein");
    expect(c.km).toBe(130);
    expect(c.city).toMatch(/El Alamein/);
    expect(loc("la-vista-cascada").destination).toBe("new-alamein");
    expect(loc("la-vista-cascada").location).toMatch(/El Alamein/);
    // Nothing a buyer reads may still sell it as Ras El Hekma.
    expect(c.blurb).not.toMatch(/Ras El Hekma/i);
    expect(c.highlights ?? []).not.toContain("km 204 Ras El Hekma prime location");
  });

  it("has Zahw Assiut in Assiut in both records", () => {
    const c = compounds.find((x) => x.slug === "zahw-assuit")!;
    expect(c.destination).toBe("assiut");
    expect(c.city).toMatch(/Assiut/);
    expect(c.city).not.toMatch(/New Cairo/i);
    expect(loc("zahw-assuit").destination).toBe("assiut");
    expect(loc("zahw-assuit").location).toMatch(/Assiut/);
    expect(loc("zahw-assuit").location).not.toMatch(/New Cairo/i);
  });

  it("keeps the real coordinates in both", () => {
    expect(loc("la-vista-cascada").mapsUrl).toContain("30.990769,28.719552");
    expect(loc("zahw-assuit").mapsUrl).toContain("27.079604,31.065418");
  });
});
