// What a project page may say about availability when the project has no live unit sheet.
//
// The only number allowed here is the starting price already held on the project record,
// published by the developer or taken from the sales sheet. It is never averaged, never
// split across unit types and never estimated: a project with no published price gets
// null, and its page falls back to "availability on request" instead of showing a figure.
import type { Compound } from "@/data/compounds";

export interface TypeLevelFacts {
  /** Published starting price, in EGP millions. */
  priceFromM: number;
  /** The unit types the developer builds here, as the project record holds them. */
  types: string[];
  /** The developer's published size range, when the record has one. */
  unitSizes?: string;
  deliveryYear: number;
  /** True when the year is worked out from a stated build time rather than printed. */
  deliveryDerived: boolean;
  soldOut: boolean;
}

export function typeLevelFacts(
  c: Pick<Compound, "priceFrom" | "types" | "unitSizes" | "deliveryYear" | "deliveryDerived" | "soldOut">,
): TypeLevelFacts | null {
  const priceFromM = typeof c.priceFrom === "number" && c.priceFrom > 0 ? c.priceFrom : 0;
  if (!priceFromM) return null;
  return {
    priceFromM,
    types: Array.isArray(c.types) ? c.types : [],
    ...(c.unitSizes ? { unitSizes: c.unitSizes } : {}),
    deliveryYear: typeof c.deliveryYear === "number" ? c.deliveryYear : 0,
    deliveryDerived: !!c.deliveryDerived,
    soldOut: !!c.soldOut,
  };
}
