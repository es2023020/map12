// Type-level availability.
//
// Some projects only publish prices by unit type (a price guide) and have no
// real inventory sheet. For those projects we synthesise one unit record per
// unit type so the calculator, the budget finder and the project page can treat
// them like any other availability row. Each synthesised record is flagged
// `typeLevel: true` and never counts towards real unit totals.

import { availability as generatedAvailability } from "./availability.generated";
import { typePricingBySlug, type TypePricing } from "./type-pricing.generated";
import { compoundsGenerated } from "./compounds.generated";
import type { ProjectAvailability, UnitBreakdown, UnitListing } from "./availability";

const compoundBySlug = new Map(compoundsGenerated.map((c) => [c.slug, c]));

function typeSlug(type: string): string {
  return type
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function typeLevelBreakdown(slug: string, tp: TypePricing): UnitBreakdown[] {
  const rows: UnitBreakdown[] = [];
  for (const row of tp.rows) {
    // A sold-out type stays on the page with the price it sold for, marked sold out.
    // Dropping it here is what used to leave a project's sold phase with no numbers.
    const minPriceM = typeof row.minPriceM === "number" ? row.minPriceM : undefined;
    if (!minPriceM || minPriceM <= 0) continue;
    const maxPriceM = typeof row.maxPriceM === "number" && row.maxPriceM > 0 ? row.maxPriceM : minPriceM;
    const minSqm = typeof row.minSqm === "number" ? row.minSqm : 0;
    const maxSqm = typeof row.maxSqm === "number" && row.maxSqm > 0 ? row.maxSqm : minSqm;
    const finishing = row.finishing ?? tp.finishing;
    const deliveryNote = row.delivery ?? tp.delivery;
    const paymentPlan = row.plan ?? tp.plan;

    const cluster = row.cluster;
    const unit: UnitListing = {
      id: `${slug}--type-${cluster ? typeSlug(cluster) + "-" : ""}${typeSlug(row.type)}`,
      beds: 0,
      finishing: finishing ?? "",
      areaSqm: minSqm,
      priceEGP: Math.round(minPriceM * 1_000_000),
      status: "Type-level",
      typeLevel: true,
      ...(row.soldOut ? { soldOut: true } : {}),
      ...(cluster ? { cluster } : {}),
      ...(deliveryNote ? { deliveryNote } : {}),
      ...(paymentPlan ? { paymentPlan } : {}),
      ...(row.land ? { landNote: row.land } : {}),
    } as UnitListing;

    rows.push({
      type: row.type,
      available: 0,
      minSqm,
      maxSqm,
      minPriceM,
      maxPriceM,
      typeLevel: true,
      ...(row.soldOut ? { soldOut: true } : {}),
      ...(cluster ? { cluster } : {}),
      ...(finishing ? { finishing } : {}),
      ...(deliveryNote ? { deliveryNote } : {}),
      ...(paymentPlan ? { paymentPlan } : {}),
      units: [unit],
    });
  }
  return rows;
}

/** A type-level availability entry for one project, or undefined when it has no usable type prices. */
export function typeLevelAvailabilityFor(slug: string): ProjectAvailability | undefined {
  const tp = typePricingBySlug[slug];
  if (!tp) return undefined;
  const breakdown = typeLevelBreakdown(slug, tp);
  if (!breakdown.length) return undefined;
  const compound = compoundBySlug.get(slug);
  return {
    slug,
    developer: compound?.developer ?? "",
    totalAvailable: 0,
    typeLevelTotal: breakdown.length,
    breakdown,
    lastUpdated: "Type-level unit sheet",
    note: tp.note,
  };
}

/**
 * Append type-level entries for every type-priced project that has no real
 * availability of its own. Projects with a real inventory sheet are untouched.
 */
export function withTypeLevelAvailability(list: ProjectAvailability[]): ProjectAvailability[] {
  const bySlug = new Map(list.map((a) => [a.slug, a]));
  const extra: ProjectAvailability[] = [];
  // A project with a real sheet keeps it untouched; a type-priced phase of that same
  // project (The Lakes inside SODIC East) is added beside the sheet's own rows.
  const merged = list.map((entry) => {
    const tp = typePricingBySlug[entry.slug];
    if (!tp || !Array.isArray(entry.breakdown) || entry.breakdown.length === 0) return entry;
    const rows = typeLevelBreakdown(entry.slug, tp);
    const known = new Set(entry.breakdown.map((b) => `${b.cluster ?? ""}|${b.type}`));
    const fresh = rows.filter((r) => !known.has(`${r.cluster ?? ""}|${r.type}`));
    if (!fresh.length) return entry;
    return {
      ...entry,
      breakdown: [...entry.breakdown, ...fresh],
      typeLevelTotal: (entry.typeLevelTotal ?? 0) + fresh.length,
    };
  });
  for (const slug of Object.keys(typePricingBySlug)) {
    const existing = bySlug.get(slug);
    if (existing && Array.isArray(existing.breakdown) && existing.breakdown.length > 0) continue;
    const entry = typeLevelAvailabilityFor(slug);
    if (entry) extra.push(entry);
  }
  return extra.length ? [...merged, ...extra] : merged;
}

export const availabilityFull: ProjectAvailability[] = withTypeLevelAvailability(generatedAvailability);
