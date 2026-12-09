import { describe, expect, test } from "vitest";
import { compoundBySlug } from "../src/data/compounds";
import { typePricingBySlug } from "../src/data/type-pricing.generated";
import { planNumbers } from "../src/lib/plan-math";
import { defaultPlan, plansForProject } from "../src/data/payment-plans";
import { comparisonPlan, summarizePlan } from "../src/lib/compare-plan";

/**
 * Kayan City's plan is not flat: 10% down over three months, a monthly instalment that
 * starts at 17,000 and grows 10% a year, and an annual bulk payment that starts at 150,000
 * and grows 100,000 a year. These tests read it the way the calculator reads it, through
 * the project the app actually stores.
 */
function kayanPlan() {
  const comp = compoundBySlug("kayan-city");
  expect(comp).toBeTruthy();
  const plans = (comp as { paymentPlans?: Array<Record<string, unknown>> }).paymentPlans ?? [];
  expect(plans.length).toBeGreaterThan(0);
  return plans[0];
}

describe("Kayan City payment plan", () => {
  test("the project carries the escalating plan, nine years, 10% down over three months", () => {
    const plan = kayanPlan();
    expect(plan.years).toBe(9);
    expect(plan.downPaymentPct).toBe(10);
    expect(plan.scheduleSpec).toMatchObject({
      downSplitPct: [2.5, 2.5, 5],
      monthlyStart: 17000,
      monthlyGrowthPct: 10,
      annualStart: 150000,
      annualStep: 100000,
    });
    // The monthly never stops growing; only the annual bulk does.
    expect((plan.scheduleSpec as { monthlyStopYear?: number }).monthlyStopYear).toBeUndefined();
  });

  test("on the 8.0m unit the schedule collects the balance to the pound", () => {
    const plan = kayanPlan();
    const math = planNumbers({ priceEgp: 8_000_000, downPaymentPct: 10, years: 9, scheduleSpec: plan.scheduleSpec as never });
    const s = math.schedule!;
    expect(s.downPayments).toEqual([200_000, 200_000, 400_000]);
    expect(s.financed).toBe(7_200_000);
    expect(s.total).toBe(7_200_000);
    expect(s.rows).toHaveLength(9);
    // Year 1 has nine monthly payments: the three down-payment months carry none.
    expect(s.rows[0]).toMatchObject({ monthly: 17_000, monthlyCount: 9, monthlyTotal: 153_000, annualBulk: 150_000 });
    expect(s.rows[1].monthly).toBe(18_700);
    expect(s.rows[2].monthly).toBe(20_570);
    expect(s.rows[3].monthly).toBe(22_627);
    // The monthly keeps growing 10% a year for all nine years, never holding.
    for (let i = 1; i < s.rows.length; i += 1) {
      expect(s.rows[i].monthly).toBe(Math.round(s.rows[i - 1].monthly * 1.1));
    }
    // The annual bulk is the one that stops growing; the last year closes the schedule.
    expect(s.annualStopYear).toBe(6);
    expect(s.rows[5].annualBulk).toBe(650_000);
    expect(s.rows[8].annualBulk).toBeGreaterThan(650_000);
    expect(s.rows[8].runningTotal).toBe(7_200_000);
    // Year 1 monthly figure is the one the buyer signs up to.
    expect(math.monthly).toBe(17_000);
    expect(math.remaining).toBe(7_200_000);
  });

  test("on the 6.9m unit the annual bulk stops earlier and still lands on the balance", () => {
    const plan = kayanPlan();
    const math = planNumbers({ priceEgp: 6_900_000, downPaymentPct: 10, years: 9, scheduleSpec: plan.scheduleSpec as never });
    const s = math.schedule!;
    expect(s.downPayments).toEqual([172_500, 172_500, 345_000]);
    expect(s.financed).toBe(6_210_000);
    expect(s.total).toBe(6_210_000);
    expect(s.annualStopYear).toBe(4);
    expect(s.rows[3].annualBulk).toBe(450_000);
    expect(s.rows[8].annualBulk).toBeGreaterThan(450_000);
    expect(s.rows[8].runningTotal).toBe(6_210_000);
  });

  test("every year collects more than the year before, and the balance is never overshot before the last year", () => {
    const plan = kayanPlan();
    for (const price of [6_900_000, 8_000_000, 12_500_000]) {
      const s = planNumbers({ priceEgp: price, downPaymentPct: 10, years: 9, scheduleSpec: plan.scheduleSpec as never }).schedule!;
      expect(s.total).toBe(s.financed);
      for (let i = 1; i < s.rows.length; i += 1) {
        expect(s.rows[i].yearTotal).toBeGreaterThan(s.rows[i - 1].yearTotal);
      }
      expect(s.rows[s.rows.length - 2].runningTotal).toBeLessThan(s.financed);
    }
  });

  test("the plan stays off the sold-out unit rows", () => {
    const pricing = typePricingBySlug["kayan-city"];
    expect(pricing.rows.every((r) => r.soldOut === true)).toBe(true);
    expect(pricing.rows.every((r) => r.plan === undefined)).toBe(true);
    // and the project still says the phase is sold out
    expect((compoundBySlug("kayan-city") as { soldOut?: boolean }).soldOut).toBe(true);
  });

  test("a flat plan is calculated exactly as before, with no schedule attached", () => {
    const flat = planNumbers({ priceEgp: 20_000_000, downPaymentPct: 15, years: 7 });
    expect(flat.downPayment).toBe(3_000_000);
    expect(flat.remaining).toBe(17_000_000);
    expect(flat.monthly).toBeCloseTo(17_000_000 / 84, 6);
    expect(flat.annual).toBeCloseTo(17_000_000 / 7, 6);
    expect(flat.quarterly).toBeCloseTo(17_000_000 / 28, 6);
    expect(flat.schedule).toBeUndefined();
  });
});

