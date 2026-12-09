import { paymentPlansGenerated } from "./payment-plans.generated";
import type { PlanScheduleSpec } from "@/lib/plan-math";

export type PaymentPlanKind = "developer" | "resale" | "cash" | "launch" | "legacy";

/** Where a plan came from, which decides the order the calculator offers them in. */
export type PlanSource = "unit" | "project" | "stored";

export type PaymentPlan = {
  id: string;
  label: string;
  kind: PaymentPlanKind;
  type?: string; // equal_installments, cash, ...
  downPaymentPct?: number; // omitted when the developer states only the term (no down payment given)
  years: number;
  discountPct?: number; // discount off the longest-term plan's price for choosing this plan
  month3Pct?: number; // lump sum due 3 months after contract, % of price
  month6Pct?: number;
  deliveryPct?: number; // lump sum due on delivery, % of price
  maintenancePct?: number;
  cashDiscountPct?: number;
  installmentType?: string;
  /** A plan whose instalments grow instead of staying flat (Kayan City). Absent for every flat plan. */
  scheduleSpec?: PlanScheduleSpec;
  approximate?: boolean; // percentages rounded from per-unit prices
  /** unit: the plan stored on the unit/type row. project: the developer's plan for the project.
   *  stored: a structured plan from the plan data. Undefined means stored. */
  source?: PlanSource;
};

export type ProjectPaymentPlans = {
  verifiedAt: string;
  plans: PaymentPlan[];
  text?: string; // replacement display text for the compound's paymentPlan
};

export const paymentPlansBySlug = paymentPlansGenerated as Record<string, ProjectPaymentPlans>;

function firstPct(text: string, re: RegExp): number | undefined {
  const m = text.match(re);
  return m ? parseFloat(m[1]) : undefined;
}

/**
 * The longest term a plan text states: "8 to 10 years" and "up to 10 years" both mean 10.
 * Delivery timing ("Delivery in 4.5 years: 5% down payment, 10 years") is not the term.
 */
function yearsFromText(text: string): number | undefined {
  const range = text.match(/(\d+)\s*(?:-|\u2013|to)\s*(\d+)\s*(?:years?|yrs?)/i);
  if (range) return Math.max(parseInt(range[1], 10), parseInt(range[2], 10));
  const upTo = text.match(/up\s*to\s*(\d+)\s*(?:years?|yrs?)/i);
  if (upTo) return parseInt(upTo[1], 10);
  const equal = text.match(/(\d+)\s*(?:years?|yrs?)\s*equal/i);
  if (equal) return parseInt(equal[1], 10);
  const hyphen = text.match(/(\d+)\s*-\s*year/i);
  if (hyphen) return parseInt(hyphen[1], 10);
  const quarters = text.match(/(\d+)\s*quarters?/i);
  if (quarters) return Math.max(1, Math.round(parseInt(quarters[1], 10) / 4));
  const all = [...text.matchAll(/(\d+(?:\.\d+)?)\s*(?:years?|yrs?)\b/gi)];
  if (all.length) return Math.round(parseFloat(all[all.length - 1][1]));
  return undefined;
}

/**
 * Parse a plan the developer states in words, e.g.
 * "5% down payment + 5% after 3 months, remaining balance spread over 8 to 10 years interest-free".
 * Only what the words say is filled in: no down payment is invented, and a lump sum is read
 * only where the text names it ("after 3 months", "after 6 months", "on delivery").
 */
export function parseStatedPlan(text: string, source: PlanSource = "project", id?: string): PaymentPlan {
  const t = text.replace(/\s+/g, " ").trim();
  const cashOnly = /\bcash\b/i.test(t) && !/installment|instalment|years?/i.test(t);
  const repeated = t.match(/(\d+(?:\.\d+)?)\s*%\s*[x\u00d7]\s*(\d+)/i);
  const dp =
    firstPct(t, /(\d+(?:\.\d+)?)\s*%\s*(?:down|dp\b|downpayment|down payment)/i) ??
    firstPct(t, /down\s*payment[^0-9%]{0,25}(\d+(?:\.\d+)?)\s*%/i) ??
    (repeated ? parseFloat(repeated[1]) * parseInt(repeated[2], 10) : undefined) ??
    firstPct(t, /^(\d+(?:\.\d+)?)\s*%/);
  const month3 = firstPct(t, /(\d+(?:\.\d+)?)\s*%\s*(?:after|in|on)\s*(?:the\s*)?(?:first\s*)?3\s*(?:months?|mo\b|instal?ments?)/i);
  const month6 = firstPct(t, /(\d+(?:\.\d+)?)\s*%\s*(?:after|in|on)\s*(?:the\s*)?6\s*(?:months?|mo\b)/i);
  const delivery = firstPct(t, /(\d+(?:\.\d+)?)\s*%\s*(?:on|at|upon)\s*delivery/i);
  const years = yearsFromText(t) ?? (cashOnly ? 1 : 8);
  return {
    id: id ?? `stated-${source}`,
    label: t,
    kind: cashOnly ? "cash" : "developer",
    type: cashOnly ? "cash" : "installment",
    years,
    source,
    approximate: false,
    ...(cashOnly || dp === undefined ? {} : { downPaymentPct: dp }),
    ...(month3 !== undefined ? { month3Pct: month3 } : {}),
    ...(month6 !== undefined ? { month6Pct: month6 } : {}),
    ...(delivery !== undefined ? { deliveryPct: delivery } : {}),
  };
}

