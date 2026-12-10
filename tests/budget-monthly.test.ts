import { describe, it, expect } from "vitest";
import { compounds } from "@/data/compounds";
import { growingMonthlyFor } from "@/lib/budget-monthly";

const kayan = compounds.find((c) => c.slug === "kayan-city")!;

describe("Budget Finder monthly figure", () => {
  it("shows Kayan's real first-year instalment, not the flat average", () => {
    const m = growingMonthlyFor(kayan, kayan.paymentPlan, 6_900_000)!;
    expect(m).toBeTruthy();
    expect(m.amountEgp).toBe(17_000);
    expect(m.growthPct).toBe(10);
    expect(m.years).toBe(9);
    expect(m.downPaymentEgp).toBe(690_000);
    // The figure this replaces: balance over the term, which nobody ever pays.
    const flatAverage = (6_900_000 * 0.9) / (9 * 12);
    expect(Math.round(flatAverage)).toBe(57_500);
    expect(m.amountEgp).not.toBe(Math.round(flatAverage));
  });

  it("carries the same figure for the 8.0M unit, with its own down payment", () => {
    const m = growingMonthlyFor(kayan, kayan.paymentPlan, 8_000_000)!;
    expect(m.amountEgp).toBe(17_000);
    expect(m.downPaymentEgp).toBe(800_000);
  });

  it("leaves every flat plan to the equal-instalment arithmetic", () => {
    for (const slug of ["eastvale", "alburouj", "badya"]) {
      const c = compounds.find((x) => x.slug === slug);
      if (!c) continue;
      expect(growingMonthlyFor(c, c.paymentPlan, 10_000_000)).toBeNull();
    }
  });

  it("is the only growing plan in the atlas today", () => {
    const growing = compounds.filter((c) => growingMonthlyFor(c, c.paymentPlan, c.priceFrom * 1_000_000));
    expect(growing.map((c) => c.slug)).toEqual(["kayan-city"]);
  });
});