/**
 * The escalating path is additive: these two compounds' plans are flat, and their
 * calculator figures must be the same numbers the app showed before Kayan City existed.
 */
describe("other compounds keep their figures", () => {
  function planOf(slug: string) {
    const comp = compoundBySlug(slug) as { paymentPlans?: Array<Record<string, unknown>> } | undefined;
    const plans = comp?.paymentPlans ?? [];
    expect(plans.length).toBeGreaterThan(0);
    return plans[0];
  }

  test("O West 15% down · 7 years at EGP 20m is still 3.0m down and 202,381 monthly", () => {
    const p = planOf("o-west");
    const math = planNumbers({ priceEgp: 20_000_000, downPaymentPct: p.downPaymentPct as number, years: p.years as number });
    expect(math.downPayment).toBe(3_000_000);
    expect(math.remaining).toBe(17_000_000);
    expect(Math.round(math.monthly)).toBe(202_381);
    expect(math.schedule).toBeUndefined();
  });

  test("Eastvale 2.5% down · 10 years at EGP 5.5m is still 137,500 down and 44,688 monthly", () => {
    const p = planOf("eastvale");
    const math = planNumbers({ priceEgp: 5_500_000, downPaymentPct: p.downPaymentPct as number, years: p.years as number });
    expect(math.downPayment).toBe(137_500);
    expect(math.remaining).toBe(5_362_500);
    expect(Math.round(math.monthly)).toBe(44_688);
    expect(math.schedule).toBeUndefined();
  });
});

describe("the project's plan list", () => {
  test("recommends the stored escalating plan, not a flat plan parsed from its text", () => {
    const comp = compoundBySlug("kayan-city") as { slug: string; paymentPlan?: string; paymentPlans?: Array<Record<string, unknown>> };
    const plans = plansForProject(comp);
    const withSchedule = plans.filter((p) => p.scheduleSpec);
    expect(withSchedule).toHaveLength(1);
    expect(defaultPlan(plans).scheduleSpec).toBeTruthy();
    // and the card's monthly figure is year 1's instalment, not the flat average
    const card = planNumbers({
      priceEgp: 6_900_000,
      downPaymentPct: defaultPlan(plans).downPaymentPct,
      years: defaultPlan(plans).years,
      scheduleSpec: defaultPlan(plans).scheduleSpec,
    });
    expect(card.monthly).toBe(17_000);
  });
});

describe("the comparison shows the plan's own terms", () => {
  test("Kayan City's monthly figure in a comparison is year 1 of the schedule, and it says it rises", () => {
    const comp = compoundBySlug("kayan-city") as never;
    const summary = summarizePlan(comparisonPlan(comp), {
      basisEgp: 6_900_000,
      basisArea: 133,
      basisLabel: "the project's starting price",
    })!;
    expect(summary.monthly).toBe(17_000);
    expect(summary.monthlyRisingPct).toBe(10);
    expect(summary.scheduleTotal).toBe(6_210_000);
    expect(summary.total).toBe(6_900_000);
  });

  test("a flat plan still reports no rising figure", () => {
    const comp = compoundBySlug("eastvale") as never;
    const summary = summarizePlan(comparisonPlan(comp), {
      basisEgp: 9_880_000,
      basisArea: 77,
      basisLabel: "the project's starting price",
    })!;
    expect(summary.monthlyRisingPct).toBeUndefined();
    expect(summary.scheduleTotal).toBeUndefined();
  });
});

describe("delivery status after the correction", () => {
  test("Marsa Baghush is off-plan with delivery 2027, not ready to move", () => {
    const c = compoundBySlug("marsa-baghush") as { status: string; deliveryYear: number };
    expect(c.status).toBe("Off-Plan");
    expect(c.deliveryYear).toBe(2027);
  });

  test("Koun is off-plan with the last phase in 2029, not ready to move", () => {
    const c = compoundBySlug("koun") as { status: string; deliveryYear: number };
    expect(c.status).toBe("Off-Plan");
    expect(c.deliveryYear).toBe(2029);
  });
});
