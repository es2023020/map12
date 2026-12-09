import { describe, expect, test } from "vitest";
import { compoundBySlug } from "../src/data/compounds";
import { defaultPlan, plansForProject } from "../src/data/payment-plans";
import { planNumbers } from "../src/lib/plan-math";
import { comparePlanFor } from "../src/lib/compare-plan";

/** What the project page's plan card shows: its own plan, its own arithmetic. */
function projectPagePlan(slug: string, priceEgp: number) {
  const comp = compoundBySlug(slug);
  if (!comp) throw new Error(`no compound ${slug}`);
  const plan = defaultPlan(plansForProject(comp));
  const money = planNumbers({
    priceEgp,
    downPaymentPct: plan.downPaymentPct,
    years: plan.years,
    month3Pct: plan.month3Pct,
    month6Pct: plan.month6Pct,
    deliveryPct: plan.deliveryPct,
    cash: plan.kind === "cash",
    cashDiscountPct: plan.cashDiscountPct,
  });
  return { plan, money };
}

const SLUGS = ["ogami", "marassi", "hacienda-blue", "grova-east-hills", "mivida", "badya"];

describe("the comparison's plan card matches the project page's", () => {
  for (const slug of SLUGS) {
    test(`${slug}: same plan, same monthly instalment`, () => {
      const comp = compoundBySlug(slug);
      if (!comp || !(comp.priceFrom > 0)) return;
      const priceEgp = comp.priceFrom * 1_000_000;
      const project = projectPagePlan(slug, priceEgp);
      const compare = comparePlanFor(comp, {
        basisEgp: priceEgp,
        basisArea: 0,
        basisLabel: "the project's starting price",
      });
      expect(compare).not.toBeNull();
      expect(compare!.monthly).toBe(project.money.monthly);
      expect(compare!.downPayment).toBe(project.money.downPayment);
      expect(compare!.years).toBe(project.plan.years);
      expect(compare!.months).toBe(project.money.months);
    });
  }

  test("a non-cash plan adds up to the price it was computed on", () => {
    const comp = compoundBySlug("ogami")!;
    const priceEgp = comp.priceFrom * 1_000_000;
    const summary = comparePlanFor(comp, {
      basisEgp: priceEgp,
      basisArea: 150,
      basisLabel: "the project's starting price",
    })!;
    expect(summary.cash).toBe(false);
    expect(Math.round(summary.total)).toBe(Math.round(priceEgp));
    expect(
      Math.round(summary.downPayment + summary.monthly * summary.months),
    ).toBe(Math.round(summary.total));
  });

  test("a project with no plan produces no card rather than a blank one", () => {
    expect(
      comparePlanFor({ slug: "no-such-project" }, { basisEgp: 0, basisArea: 0, basisLabel: "" }),
    ).toBeNull();
  });
});