/** Parse a free-text plan ("10% down · 8 years") into a single indicative plan. */
export function parseLegacyPlan(text?: string): PaymentPlan {
  if (text && text.trim()) {
    const p = parseStatedPlan(text, "project", "legacy");
    return { ...p, kind: "legacy", source: undefined };
  }
  return { id: "legacy", label: "10% down · 8 years", kind: "legacy", downPaymentPct: 10, years: 8 };
}

/** All plans for a project: stored plans when we have them, otherwise one indicative plan from the text. */
export function getPaymentPlans(c: { slug: string; paymentPlan?: string; paymentPlans?: PaymentPlan[] }): PaymentPlan[] {
  if (c.paymentPlans && c.paymentPlans.length) return c.paymentPlans;
  const g = paymentPlansBySlug[c.slug];
  if (g && g.plans.length) return g.plans;
  return [parseLegacyPlan(c.paymentPlan)];
}

function planKey(p: PaymentPlan): string {
  return [
    p.kind === "cash" ? "cash" : "plan",
    p.downPaymentPct ?? "-",
    p.years,
    p.month3Pct ?? 0,
    p.month6Pct ?? 0,
    p.deliveryPct ?? 0,
  ].join("|");
}

/**
 * The plans the calculator offers for a project, in the order Sayed set on 8 Dec 2026:
 * the plan stored with the unit first, then the project's own stated plan, then every
 * other plan. Nothing is repeated: a plan that matches one already listed is dropped.
 */
export function plansForProject(
  c: { slug: string; paymentPlan?: string; paymentPlans?: PaymentPlan[] },
  unitPlanText?: string,
): PaymentPlan[] {
  const out: PaymentPlan[] = [];
  const seen = new Set<string>();
  const add = (p: PaymentPlan) => {
    const key = planKey(p);
    if (seen.has(key)) return;
    seen.add(key);
    out.push(p);
  };
  if (unitPlanText && unitPlanText.trim()) add(parseStatedPlan(unitPlanText, "unit", `unit-${c.slug}`));
  if (c.paymentPlan && c.paymentPlan.trim()) add(parseStatedPlan(c.paymentPlan, "project", `project-${c.slug}`));
  for (const p of getPaymentPlans(c)) {
    const stored: PaymentPlan = { ...p, source: p.source ?? "stored" };
    // A plan whose instalments grow carries terms a text parse cannot see: when the
    // project's own text parses to the same down payment and term, the stored plan wins,
    // otherwise the card would show a flat monthly figure for a plan that is not flat.
    if (stored.scheduleSpec && seen.has(planKey(stored))) {
      const at = out.findIndex((q) => planKey(q) === planKey(stored));
      if (at >= 0) out[at] = stored;
      continue;
    }
    add(stored);
  }
  return out;
}

/**
 * Default plan the calculator opens with: the first plan in the order it was offered,
 * so the unit's own plan wins whenever there is one.
 */
export function defaultPlan(plans: PaymentPlan[]): PaymentPlan {
  const first = plans.find((p) => p.kind !== "cash");
  return first ?? plans[0];
}

/**
 * The plan that applies to a unit. The unit's own row wins, then its type row, then the
 * project's plan, so a unit never shows nothing while its project carries a plan.
 */
export function resolveUnitPlan(
  unit?: { paymentPlan?: string } | null,
  typeRow?: { paymentPlan?: string } | null,
  project?: { paymentPlan?: string } | null,
): string | undefined {
  return unit?.paymentPlan || typeRow?.paymentPlan || project?.paymentPlan || undefined;
}

export function isVerified(p: PaymentPlan): boolean {
  return p.kind !== "legacy";
}

/** True when the plan states a down payment percentage we can show and calculate with. */
export function hasDownPayment(p: PaymentPlan): p is PaymentPlan & { downPaymentPct: number } {
  return typeof p.downPaymentPct === "number" && Number.isFinite(p.downPaymentPct);
}
