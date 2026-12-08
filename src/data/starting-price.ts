// One starting price per project, for every surface.
//
// The list, the map, the project page header, the page body and the plan cards
// all read `Compound.priceFrom`, and that value comes from here, so the number
// cannot drift between screens. It is worked out from the real inventory sheet:
// the cheapest unit that is actually for sale and actually priced. Type-level
// price guides are not units, so they never set a starting price; a project with
// no priced unit falls back to its stated price.
import { availability as realInventory } from "./availability.generated";

/** Unit states a buyer can still act on. Anything else is not for sale. */
const BUYABLE_STATUSES = new Set(["available", "last unit", "last units"]);

/** Cheapest buyable unit in a project, in EGP millions, or null when the sheet has none. */
export function cheapestBuyableUnitM(slug: string): number | null {
  const { cheapest } = pricedUnits(slug);
  return cheapest;
}

/** How many priced, buyable units the sheet carries, and the cheapest of them. */
function pricedUnits(slug: string): { count: number; cheapest: number | null } {
  const entry = realInventory.find((a) => a.slug === slug);
  if (!entry?.breakdown?.length) return { count: 0, cheapest: null };

  let best = Number.POSITIVE_INFINITY;
  let count = 0;
  for (const row of entry.breakdown) {
    if (row.typeLevel) continue;
    for (const unit of row.units ?? []) {
      const price = Number(unit.priceEGP);
      if (!Number.isFinite(price) || price <= 0) continue;
      const status = String(unit.status ?? "").toLowerCase();
      if (status && !BUYABLE_STATUSES.has(status)) continue;
      count += 1;
      const priceM = price / 1_000_000;
      if (priceM < best) best = priceM;
    }
  }
  return { count, cheapest: Number.isFinite(best) ? Math.round(best * 100) / 100 : null };
}

/**
 * The starting price is the cheapest unit a buyer can actually buy today, taken from the
 * developer's own availability sheet. A sheet that lists only a few units still tells the
 * truth about what is for sale, so it wins; projects with no priced unit keep the price
 * they state.
 */
/** The starting price to show: the cheapest buyable unit, else the price the project states. */
export function startingPriceM(slug: string, statedPrice: number | undefined): number | undefined {
  const { cheapest } = pricedUnits(slug);
  return cheapest ?? statedPrice;
}
