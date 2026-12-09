import { describe, it, expect } from "vitest";
import { compoundBySlug, compounds } from "@/data/compounds";
import { plansForProject } from "@/data/payment-plans";

type Plan = {
  id: string;
  label: string;
  kind?: string;
  downPaymentPct?: number;
  years: number;
  month3Pct?: number;
  month6Pct?: number;
  deliveryPct?: number;
};

// A plan that cannot produce a schedule prints an unusable offer, so every plan the
// atlas offers must leave a balance to instal and must never take more than the price.
function impossibleReason(p: Plan): string | null {
  const down = p.downPaymentPct ?? 0;
  const extras = (p.month3Pct ?? 0) + (p.month6Pct ?? 0) + (p.deliveryPct ?? 0);
  if (down > 100) return `down payment ${down}% is above the price`;
  if (down >= 100 && p.years > 0) return `down payment ${down}% leaves nothing to instal over ${p.years} years`;
  if (down + extras > 100) return `down ${down}% plus other payments ${extras}% exceeds the price`;
  if (p.years < 0) return `negative term ${p.years}`;
  return null;
}

describe("every plan in the atlas can produce a schedule", () => {
  it("offers no plan that takes the whole price up front and still asks for instalments", () => {
    const offenders: string[] = [];
    for (const c of compounds) {
      for (const p of (c.paymentPlans ?? []) as Plan[]) {
        const reason = impossibleReason(p);
        if (reason) offenders.push(`${c.slug} | ${p.id} | ${p.label} | ${reason}`);
      }
    }
    expect(offenders).toEqual([]);
  });

  it("checks a real plan set, so an empty sweep cannot pass", () => {
    const withPlans = compounds.filter((c) => (c.paymentPlans ?? []).length > 0);
    expect(withPlans.length).toBeGreaterThan(200);
  });

  it("rejects the shape that was actually wrong, as a guard on the check itself", () => {
    expect(
      impossibleReason({ id: "x", label: "100% down · 8 years equal installments", downPaymentPct: 100, years: 8 }),
    ).toContain("nothing to instal");
  });
});

describe("Hacienda Blue carries the plan Sayed gave", () => {
  const blue = compoundBySlug("hacienda-blue");

  it("is a Palm Hills project with a plan that leaves a balance", () => {
    expect(blue?.developerSlug).toBe("palm-hills-developments");
    const plans = (blue?.paymentPlans ?? []) as Plan[];
    expect(plans.length).toBeGreaterThan(0);
    for (const p of plans) {
      expect(p.downPaymentPct ?? 0).toBeLessThan(100);
      expect(p.years).toBeGreaterThan(0);
    }
  });

  it("is 2.5% down over 12 years, as he corrected it on 10 December 2026", () => {
    const plans = (blue?.paymentPlans ?? []) as Plan[];
    expect(plans[0]?.downPaymentPct).toBe(2.5);
    expect(plans[0]?.years).toBe(12);
    expect(blue?.paymentPlanSource).toContain("2026-12-10");
    expect(blue?.paymentPlan ?? "").toContain("2.5%");
  });

  it("keeps the instalments flat, because he gave no escalation rate", () => {
    const plans = (blue?.paymentPlans ?? []) as Plan[];
    expect(plans[0]?.installmentType).toBe("Equal");
    expect((plans[0] as Plan & { approximate?: boolean })?.approximate).toBe(false);
  });

  it("offers one plan, not two that disagree on the down payment", () => {
    const offers = plansForProject(blue!);
    expect(offers).toHaveLength(1);
    expect(offers[0].downPaymentPct).toBe(2.5);
    expect(offers[0].years).toBe(12);
  });

  it("drops the Hassan Allam terms that were pasted onto it", () => {
    expect(blue?.paymentPlan ?? "").not.toContain("Hassan Allam");
    expect((blue?.paymentPlans ?? []).map((p) => p.id)).not.toContain("hacienda-blue-2");
  });
});
