// The Lakes is a phase inside the existing SODIC East, priced by unit type from the
// user's 9 Dec 2026 list. Eastvale's areas are averages. Both are pinned here so a later
// data change cannot silently drop the phase, the areas or the average labelling.
import { describe, expect, it } from "vitest";
import { availabilityFull } from "@/data/availability-full";
import { compoundBySlug } from "@/data/compounds";
import { getTypePricing } from "@/data/type-pricing.generated";

const sodicEast = availabilityFull.find((a) => a.slug === "sodic-east")!;
const lakesRows = sodicEast.breakdown.filter((b) => b.cluster === "The Lakes");

describe("The Lakes inside SODIC East", () => {
  it("sits beside the project's own sheet without replacing it", () => {
    const real = sodicEast.breakdown.filter((b) => !b.typeLevel);
    expect(real.length).toBeGreaterThan(0);
    expect(sodicEast.totalAvailable).toBeGreaterThan(0);
    expect(lakesRows.length).toBe(6);
    expect(lakesRows.every((r) => r.typeLevel)).toBe(true);
  });

  it("carries the supplied starting prices", () => {
    const byType = Object.fromEntries(lakesRows.map((r) => [r.type, r.minPriceM]));
    expect(byType).toEqual({
      "1 Bedroom": 8.2,
      "2 Bedrooms + Nanny": 13.1,
      "3 Bedrooms + Nanny": 15.1,
      "3 Bedroom Duplex": 20.5,
      "3 Bedroom Loft": 23.5,
      "4 Bedrooms + Nanny": 26.5,
    });
  });

  it("carries the 0% plan and the 2030 delivery", () => {
    expect(lakesRows[0].paymentPlan).toMatch(/0% down/i);
    expect(lakesRows[0].deliveryNote).toMatch(/2030/);
  });

  it("does not touch the project's own starting price", () => {
    // The sheet's cheapest unit, unchanged by the phase rows added beside it.
    expect(compoundBySlug("sodic-east")!.priceFrom).toBeCloseTo(12.22, 2);
  });
});

describe("Eastvale", () => {
  const rows = getTypePricing("eastvale")!.rows;

  it("keeps the average areas the release sheet gives", () => {
    const byType = Object.fromEntries(rows.map((r) => [r.type, [r.minSqm, r.maxSqm]]));
    expect(byType).toEqual({
      "1 Bedroom Apartment": [77, 77],
      "2 Bedrooms + Nanny": [134, 134],
      "3 Bedrooms + Nanny": [177, 177],
      "3 Bedroom Loft": [222, 222],
      "3 Bedroom Duplex": [213, 213],
    });
  });

  it("labels every price as an average, never a starting price", () => {
    expect(rows.every((r) => r.priceKind === "average")).toBe(true);
  });

  it("delivers in 2030 and keeps the supplied from-price", () => {
    const comp = compoundBySlug("eastvale")!;
    expect(comp.deliveryYear).toBe(2030);
    expect(comp.priceFrom).toBeCloseTo(9.88, 2);
  });
});
