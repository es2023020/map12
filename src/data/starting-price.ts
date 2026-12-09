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

/** A unit a buyer can still act on, as the sheet lists it. */
export interface BuyableUnit {
  id: string;
  unitNo: string;
  priceEGP: number;
  areaSqm: number;
  beds: number;
  type: string;
  cluster: string;
  deliveryNote: string;
  paymentPlan: string;
}

/** Every priced, buyable unit in a project. Type-level price guides are not units. */
export function buyableUnits(slug: string): BuyableUnit[] {
  const entry = realInventory.find((a) => a.slug === slug);
  if (!entry?.breakdown?.length) return [];
  const out: BuyableUnit[] = [];
  for (const row of entry.breakdown) {
    if (row.typeLevel) continue;
    for (const unit of row.units ?? []) {
      const price = Number(unit.priceEGP);
      if (!Number.isFinite(price) || price <= 0) continue;
      const status = String(unit.status ?? "").toLowerCase();
      if (status && !BUYABLE_STATUSES.has(status)) continue;
      out.push({
        id: String(unit.id ?? ""),
        unitNo: String(unit.unitNo ?? ""),
        priceEGP: price,
        areaSqm: Number(unit.areaSqm) || 0,
        beds: Number(unit.beds ?? row.beds) || 0,
        type: String(unit.type ?? row.type ?? ""),
        cluster: String(unit.cluster ?? row.cluster ?? ""),
        deliveryNote: String(unit.deliveryNote ?? row.deliveryNote ?? ""),
        paymentPlan: String(unit.paymentPlan ?? row.paymentPlan ?? ""),
      });
    }
  }
  return out;
}

/** The cheapest buyable unit in a project with the area it is sold at, or null when the sheet has none. */
export function cheapestBuyableUnitWithArea(
  slug: string,
): { priceEGP: number; areaSqm: number } | null {
  let best: { priceEGP: number; areaSqm: number } | null = null;
  for (const unit of buyableUnits(slug)) {
    if (!best || unit.priceEGP < best.priceEGP) {
      best = { priceEGP: unit.priceEGP, areaSqm: unit.areaSqm };
    }
  }
  return best;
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

// A sheet may always lower the stated price: a cheaper unit that is really for sale is
// the truth. It may raise it only when the sheet looks like full availability, which is
// 25 or more priced buyable units in that project. Below that the import is partial, and
// a partial import (SODIC West lists 3 units, Origami Golf 2) must not push the entry
// price up on evidence that thin. 25 is the line Sayed drew on 8 Dec 2026: the fullest
// sheets run to hundreds of units, the partial ones to single digits.
const FULL_SHEET_UNITS = 25;

/** The starting price to show: the cheapest buyable unit, else the price the project states. */
export function startingPriceM(slug: string, statedPrice: number | undefined): number | undefined {
  const { cheapest, count } = pricedUnits(slug);
  const stated =
    typeof statedPrice === "number" && Number.isFinite(statedPrice) && statedPrice > 0
      ? statedPrice
      : undefined;
  if (cheapest == null) return stated;
  // No stated price at all: the sheet is the only answer we have, however thin.
  if (stated == null) return cheapest;
  if (cheapest <= stated) return cheapest;
  return count >= FULL_SHEET_UNITS ? cheapest : stated;
}
