/**
 * When a project counts as ready to move.
 *
 * The owner's definition (9 December 2026): a delivery is ready to move if it is
 * already delivered, or if it falls between today and nine months from today.
 * Anything further out is off-plan. On that date the window ran to 9 September 2027.
 *
 * Two things this file is explicit about rather than hiding:
 * - When only a year is known, the delivery is taken as 30 June of that year, not
 *   31 December, so a project dated "2027" can fall inside a window that ends in
 *   September 2027 instead of being pushed out by an assumed December date.
 * - When a quarter is known, the earliest date in that quarter is used, because the
 *   question is whether the delivery could fall inside the window.
 */

export type DeliveryFacts = {
  deliveryYear?: number | null;
  /** An ISO date when the delivery date, or the start of its quarter, is known. */
  deliveryDate?: string | null;
};

export const NINE_MONTHS = 9;

/** Today plus nine months: the last delivery date that still reads ready to move. */
export function readyWindowEnd(now: Date): Date {
  const end = new Date(now.getTime());
  end.setMonth(end.getMonth() + NINE_MONTHS);
  return end;
}

/** The date a project's status is judged on, or null when nothing is known. */
export function deliveryDateFor(facts: DeliveryFacts): Date | null {
  if (facts.deliveryDate) {
    const exact = new Date(facts.deliveryDate);
    if (!Number.isNaN(exact.getTime())) return exact;
  }
  if (typeof facts.deliveryYear === "number" && Number.isFinite(facts.deliveryYear)) {
    return new Date(Date.UTC(facts.deliveryYear, 5, 30));
  }
  return null;
}

/** Ready to move when the delivery is in the past or inside the next nine months. */
export function statusFromDelivery(
  facts: DeliveryFacts,
  now: Date = new Date(),
): "RTM" | "Off-Plan" {
  const date = deliveryDateFor(facts);
  if (!date) return "Off-Plan";
  return date.getTime() <= readyWindowEnd(now).getTime() ? "RTM" : "Off-Plan";
}
