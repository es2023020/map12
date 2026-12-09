import { describe, it, expect } from "vitest";
import { compounds } from "@/data/compounds";
import { availabilityFull } from "@/data/availability-full";
import { typeLevelFacts } from "@/lib/availability-facts";

const sheetSlugs = new Set(availabilityFull.map((a) => a.slug));
// The only projects with no live sheet, no type-priced guide and no published price at all.
const ON_REQUEST = ["south-med", "ainava", "lush-valley", "rock-capital-ii"];

describe("type-level facts behind the availability block", () => {
  it("reads the published starting price straight off the project record", () => {
    const alburouj = compounds.find((c) => c.slug === "alburouj")!;
    const f = typeLevelFacts(alburouj)!;
    expect(f.priceFromM).toBe(alburouj.priceFrom);
    expect(f.priceFromM).toBeGreaterThan(0);
    expect(f.types).toEqual(alburouj.types);
    expect(f.deliveryYear).toBe(alburouj.deliveryYear);
  });

  it("returns nothing when the project has no published price, so the page says on request", () => {
    const southMed = compounds.find((c) => c.slug === "south-med")!;
    expect(southMed.priceFrom).toBe(0);
    expect(typeLevelFacts(southMed)).toBeNull();
  });

  it("splits every page: a live sheet, a type-level price, or on request", () => {
    const typeLevel: string[] = [];
    const onRequest: string[] = [];
    for (const c of compounds) {
      if (sheetSlugs.has(c.slug)) continue;
      if (typeLevelFacts(c)) typeLevel.push(c.slug);
      else onRequest.push(c.slug);
    }
    expect(onRequest.sort()).toEqual([...ON_REQUEST].sort());
    expect(typeLevel.length).toBe(195);
    expect(typeLevel.length + onRequest.length + sheetSlugs.size).toBe(compounds.length);
  });

  it("never shows a zero or negative starting price", () => {
    for (const c of compounds) {
      const f = typeLevelFacts(c);
      if (f) expect(f.priceFromM).toBeGreaterThan(0);
    }
  });

  it("keeps the sheet in charge where one exists", () => {
    // Park Sight is the model case: it has its own type-level sheet, so it never uses these facts.
    expect(sheetSlugs.has("park-sight")).toBe(true);
  });
});
