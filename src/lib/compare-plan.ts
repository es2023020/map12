// The plan card the comparison shows, built with the same functions the project page's
// plan cards and the calculator use. One plan, one price basis, one arithmetic, so the
// same project cannot show one monthly figure on its own page and another in a
// comparison.
import { defaultPlan, plansForProject, type PaymentPlan } from "@/data/payment-plans";
import { planNumbers } from "@/lib/plan-math";

export interface ComparePlanSummary {
  label: string;
  downPayment: number;
  downPaymentPct?: number;
  years: number;
  months: number;
  monthly: number;
  /** Set when the plan's instalments grow: the yearly increase, in percent. */
  monthlyRisingPct?: number;
  /** Set when the plan has a schedule: what the schedule collects, in EGP. */
  scheduleTotal?: number;
  total: number;
  basis: number;
  basisArea: number;
  basisLabel: string;
  cash: boolean;
}

type CompoundLike = {
  slug: string;
  paymentPlan?: string;
  paymentPlans?: PaymentPlan[];
};

/** The plan the comparison shows: the same one the project page opens with. */
export function comparisonPlan(comp: CompoundLike, unitPlanText?: string): PaymentPlan | null {
  const plans = plansForProject(comp, unitPlanText);
  return plans.length ? defaultPlan(plans) : null;
}

/** A long parsed label is the developer's paragraph; name the plan by its own figures. */
function readableLabel(plan: PaymentPlan): string {
  if (plan.label.length <= 60) return plan.label;
  const parts = [
    plan.kind === "cash"
      ? "Cash"
      : typeof plan.downPaymentPct === "number"
        ? `${plan.downPaymentPct}% down`
        : null,
    plan.kind === "cash" || !plan.years
      ? null
      : `${plan.years} ${plan.years === 1 ? "year" : "years"}`,
  ].filter(Boolean);
  return parts.length ? parts.join(" · ") : plan.label.slice(0, 60).trimEnd();
}

export function summarizePlan(
  plan: PaymentPlan | null,
  opts: { basisEgp: number; basisArea: number; basisLabel: string },
): ComparePlanSummary | null {
  if (!plan || !(opts.basisEgp > 0)) return null;
  const money = planNumbers({
    priceEgp: opts.basisEgp,
    downPaymentPct: plan.downPaymentPct,
    years: plan.years,
    month3Pct: plan.month3Pct,
    month6Pct: plan.month6Pct,
    deliveryPct: plan.deliveryPct,
    cash: plan.kind === "cash",
    cashDiscountPct: plan.cashDiscountPct,
    scheduleSpec: plan.scheduleSpec,
  });
  const schedule = money.schedule;
  return {
    label: readableLabel(plan),
    downPayment: money.downPayment,
    downPaymentPct: plan.downPaymentPct,
    years: plan.years,
    months: money.months,
    monthly: money.monthly,
    ...(schedule && plan.scheduleSpec
      ? { monthlyRisingPct: plan.scheduleSpec.monthlyGrowthPct, scheduleTotal: schedule.total }
      : {}),
    total:
      money.downPayment + money.month3 + money.month6 + money.delivery + money.remaining,
    basis: opts.basisEgp,
    basisArea: opts.basisArea,
    basisLabel: opts.basisLabel,
    cash: plan.kind === "cash",
  };
}

export function comparePlanFor(
  comp: CompoundLike,
  opts: { basisEgp: number; basisArea: number; basisLabel: string; unitPlanText?: string },
): ComparePlanSummary | null {
  return summarizePlan(comparisonPlan(comp, opts.unitPlanText), opts);
}
