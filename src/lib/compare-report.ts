// The words and figures the page, the chat summary and the PDF all print. One place per
// block, so a broker's pasted message, the matrix and the PDF cannot disagree.
import type { ComparePlanSummary } from "@/lib/compare-plan";
import type { PricePerSqmCard } from "@/lib/compare-scope";

export interface PerSqmLines {
  /** "EGP 613,190 / m²" */
  figure: string;
  /** "Cheapest unit: 63 m² at EGP 38,630,000" */
  detail: string;
  /** "Range EGP 289,215 – 658,524 / m² · 34 priced units" */
  range: string;
}

export function perSqmCardLines(
  card: PricePerSqmCard | null,
  money: (v: number) => string,
): PerSqmLines | null {
  if (!card) return null;
  const area = Math.round(card.cheapestArea);
  return {
    figure: `${money(card.figure)} / m²`,
    detail: `Cheapest unit: ${area} m² at ${money(card.cheapestPrice)}`,
    range: `Range ${money(card.lo)} – ${money(card.hi)} / m² · ${card.units} priced unit${card.units === 1 ? "" : "s"}`,
  };
}

export interface PlanLines {
  /** The plan's own name, e.g. "5% down · 8 years". */
  title: string;
  rows: { label: string; value: string }[];
  /** What the money was computed on. */
  basis: string;
}

export function planCardLines(
  plan: ComparePlanSummary | null,
  money: (v: number) => string,
  soldOut = false,
): PlanLines | null {
  if (!plan) return null;
  const area = Math.round(plan.basisArea);
  const availability = soldOut ? [{ label: "Availability", value: "Sold out" }] : [];
  return {
    title: plan.label,
    rows: availability.concat(plan.cash
      ? [
          { label: "Payment", value: "Cash" },
          { label: "Total", value: money(plan.total) },
        ]
      : [
          { label: "Down payment", value: money(plan.downPayment) },
          { label: "Years", value: String(plan.years) },
          {
            label: "Monthly instalment",
            value: plan.monthlyRisingPct
              ? `${money(plan.monthly)} then +${plan.monthlyRisingPct}% a year`
              : money(plan.monthly),
          },
          { label: "Total paid", value: money(plan.total) },
        ]),
    basis: `Computed on ${money(plan.basis)}${area > 0 ? ` · ${area} m²` : ""} · ${plan.basisLabel}`,
  };
}

/** How a side reads when it is not the whole project: "Phase: Nobu Parcel",
 *  "Chalet units", "2 bed Apartment, 167 m²". Empty string for the whole project. */
export function scopeNote(scopeLabel: string): string {
  const key = scopeLabel.trim().toLowerCase();
  return key === "" || key === "whole project masterplan" || key === "whole project"
    ? ""
    : scopeLabel;
}

/** The page and the PDF say the same thing when the plans are not like-for-like:
 *  monthly instalments computed on units of different sizes cannot be compared
 *  directly. Silent when the sizes are the same, or within 5% of each other. */
export function planBasisNote(areas: number[]): string | null {
  const positive = areas.filter((a) => a > 0);
  if (positive.length < 2) return null;
  const lo = Math.min(...positive);
  const hi = Math.max(...positive);
  if (hi - lo <= Math.max(1, lo * 0.05)) return null;
  return `These plans are computed on different unit sizes (${Math.round(lo)} m² to ${Math.round(
    hi,
  )} m²), so the monthly instalments are not like-for-like.`;
}
