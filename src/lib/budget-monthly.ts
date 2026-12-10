// The monthly figure the Budget Finder list shows for one unit.
//
// A plan whose instalments grow has no single monthly payment, so the list must not divide the
// balance by the term and print the average: that figure is a number nobody will ever pay, and it
// disagrees with the plan card and the calculator for the same project. When the unit's plan
// grows, this returns the plan's own first-year instalment and its growth rate, so the list can
// say what the buyer actually signs up to. Every flat plan keeps the existing equal-instalment
// arithmetic.
import { planNumbers, type PlanScheduleSpec } from "@/lib/plan-math";
import { defaultPlan, plansForProject, type PaymentPlan } from "@/data/payment-plans";

export interface GrowingMonthly {
  /** The plan's first-year monthly instalment, in EGP. */
  amountEgp: number;
  /** The percentage the instalment rises by each year. */
  growthPct: number;
  /** The down payment the plan itself states, since the monthly belongs to it. */
  downPaymentEgp: number;
  /** The plan's term in years. */
  years: number;
}

export function growingMonthlyFor(
  project: { slug: string; paymentPlan?: string; paymentPlans?: PaymentPlan[] },
  unitPlanText: string | undefined,
  priceEgp: number,
): GrowingMonthly | null {
  const plan = defaultPlan(plansForProject(project, unitPlanText));
  const spec: PlanScheduleSpec | undefined = plan?.scheduleSpec;
  if (!plan || !spec || !(plan.years > 0) || !(priceEgp > 0)) return null;
  const n = planNumbers({
    priceEgp,
    downPaymentPct: plan.downPaymentPct,
    years: plan.years,
    month3Pct: plan.month3Pct,
    month6Pct: plan.month6Pct,
    deliveryPct: plan.deliveryPct,
    scheduleSpec: spec,
  });
  if (!(n.monthly > 0)) return null;
  return {
    amountEgp: n.monthly,
    growthPct: spec.monthlyGrowthPct,
    downPaymentEgp: n.downPayment,
    years: plan.years,
  };
}
