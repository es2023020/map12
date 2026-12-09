// Price guide by unit type (EGP millions).
// Unit types, not individual units: these rows are NOT availability and must not be shown as unit counts.
export interface TypePriceRow {
  type: string;
  /** "average" when the figure is an average price across available units, not a starting price. */
  priceKind?: "average" | "starting";
  /** The phase or neighbourhood inside the project these rows belong to. */
  cluster?: string;
  minSqm?: number;
  maxSqm?: number;
  minPriceM?: number;
  maxPriceM?: number;
  soldOut?: boolean;
  land?: string;
  garden?: string;
  delivery?: string;
  finishing?: string;
  plan?: string;
  note?: string;
  /** Starting price for this unit type under each payment plan listed in TypePricing.pricePlans. */
  planPrices?: TypePlanPrice[];
}
export interface TypePlanPrice {
  planId: string;
  priceM: number;
}
/** A payment plan the project prices differently from the others (e.g. a shorter term with a discount). */
export interface TypePricePlan {
  id: string;
  label: string;
  discountPct?: number;
}
export interface TypePricing {
  slug: string;
  plan?: string;
  delivery?: string;
  finishing?: string;
  maintenance?: string;
  note?: string;
  /** Set when the price of a unit type depends on the payment plan; rows then carry planPrices. */
  pricePlans?: TypePricePlan[];
  rows: TypePriceRow[];
}

export const typePricingBySlug: Record<string, TypePricing> = {
  // Kayan City (STM, west of the New Administrative Capital) - Sayed's figures, 9 Dec 2026.
  // Evora Greens is phase 1 and it is sold out: a sold-out phase keeps its prices and shows the
  // badge. No payment plan has been supplied for Evora Greens, so none is stated rather than guessed.
  "kayan-city": {
    "slug": "kayan-city",
    "delivery": "Ready to Move",
    "maintenance": "10% of unit price",
    "note": "Evora Greens, phase 1, is sold out. The prices are the starting prices supplied on 9 Dec 2026 and stay beside the badge. Club subscription 2% of unit price. No payment plan has been supplied yet, so none is shown.",
    "rows": [
      { "type": "3 Bedrooms", "cluster": "Evora Greens", "minSqm": 133, "maxSqm": 133, "minPriceM": 6.9, "maxPriceM": 6.9, "soldOut": true, "delivery": "Ready to Move", "note": "Starting price, 133 m2" },
      { "type": "3 Bedrooms", "cluster": "Evora Greens", "minSqm": 142, "maxSqm": 142, "minPriceM": 8.0, "maxPriceM": 8.0, "soldOut": true, "delivery": "Ready to Move", "note": "Starting price, 142 m2" }
    ]
  },
  // O West (Orascom Development, 6th of October) — phases and unit types from the
  // available-inventory sheet of 7 Dec 2026: one row per unit type per section, with the
  // section's own finishing, delivery and payment plan. Prices and areas are the sheet's
  // ranges; nothing is averaged or filled in.
  "o-west": {
    "slug": "o-west",
    "plan": "15% down · 7 years (Tulwa, Club Residence, Hillside) or 5% down · 9 years (all other phases)",
    "maintenance": "6% of unit price",
    "note": "Available inventory, 7 Dec 2026. Clubhouse EGP 485,000 payable over 8 installments. Delivery, finishing and payment plan are per phase, as published in the sheet.",
    "rows": [
      { "type": "2 Bedrooms", "cluster": "Tulwa", "minPriceM": 19.523, "maxPriceM": 21.417, "minSqm": 143, "maxSqm": 147, "finishing": "Finished", "delivery": "Ready to Move", "plan": "15% down · 7 years equal installments" },
      { "type": "2 Bedrooms L", "cluster": "Tulwa", "minPriceM": 20.459, "maxPriceM": 20.459, "minSqm": 150, "maxSqm": 150, "finishing": "Finished", "delivery": "Ready to Move", "plan": "15% down · 7 years equal installments" },
      { "type": "3 Bedrooms+N", "cluster": "Tulwa", "minPriceM": 24.018, "maxPriceM": 26.232, "minSqm": 179, "maxSqm": 193, "finishing": "Finished", "delivery": "Ready to Move", "plan": "15% down · 7 years equal installments" },
      { "type": "3 Bedrooms+N+F", "cluster": "Tulwa", "minPriceM": 26.229, "maxPriceM": 34.939, "minSqm": 204, "maxSqm": 277, "finishing": "Finished", "delivery": "Ready to Move", "plan": "15% down · 7 years equal installments" },
      { "type": "4 Bed Special", "cluster": "Tulwa", "minPriceM": 35.839, "maxPriceM": 35.839, "minSqm": 310, "maxSqm": 310, "finishing": "Finished", "delivery": "Ready to Move", "plan": "15% down · 7 years equal installments" },
      { "type": "3 Bedrooms Garden+N", "cluster": "Club Residence", "minPriceM": 27.074, "maxPriceM": 27.074, "minSqm": 177, "maxSqm": 177, "finishing": "Finished", "delivery": "6 Months", "plan": "15% down · 7 years equal installments" },
      { "type": "3 Bedrooms+N+F", "cluster": "Club Residence", "minPriceM": 24.622, "maxPriceM": 25.341, "minSqm": 205, "maxSqm": 211, "finishing": "Finished", "delivery": "6 Months", "plan": "15% down · 7 years equal installments" },
      { "type": "4 Bedrooms+N", "cluster": "Club Residence", "minPriceM": 28.884, "maxPriceM": 28.884, "minSqm": 207, "maxSqm": 207, "finishing": "Finished", "delivery": "6 Months", "plan": "15% down · 7 years equal installments" },
      { "type": "Duplex", "cluster": "Club Residence", "minPriceM": 28.495, "maxPriceM": 28.624, "minSqm": 229, "maxSqm": 229, "finishing": "Finished", "delivery": "6 Months", "plan": "15% down · 7 years equal installments" },
      { "type": "3 Bedrooms Garden+N", "cluster": "Club Yard", "minPriceM": 24.209, "maxPriceM": 25.992, "minSqm": 179, "maxSqm": 186, "finishing": "Finished", "delivery": "1.5 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "3 Bedrooms+N", "cluster": "Club Yard", "minPriceM": 21.931, "maxPriceM": 23.658, "minSqm": 172, "maxSqm": 187, "finishing": "Finished", "delivery": "1.5 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "Duplex", "cluster": "Club Yard", "minPriceM": 27.232, "maxPriceM": 27.232, "minSqm": 212, "maxSqm": 212, "finishing": "Finished", "delivery": "1.5 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "Loft", "cluster": "Club Yard", "minPriceM": 25.085, "maxPriceM": 29.592, "minSqm": 216, "maxSqm": 219, "finishing": "Finished", "delivery": "1.5 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "1 Bedroom", "cluster": "Midyard", "minPriceM": 9.651, "maxPriceM": 11.226, "minSqm": 80, "maxSqm": 83, "finishing": "Finished", "delivery": "2.5 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "1 Bedroom Garden", "cluster": "Midyard", "minPriceM": 11.343, "maxPriceM": 11.343, "minSqm": 82, "maxSqm": 82, "finishing": "Finished", "delivery": "2.5 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "2 Bedrooms", "cluster": "Midyard", "minPriceM": 13.534, "maxPriceM": 14.906, "minSqm": 116, "maxSqm": 127, "finishing": "Finished", "delivery": "2.5 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "3 Bedrooms", "cluster": "Midyard", "minPriceM": 18.483, "maxPriceM": 18.483, "minSqm": 153, "maxSqm": 153, "finishing": "Finished", "delivery": "2.5 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "3 Bedrooms Penthouse", "cluster": "Midyard", "minPriceM": 21.27, "maxPriceM": 21.27, "minSqm": 163, "maxSqm": 163, "finishing": "Finished", "delivery": "2.5 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "3 Bedrooms+N", "cluster": "Midyard", "minPriceM": 19.542, "maxPriceM": 22.228, "minSqm": 169, "maxSqm": 185, "finishing": "Finished", "delivery": "2.5 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "Duplex", "cluster": "Midyard", "minPriceM": 25.717, "maxPriceM": 27.695, "minSqm": 223, "maxSqm": 223, "finishing": "Finished", "delivery": "2.5 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "Loft", "cluster": "Midyard", "minPriceM": 18.807, "maxPriceM": 29.974, "minSqm": 158, "maxSqm": 227, "finishing": "Finished", "delivery": "2.5 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "2 Bedrooms", "cluster": "Mid Park", "minPriceM": 12.9, "maxPriceM": 14.311, "minSqm": 109, "maxSqm": 118, "finishing": "Finished", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "2 Bedrooms Garden", "cluster": "Mid Park", "minPriceM": 16.575, "maxPriceM": 16.575, "minSqm": 118, "maxSqm": 118, "finishing": "Finished", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "2 Bedrooms Penthouse", "cluster": "Mid Park", "minPriceM": 16.17, "maxPriceM": 16.609, "minSqm": 121, "maxSqm": 121, "finishing": "Finished", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "3 Bedrooms", "cluster": "Mid Park", "minPriceM": 16.6, "maxPriceM": 18.283, "minSqm": 141, "maxSqm": 151, "finishing": "Finished", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "3 Bedrooms Garden", "cluster": "Mid Park", "minPriceM": 18.321, "maxPriceM": 19.434, "minSqm": 149, "maxSqm": 151, "finishing": "Finished", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "3 Bedrooms Penthouse", "cluster": "Mid Park", "minPriceM": 18.938, "maxPriceM": 19.444, "minSqm": 157, "maxSqm": 157, "finishing": "Finished", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "1 Bedroom Penthouse", "cluster": "Parkside", "minPriceM": 7.685, "maxPriceM": 8.255, "minSqm": 68, "maxSqm": 68, "finishing": "Core & Shell", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "2 Bedrooms", "cluster": "Parkside", "minPriceM": 12.129, "maxPriceM": 12.864, "minSqm": 118, "maxSqm": 119, "finishing": "Core & Shell", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "2 Bedrooms", "cluster": "Parkside", "minPriceM": 9.105, "maxPriceM": 10.01, "minSqm": 94, "maxSqm": 99, "finishing": "Semi Finished", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "2 Bedrooms Flat", "cluster": "Parkside", "minPriceM": 13.99, "maxPriceM": 13.99, "minSqm": 117, "maxSqm": 117, "finishing": "Semi Finished", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "2 Bedrooms Garden", "cluster": "Parkside", "minPriceM": 13.67, "maxPriceM": 14.728, "minSqm": 122, "maxSqm": 122, "finishing": "Core & Shell", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "3 Bedrooms", "cluster": "Parkside", "minPriceM": 13.578, "maxPriceM": 14.941, "minSqm": 140, "maxSqm": 145, "finishing": "Core & Shell", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "3 Bedrooms Garden", "cluster": "Parkside", "minPriceM": 15.061, "maxPriceM": 15.845, "minSqm": 142, "maxSqm": 142, "finishing": "Core & Shell", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "3 Bedrooms Garden", "cluster": "Parkside", "minPriceM": 16.334, "maxPriceM": 18.851, "minSqm": 148, "maxSqm": 148, "finishing": "Semi Finished", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "3 Bedrooms Penthouse", "cluster": "Parkside", "minPriceM": 14.448, "maxPriceM": 15.245, "minSqm": 148, "maxSqm": 148, "finishing": "Core & Shell", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "3 Bedrooms Penthouse", "cluster": "Parkside", "minPriceM": 13.771, "maxPriceM": 16.047, "minSqm": 122, "maxSqm": 146, "finishing": "Semi Finished", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "3 Bedrooms Penthouse + N", "cluster": "Parkside", "minPriceM": 18.843, "maxPriceM": 19.607, "minSqm": 175, "maxSqm": 175, "finishing": "Core & Shell", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "Ground Duplex", "cluster": "Parkside", "minPriceM": 19.118, "maxPriceM": 20.379, "minSqm": 177, "maxSqm": 182, "finishing": "Core & Shell", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "Roof Duplex", "cluster": "Parkside", "minPriceM": 18.074, "maxPriceM": 19.288, "minSqm": 182, "maxSqm": 182, "finishing": "Core & Shell", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "1 Bedroom Penthouse", "cluster": "O Views – Multi Family", "minPriceM": 7.891, "maxPriceM": 8.165, "minSqm": 68, "maxSqm": 68, "finishing": "Core & Shell", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "2 Bedrooms Garden", "cluster": "O Views – Multi Family", "minPriceM": 12.509, "maxPriceM": 13.091, "minSqm": 128, "maxSqm": 133, "finishing": "Core & Shell", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "3 Bedrooms Garden", "cluster": "O Views – Multi Family", "minPriceM": 17.106, "maxPriceM": 18.967, "minSqm": 143, "maxSqm": 150, "finishing": "Core & Shell", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "3 Bedrooms Garden+N", "cluster": "O Views – Multi Family", "minPriceM": 16.286, "maxPriceM": 17.624, "minSqm": 145, "maxSqm": 145, "finishing": "Core & Shell", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "3 Bedrooms Penthouse", "cluster": "O Views – Multi Family", "minPriceM": 15.343, "maxPriceM": 17.014, "minSqm": 149, "maxSqm": 149, "finishing": "Core & Shell", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "1 Bedroom Garden", "cluster": "O Riva", "minPriceM": 9.523, "maxPriceM": 9.523, "minSqm": 72, "maxSqm": 72, "finishing": "Flexi Finished", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "2 Bedrooms", "cluster": "O Riva", "minPriceM": 12.622, "maxPriceM": 14.091, "minSqm": 109, "maxSqm": 118, "finishing": "Flexi Finished", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "2 Bedrooms Garden", "cluster": "O Riva", "minPriceM": 13.542, "maxPriceM": 16.393, "minSqm": 117, "maxSqm": 117, "finishing": "Flexi Finished", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "2 Bedrooms Penthouse", "cluster": "O Riva", "minPriceM": 14.245, "maxPriceM": 14.245, "minSqm": 119, "maxSqm": 119, "finishing": "Flexi Finished", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "2 Bedrooms Premium", "cluster": "O Riva", "minPriceM": 15.903, "maxPriceM": 15.903, "minSqm": 111, "maxSqm": 111, "finishing": "Flexi Finished", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "3 Bedrooms Garden Premium", "cluster": "O Riva", "minPriceM": 17.592, "maxPriceM": 22.632, "minSqm": 134, "maxSqm": 160, "finishing": "Flexi Finished", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "3 Bedrooms Garden Premium +N", "cluster": "O Riva", "minPriceM": 21.475, "maxPriceM": 21.475, "minSqm": 160, "maxSqm": 160, "finishing": "Flexi Finished", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "3 Bedrooms Garden+N", "cluster": "O Riva", "minPriceM": 16.807, "maxPriceM": 21.459, "minSqm": 158, "maxSqm": 166, "finishing": "Flexi Finished", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "3 Bedrooms Penthouse + N", "cluster": "O Riva", "minPriceM": 19.223, "maxPriceM": 21.895, "minSqm": 149, "maxSqm": 161, "finishing": "Flexi Finished", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "3 Bedrooms Penthouse Duplex", "cluster": "O Riva", "minPriceM": 18.5, "maxPriceM": 18.5, "minSqm": 163, "maxSqm": 163, "finishing": "Flexi Finished", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "3 Bedrooms Penthouse Duplex + N", "cluster": "O Riva", "minPriceM": 22.903, "maxPriceM": 22.903, "minSqm": 177, "maxSqm": 177, "finishing": "Flexi Finished", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "3 Bedrooms Premium +N", "cluster": "O Riva", "minPriceM": 19.519, "maxPriceM": 19.519, "minSqm": 152, "maxSqm": 152, "finishing": "Flexi Finished", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "3 Bedrooms+N", "cluster": "O Riva", "minPriceM": 14.823, "maxPriceM": 19.475, "minSqm": 147, "maxSqm": 168, "finishing": "Flexi Finished", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "Standalone Villa", "cluster": "Hillside", "minPriceM": 54.851, "maxPriceM": 83.387, "minSqm": 250, "maxSqm": 400, "finishing": "Finished", "delivery": "6 Months", "plan": "15% down · 7 years equal installments" },
      { "type": "Twin Villas", "cluster": "Hillside", "minPriceM": 43.878, "maxPriceM": 43.878, "minSqm": 204, "maxSqm": 204, "finishing": "Core & Shell", "delivery": "6 Months", "plan": "15% down · 7 years equal installments" },
      { "type": "Twin Villas", "cluster": "Hillside", "minPriceM": 49.431, "maxPriceM": 53.371, "minSqm": 255, "maxSqm": 255, "finishing": "Finished", "delivery": "6 Months", "plan": "15% down · 7 years equal installments" },
      { "type": "Standalone Villa", "cluster": "Spring Valley", "minPriceM": 52.694, "maxPriceM": 59.491, "minSqm": 263, "maxSqm": 336, "finishing": "Core & Shell", "delivery": "1.5 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "Townhouse Corner", "cluster": "Spring Valley", "minPriceM": 34.539, "maxPriceM": 36.907, "minSqm": 177, "maxSqm": 206, "finishing": "Core & Shell", "delivery": "1.5 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "Townhouse Middle", "cluster": "Spring Valley", "minPriceM": 32.46, "maxPriceM": 32.46, "minSqm": 211, "maxSqm": 211, "finishing": "Core & Shell", "delivery": "1.5 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "Maisonette", "cluster": "Green Valley", "minPriceM": 23.938, "maxPriceM": 26.102, "minSqm": 235, "maxSqm": 248, "finishing": "Core & Shell", "delivery": "2.5 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "Standalone Villa", "cluster": "Green Valley", "minPriceM": 52.561, "maxPriceM": 73.768, "minSqm": 263, "maxSqm": 405, "finishing": "Core & Shell", "delivery": "2.5 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "Townhouse Corner", "cluster": "Green Valley", "minPriceM": 29.011, "maxPriceM": 34.065, "minSqm": 177, "maxSqm": 206, "finishing": "Core & Shell", "delivery": "2.5 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "Townhouse Middle", "cluster": "Green Valley", "minPriceM": 26.469, "maxPriceM": 31.463, "minSqm": 169, "maxSqm": 211, "finishing": "Core & Shell", "delivery": "2.5 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "Twin Villas", "cluster": "Green Valley", "minPriceM": 41.242, "maxPriceM": 41.242, "minSqm": 207, "maxSqm": 207, "finishing": "Core & Shell", "delivery": "2.5 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "Villa 1.5", "cluster": "Green Valley", "minPriceM": 55.774, "maxPriceM": 59.242, "minSqm": 291, "maxSqm": 291, "finishing": "Core & Shell", "delivery": "2.5 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "Side Villa", "cluster": "Parkside", "minPriceM": 44.184, "maxPriceM": 44.184, "minSqm": 212, "maxSqm": 212, "finishing": "Core & Shell", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "Single Storey", "cluster": "Parkside", "minPriceM": 60.9, "maxPriceM": 62.1, "minSqm": 227, "maxSqm": 227, "finishing": "Core & Shell", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "Townhouse Corner", "cluster": "Parkside", "minPriceM": 25.336, "maxPriceM": 30.123, "minSqm": 169, "maxSqm": 172, "finishing": "Core & Shell", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "Townhouse Middle", "cluster": "Parkside", "minPriceM": 24.703, "maxPriceM": 24.703, "minSqm": 166, "maxSqm": 166, "finishing": "Core & Shell", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "U-Villa", "cluster": "Parkside", "minPriceM": 34.36, "maxPriceM": 34.36, "minSqm": 216, "maxSqm": 216, "finishing": "Core & Shell", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "Side Villa", "cluster": "O Views – Single Family", "minPriceM": 40.612, "maxPriceM": 40.828, "minSqm": 212, "maxSqm": 213, "finishing": "Core & Shell", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "Single Storey", "cluster": "O Views – Single Family", "minPriceM": 54.719, "maxPriceM": 56.198, "minSqm": 227, "maxSqm": 227, "finishing": "Core & Shell", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "Townhouse Corner", "cluster": "O Views – Single Family", "minPriceM": 25.353, "maxPriceM": 28.16, "minSqm": 169, "maxSqm": 172, "finishing": "Core & Shell", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "Townhouse Middle", "cluster": "O Views – Single Family", "minPriceM": 22.48, "maxPriceM": 24.47, "minSqm": 164, "maxSqm": 167, "finishing": "Core & Shell", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
      { "type": "U-Villa", "cluster": "O Views – Single Family", "minPriceM": 34.03, "maxPriceM": 39.87, "minSqm": 212, "maxSqm": 216, "finishing": "Core & Shell", "delivery": "4 Years", "plan": "5% down · 9 years equal installments" },
    ]
  },
  // The Lakes, a phase inside the existing SODIC East. Sayed's figures, 9 Dec 2026.
  // These rows sit beside the project's own developer sheet; they do not replace it and
  // they never set the project's starting price.
  "sodic-east": {
    "slug": "sodic-east",
    "plan": "0% down payment, 10 years equal installments",
    "delivery": "4 Years (2030)",
    "note": "The Lakes phase: starting prices per unit type, as supplied 9 Dec 2026.",
    "rows": [
      { "type": "1 Bedroom", "cluster": "The Lakes", "minPriceM": 8.2, "maxPriceM": 8.2, "note": "Starting price · The Lakes" },
      { "type": "2 Bedrooms + Nanny", "cluster": "The Lakes", "minPriceM": 13.1, "maxPriceM": 13.1, "note": "Starting price · The Lakes" },
      { "type": "3 Bedrooms + Nanny", "cluster": "The Lakes", "minPriceM": 15.1, "maxPriceM": 15.1, "note": "Starting price · The Lakes" },
      { "type": "3 Bedroom Duplex", "cluster": "The Lakes", "minPriceM": 20.5, "maxPriceM": 20.5, "note": "Starting price · The Lakes" },
      { "type": "3 Bedroom Loft", "cluster": "The Lakes", "minPriceM": 23.5, "maxPriceM": 23.5, "note": "Starting price · The Lakes" },
      { "type": "4 Bedrooms + Nanny", "cluster": "The Lakes", "minPriceM": 26.5, "maxPriceM": 26.5, "note": "Starting price · The Lakes" }
    ]
  },
  // Eastvale (SODIC, Mada City) - Sayed's figures, 9 Dec 2026.
  // These are AVERAGE prices per unit type, not starting prices, and are labelled as such.
  // Per-type areas and delivery dates are not published by SODIC, so they are left out.
  "eastvale": {
    "slug": "eastvale",
    "plan": "2.5% down payment, 10 years equal instalments (EGP 250,000 EOI)",
    "note": "Average price and average area per unit type, as supplied 9 Dec 2026. These are averages, not starting prices.",
    "rows": [
      { "type": "1 Bedroom Apartment", "priceKind": "average", "minPriceM": 10.5, "maxPriceM": 10.5, "minSqm": 77, "maxSqm": 77, "note": "Average price and average area · typical floors" },
      { "type": "2 Bedrooms + Nanny", "priceKind": "average", "minPriceM": 17.0, "maxPriceM": 17.0, "minSqm": 134, "maxSqm": 134, "note": "Average price and average area · typical floors" },
      { "type": "3 Bedrooms + Nanny", "priceKind": "average", "minPriceM": 22.3, "maxPriceM": 22.3, "minSqm": 177, "maxSqm": 177, "note": "Average price and average area · typical floors" },
      { "type": "3 Bedroom Loft", "priceKind": "average", "minPriceM": 26.8, "maxPriceM": 26.8, "minSqm": 222, "maxSqm": 222, "note": "Average price and average area · double height, 3rd and 4th floors" },
      { "type": "3 Bedroom Duplex", "priceKind": "average", "minPriceM": 25.3, "maxPriceM": 25.3, "minSqm": 213, "maxSqm": 213, "note": "Average price and average area · ground floor and 3rd and 4th floors" }
    ]
  },
  // Park Sight (IL Cazar, New Capital) — Sayed's own figures, given 7 Dec 2026.
  // Row minPriceM is the lowest plan price for that unit type (used as the project's "starting from");
  // every plan's price is kept in planPrices.
  "park-sight": {
    "slug": "park-sight",
    "pricePlans": [
      { "id": "park-sight-10y", "label": "10-Year Payment Plan" },
      { "id": "park-sight-8y", "label": "8-Year Payment Plan", "discountPct": 8.25 },
      { "id": "park-sight-6y", "label": "6-Year Payment Plan", "discountPct": 16 }
    ],
    "plan": "10-year, 8-year (8.25% discount) or 6-year (16% discount) payment plans",
    "delivery": "4 Years",
    "finishing": "Core & Shell",
    "maintenance": "Apartments EGP 50,000 · Villas EGP 100,000",
    "note": "Type-level unit sheet: starting prices per unit type and payment plan only, with no unit codes, unit counts or per-unit prices. Supplied 7 Dec 2026.",
    "rows": [
      {
        "type": "2 Bedrooms",
        "minPriceM": 4.4,
        "maxPriceM": 4.4,
        "planPrices": [
          { "planId": "park-sight-10y", "priceM": 5.3 },
          { "planId": "park-sight-8y", "priceM": 4.8 },
          { "planId": "park-sight-6y", "priceM": 4.4 }
        ]
      },
      {
        "type": "3 Bedrooms",
        "minPriceM": 5.8,
        "maxPriceM": 5.8,
        "planPrices": [
          { "planId": "park-sight-10y", "priceM": 6.9 },
          { "planId": "park-sight-8y", "priceM": 6.3 },
          { "planId": "park-sight-6y", "priceM": 5.8 }
        ]
      },
      {
        "type": "Townhouse",
        "minPriceM": 14.7,
        "maxPriceM": 14.7,
        "planPrices": [
          { "planId": "park-sight-10y", "priceM": 17.5 },
          { "planId": "park-sight-8y", "priceM": 16.9 },
          { "planId": "park-sight-6y", "priceM": 14.7 }
        ]
      },
      {
        "type": "First-Row Villas",
        "minSqm": 220,
        "maxSqm": 220,
        "minPriceM": 19.9,
        "maxPriceM": 19.9,
        "planPrices": [
          { "planId": "park-sight-10y", "priceM": 24.2 },
          { "planId": "park-sight-8y", "priceM": 23.5 },
          { "planId": "park-sight-6y", "priceM": 19.9 }
        ],
        "note": "220 sqm BUA"
      }
    ]
  },
  "patio-hills": {
    "slug": "patio-hills",
    "rows": [
      {
        "type": "Town House Middle",
        "minSqm": 180,
        "maxSqm": 180,
        "minPriceM": 21.9,
        "maxPriceM": 21.9,
        "land": "149"
      },
      {
        "type": "Town House Corner",
        "minSqm": 195,
        "maxSqm": 195,
        "minPriceM": 28.28,
        "maxPriceM": 28.28,
        "land": "214"
      },
      {
        "type": "Standalone Type A",
        "minSqm": 218,
        "maxSqm": 218,
        "minPriceM": 31.11,
        "maxPriceM": 45.45,
        "land": "252-315"
      },
      {
        "type": "Standalone Type B",
        "minSqm": 255,
        "maxSqm": 255,
        "minPriceM": 38.18,
        "maxPriceM": 40.2,
        "land": "312-342"
      },
      {
        "type": "Standalone Type R1",
        "minSqm": 309,
        "maxSqm": 309,
        "minPriceM": 45.45,
        "maxPriceM": 45.45,
        "land": "364"
      },
      {
        "type": "Standalone Type R2",
        "minSqm": 475,
        "maxSqm": 475,
        "minPriceM": 68.18,
        "maxPriceM": 68.18,
        "land": "659"
      }
    ],
    "plan": "5% down payment, 5% over the first 2 instalments, 8 years equal instalments",
    "delivery": "Sep 2029",
    "maintenance": "8%"
  },
  "patio-jade": {
    "slug": "patio-jade",
    "rows": [
      {
        "type": "Family House Type A Upper",
        "minSqm": 170,
        "maxSqm": 170,
        "soldOut": true,
        "note": "+ 35 m penthouse"
      },
      {
        "type": "Family House Type A Ground",
        "minSqm": 165,
        "maxSqm": 165,
        "minPriceM": 20.05,
        "maxPriceM": 21.06,
        "garden": "100"
      },
      {
        "type": "Family House Type B Upper",
        "minSqm": 185,
        "maxSqm": 185,
        "soldOut": true,
        "note": "+ 35 m penthouse"
      },
      {
        "type": "Family House Type B Ground",
        "minSqm": 180,
        "maxSqm": 180,
        "soldOut": true,
        "garden": "100"
      }
    ],
    "finishing": "Core & Shell (finishing option 25k per m)",
    "maintenance": "8%",
    "note": "Only Family House Type A Ground (165 m) is available. Delivery and payment plan are not stated."
  },
  "el-patio-vera": {
    "slug": "el-patio-vera",
    "rows": [
      {
        "type": "Town House Middle",
        "minSqm": 176.0,
        "maxSqm": 199.0,
        "minPriceM": 18.3,
        "maxPriceM": 18.9,
        "land": "200"
      },
      {
        "type": "Town House Corner",
        "minSqm": 179.0,
        "maxSqm": 206.0,
        "minPriceM": 19.3,
        "maxPriceM": 25.9,
        "land": "250"
      },
      {
        "type": "Twin House Type V",
        "minSqm": 200,
        "maxSqm": 200,
        "minPriceM": 22.5,
        "maxPriceM": 24.0,
        "land": "250"
      },
      {
        "type": "Twin House Type A",
        "minSqm": 241,
        "maxSqm": 241,
        "minPriceM": 25.9,
        "maxPriceM": 30.0,
        "land": "300"
      },
      {
        "type": "Twin House Type B",
        "minSqm": 245,
        "maxSqm": 245,
        "minPriceM": 25.4,
        "maxPriceM": 29.4,
        "land": "300"
      },
      {
        "type": "Stand Alone",
        "minSqm": 324,
        "maxSqm": 324,
        "minPriceM": 39.4,
        "maxPriceM": 42.8,
        "land": "450"
      }
    ],
    "plan": "5% down payment, 5% after 1 month, 7 years. Up to 10 years available (6% added per extra year)",
    "delivery": "2 Years"
  },
  "el-patio-riva": {
    "slug": "el-patio-riva",
    "rows": [
      {
        "type": "1 Bed Ground",
        "minSqm": 85,
        "maxSqm": 85,
        "soldOut": true
      },
      {
        "type": "1 Bed Typical",
        "minSqm": 85,
        "maxSqm": 85,
        "minPriceM": 6.87,
        "maxPriceM": 7.3
      },
      {
        "type": "1 Bed Penthouse",
        "minSqm": 85,
        "maxSqm": 85,
        "soldOut": true
      },
      {
        "type": "2 Beds Ground",
        "minSqm": 125.0,
        "maxSqm": 137.0,
        "minPriceM": 9.93,
        "maxPriceM": 11.72
      },
      {
        "type": "2 Beds Typical",
        "minSqm": 125.0,
        "maxSqm": 137.0,
        "minPriceM": 8.83,
        "maxPriceM": 11.01
      },
      {
        "type": "2 Beds Penthouse",
        "minSqm": 125.0,
        "maxSqm": 137.0,
        "minPriceM": 10.448,
        "maxPriceM": 13.01
      },
      {
        "type": "3 Beds Ground",
        "minSqm": 156.0,
        "maxSqm": 212.0,
        "minPriceM": 11.99,
        "maxPriceM": 14.72
      },
      {
        "type": "3 Beds Typical",
        "minSqm": 156.0,
        "maxSqm": 212.0,
        "minPriceM": 11.38,
        "maxPriceM": 16.6
      },
      {
        "type": "3 Beds Penthouse",
        "minSqm": 156.0,
        "maxSqm": 208.0,
        "minPriceM": 13.51,
        "maxPriceM": 20.0
      }
    ],
    "plan": "5% down payment, 5% over the first 2 instalments, rest over 8 years. Up to 10 years available (6% added per extra year)",
    "delivery": "Dec 2029",
    "finishing": "Semi Finished",
    "maintenance": "8%",
    "note": "Parking 350,000. The 2 Beds Typical upper price is 11,010,000."
  },
  "el-patio-sola": {
    "slug": "el-patio-sola",
    "rows": [
      {
        "type": "2 Beds Ground",
        "minSqm": 123,
        "maxSqm": 123,
        "minPriceM": 9.33,
        "maxPriceM": 9.33,
        "garden": "65"
      },
      {
        "type": "2 Beds Typical",
        "minSqm": 123,
        "maxSqm": 123,
        "minPriceM": 8.25,
        "maxPriceM": 8.25
      },
      {
        "type": "3 Beds Typical",
        "minSqm": 154.0,
        "maxSqm": 200.0,
        "minPriceM": 9.92,
        "maxPriceM": 13.28
      },
      {
        "type": "Penthouse",
        "minSqm": 168,
        "maxSqm": 168,
        "minPriceM": 12.76,
        "maxPriceM": 12.76,
        "garden": "28"
      },
      {
        "type": "Duplex Ground",
        "minSqm": 336,
        "maxSqm": 336,
        "minPriceM": 21.22,
        "maxPriceM": 21.22,
        "garden": "40"
      }
    ],
    "plan": "5% down payment, balance over 31 quarters",
    "delivery": "Sep 2029",
    "finishing": "Semi Finished",
    "maintenance": "8%",
    "note": "3 Beds Ground is shown Sold Out, so it is left out (11.8M-14.82M with delivery 1 Jan 2029 / 1 Jan 2030, Core & Shell). Parking 450,000."
  },
  "patio-oro": {
    "slug": "patio-oro",
    "rows": [
      {
        "type": "Typical",
        "minSqm": 164,
        "maxSqm": 164,
        "minPriceM": 15.58,
        "maxPriceM": 15.58,
        "delivery": "Ready to move",
        "finishing": "Semi Finished",
        "plan": "20% down payment, 4 years equal instalments",
        "note": "Phase 1, G+4"
      },
      {
        "type": "Typical",
        "minSqm": 200,
        "maxSqm": 200,
        "minPriceM": 19.0,
        "maxPriceM": 19.0,
        "delivery": "Ready to move",
        "finishing": "Semi Finished",
        "plan": "20% down payment, 4 years equal instalments",
        "note": "Phase 1, G+4"
      },
      {
        "type": "Penthouse",
        "minSqm": 164,
        "maxSqm": 164,
        "minPriceM": 21.5,
        "maxPriceM": 21.5,
        "delivery": "Ready to move",
        "finishing": "Semi Finished",
        "plan": "20% down payment, 4 years equal instalments",
        "note": "Phase 1, G+4, + 26 m roof"
      },
      {
        "type": "Ground",
        "minSqm": 220,
        "maxSqm": 220,
        "minPriceM": 30.03,
        "maxPriceM": 30.03,
        "delivery": "Jan 2028",
        "finishing": "Fully Finished",
        "plan": "10% down payment, 7 years equal instalments",
        "note": "Phase 3, G+6, + 40 m garden"
      },
      {
        "type": "Typical",
        "minSqm": 220,
        "maxSqm": 220,
        "minPriceM": 23.1,
        "maxPriceM": 28.6,
        "delivery": "Jan 2028",
        "finishing": "Fully Finished",
        "plan": "10% down payment, 7 years equal instalments",
        "note": "Phase 3, G+6"
      },
      {
        "type": "Penthouse",
        "minSqm": 220,
        "maxSqm": 220,
        "minPriceM": 26.565,
        "maxPriceM": 32.89,
        "delivery": "Jan 2028",
        "finishing": "Fully Finished",
        "plan": "10% down payment, 7 years equal instalments",
        "note": "Phase 3, G+6"
      },
      {
        "type": "Ground",
        "minSqm": 164.0,
        "maxSqm": 168.0,
        "minPriceM": 18.97,
        "maxPriceM": 19.41,
        "delivery": "Jan 2030",
        "finishing": "Semi Finished",
        "plan": "5% down payment, 5% after 3 months, 8 years equal instalments",
        "note": "Phase 4, G+6, + 40 m garden"
      },
      {
        "type": "Typical",
        "minSqm": 164.0,
        "maxSqm": 168.0,
        "minPriceM": 15.58,
        "maxPriceM": 15.96,
        "delivery": "Jan 2030",
        "finishing": "Semi Finished",
        "plan": "5% down payment, 5% after 3 months, 8 years equal instalments",
        "note": "Phase 4, G+6"
      },
      {
        "type": "Penthouse",
        "minSqm": 164.0,
        "maxSqm": 168.0,
        "minPriceM": 20.07,
        "maxPriceM": 22.64,
        "delivery": "Jan 2030",
        "finishing": "Semi Finished",
        "plan": "5% down payment, 5% after 3 months, 8 years equal instalments",
        "note": "Phase 4, G+6, + 28 m roof"
      }
    ],
    "maintenance": "8%",
    "note": "Underground parking 450K. Cash discount 20% (Phase 1), 23% (Phase 3), 25% (Phase 4)."
  },
  "patio-vida": {
    "slug": "patio-vida",
    "rows": [
      {
        "type": "3 Beds Ground",
        "minSqm": 158.0,
        "maxSqm": 214.0,
        "minPriceM": 12.51,
        "maxPriceM": 18.71
      },
      {
        "type": "3 Beds Typical",
        "minSqm": 158.0,
        "maxSqm": 214.0,
        "minPriceM": 11.68,
        "maxPriceM": 17.65
      },
      {
        "type": "3 Beds Penthouse",
        "minSqm": 158.0,
        "maxSqm": 214.0,
        "minPriceM": 14.76,
        "maxPriceM": 22.88
      },
      {
        "type": "Duplex Ground",
        "minSqm": 336,
        "maxSqm": 336,
        "minPriceM": 27.69,
        "maxPriceM": 27.69
      }
    ],
    "plan": "5% down payment, 5% over the first 2 instalments, rest over 8 years. Up to 10 years available (6% added per extra year)",
    "delivery": "Jul 2029",
    "finishing": "Semi Finished",
    "maintenance": "8%",
    "note": "Parking 350,000."
  },
  "el-patio-town": {
    "slug": "el-patio-town",
    "rows": [
      {
        "type": "Garden Town House Middle",
        "minSqm": 215.0,
        "maxSqm": 223.0,
        "minPriceM": 30.0,
        "maxPriceM": 31.0,
        "land": "147",
        "delivery": "Jan 2028",
        "note": "Parcel 6"
      },
      {
        "type": "Garden Town House Corner",
        "minSqm": 235,
        "maxSqm": 235,
        "minPriceM": 34,
        "maxPriceM": 34,
        "land": "204",
        "delivery": "Jan 2028",
        "note": "Parcel 6"
      },
      {
        "type": "Town Corner",
        "minSqm": 245,
        "maxSqm": 245,
        "minPriceM": 42.8,
        "maxPriceM": 42.8,
        "land": "297",
        "delivery": "Jan 2028",
        "note": "Parcel 6"
      },
      {
        "type": "Twin",
        "minSqm": 274,
        "maxSqm": 274,
        "minPriceM": 48.0,
        "maxPriceM": 50.0,
        "land": "298-316",
        "delivery": "Jan 2028",
        "note": "Parcel 6"
      },
      {
        "type": "Standalone",
        "minSqm": 341,
        "maxSqm": 341,
        "minPriceM": 72,
        "maxPriceM": 72,
        "land": "438",
        "delivery": "Jan 2028",
        "note": "Parcel 6"
      },
      {
        "type": "Town Middle",
        "minSqm": 237,
        "maxSqm": 237,
        "minPriceM": 33.0,
        "maxPriceM": 36.0,
        "land": "188",
        "delivery": "Sep 2028",
        "note": "Parcel 2"
      },
      {
        "type": "Town Corner",
        "minSqm": 245,
        "maxSqm": 245,
        "minPriceM": 42.8,
        "maxPriceM": 42.8,
        "land": "297",
        "delivery": "Sep 2028",
        "note": "Parcel 2"
      },
      {
        "type": "Standalone",
        "minSqm": 427,
        "maxSqm": 427,
        "minPriceM": 85,
        "maxPriceM": 85,
        "land": "631",
        "delivery": "Sep 2028",
        "note": "Parcel 2"
      },
      {
        "type": "Quadro",
        "minSqm": 239,
        "maxSqm": 239,
        "minPriceM": 36.9,
        "maxPriceM": 36.9,
        "land": "222",
        "delivery": "Jan 2029",
        "finishing": "Fully Finished"
      },
      {
        "type": "Town Middle",
        "minSqm": 237,
        "maxSqm": 237,
        "minPriceM": 38.8,
        "maxPriceM": 38.8,
        "land": "188",
        "delivery": "Jan 2029",
        "finishing": "Fully Finished"
      },
      {
        "type": "Town Corner",
        "minSqm": 249,
        "maxSqm": 249,
        "minPriceM": 45.8,
        "maxPriceM": 45.8,
        "land": "275",
        "delivery": "Jan 2029",
        "finishing": "Fully Finished"
      },
      {
        "type": "Twin",
        "minSqm": 274,
        "maxSqm": 274,
        "minPriceM": 55.0,
        "maxPriceM": 56.0,
        "land": "315-323",
        "delivery": "Jan 2029",
        "finishing": "Fully Finished"
      },
      {
        "type": "Standalone",
        "minSqm": 339,
        "maxSqm": 339,
        "minPriceM": 77.8,
        "maxPriceM": 79.5,
        "land": "421-455",
        "delivery": "Jan 2029",
        "finishing": "Fully Finished"
      }
    ],
    "plan": "5% down payment, 5% after one month, 7 years equal instalments",
    "maintenance": "8%",
    "note": "Delivery by parcel: Parcel 6 Jan 2028, Parcel 2 Sep 2028, third group Jan 2029 (fully finished). Parcel names are not stated for the Jan 2029 group."
  },
  "el-patio-townside": {
    "slug": "el-patio-townside",
    "rows": [
      {
        "type": "Side Villa",
        "minSqm": 225,
        "maxSqm": 225,
        "minPriceM": 32.45,
        "maxPriceM": 36.06,
        "land": "238"
      },
      {
        "type": "Icon Villa",
        "minSqm": 225,
        "maxSqm": 225,
        "minPriceM": 38.01,
        "maxPriceM": 43.86,
        "land": "262-337"
      },
      {
        "type": "Prime Villa",
        "minSqm": 265,
        "maxSqm": 265,
        "minPriceM": 43.2,
        "maxPriceM": 48.0,
        "land": "299-377"
      },
      {
        "type": "Grande Villa",
        "minSqm": 310,
        "maxSqm": 310,
        "minPriceM": 51.5,
        "maxPriceM": 56.55,
        "land": "345-374"
      },
      {
        "type": "Signature Villa",
        "minSqm": 411,
        "maxSqm": 411,
        "minPriceM": 71.72,
        "maxPriceM": 74.53,
        "land": "510-544"
      }
    ],
    "plan": "Plan 1: 5% down payment, 8 years equal instalments. Plan 2: 12% down payment, 9 years equal instalments",
    "delivery": "4 Years",
    "maintenance": "8%",
    "note": "Cash discount 25%. Sports club membership is obligatory (+600K)."
  },
  "patio-casa": {
    "slug": "patio-casa",
    "rows": [
      {
        "type": "4 BDR Apartment Ground",
        "minSqm": 275,
        "maxSqm": 275,
        "minPriceM": 22.8,
        "maxPriceM": 22.8,
        "finishing": "Semi Finished",
        "note": "Pool view"
      },
      {
        "type": "Twin House",
        "minSqm": 201.0,
        "maxSqm": 279.0,
        "minPriceM": 25.78,
        "maxPriceM": 33.98,
        "land": "235-309",
        "finishing": "Core & Shell",
        "note": "Street view"
      }
    ],
    "plan": "20% down payment over 4 years",
    "delivery": "Ready To Move"
  },
  "patio-5-east": {
    "slug": "patio-5-east",
    "rows": [
      {
        "type": "Quadro",
        "minSqm": 202,
        "maxSqm": 202,
        "minPriceM": 24.4,
        "maxPriceM": 24.4,
        "land": "220"
      },
      {
        "type": "Town House Middle",
        "minSqm": 232,
        "maxSqm": 232,
        "minPriceM": 23.5,
        "maxPriceM": 24.7,
        "land": "211"
      },
      {
        "type": "Town House Corner",
        "minSqm": 218.0,
        "maxSqm": 235.0,
        "minPriceM": 29.4,
        "maxPriceM": 36.9,
        "land": "270-351"
      },
      {
        "type": "Twin House",
        "minSqm": 220.0,
        "maxSqm": 269.0,
        "minPriceM": 27.4,
        "maxPriceM": 38.4,
        "land": "248-341"
      }
    ],
    "plan": "20% down payment over 4 years",
    "delivery": "Ready To Move",
    "finishing": "Core & Shell",
    "note": "All street view."
  },
  "patio-prime": {
    "slug": "patio-prime",
    "rows": [
      {
        "type": "Quadro",
        "minSqm": 205.0,
        "maxSqm": 252.0,
        "minPriceM": 24.2,
        "maxPriceM": 31.2,
        "land": "220-286"
      },
      {
        "type": "Town House Middle",
        "minSqm": 213,
        "maxSqm": 213,
        "soldOut": true,
        "land": "197"
      },
      {
        "type": "Town House Corner",
        "minSqm": 222.0,
        "maxSqm": 226.0,
        "minPriceM": 30.4,
        "maxPriceM": 30.4,
        "land": "275"
      },
      {
        "type": "Twin House",
        "minSqm": 255.0,
        "maxSqm": 288.0,
        "minPriceM": 30.4,
        "maxPriceM": 33.7,
        "land": "275-296"
      },
      {
        "type": "Stand Alone",
        "minSqm": 288.0,
        "maxSqm": 332.0,
        "minPriceM": 37.6,
        "maxPriceM": 42.5,
        "land": "364-390",
        "note": "Pool view"
      }
    ],
    "plan": "20% down payment over 4 years",
    "delivery": "Ready To Move",
    "finishing": "Core & Shell",
    "note": "Street view or pool view depending on price."
  },
  "la-vista-cascada": {
    "slug": "la-vista-cascada",
    "rows": [
      {
        "type": "Penthouse (4 bedrooms), pool view",
        "minSqm": 185,
        "maxSqm": 185,
        "minPriceM": 24.8,
        "maxPriceM": 24.8,
        "delivery": "Ready to move",
        "plan": "35% down payment, rest over 3 years, + 10% maintenance",
        "note": "150 m open roof"
      }
    ],
    "finishing": "Fully Finished",
    "note": "One unit available."
  },
  "la-vista-bay-east": {
    "slug": "la-vista-bay-east",
    "rows": [
      {
        "type": "Twin House, sea and pool view",
        "minSqm": 400,
        "maxSqm": 400,
        "minPriceM": 100,
        "maxPriceM": 100,
        "delivery": "Ready to move",
        "plan": "Cash only",
        "garden": "80"
      },
      {
        "type": "Twin House, sea and pool view",
        "minSqm": 320,
        "maxSqm": 320,
        "minPriceM": 80,
        "maxPriceM": 80,
        "delivery": "Ready to move",
        "plan": "20% down payment, 4 years",
        "garden": "160"
      },
      {
        "type": "Twin House, sea and pool view",
        "minSqm": 220,
        "maxSqm": 220,
        "minPriceM": 66,
        "maxPriceM": 66,
        "delivery": "Ready to move",
        "plan": "20% down payment, 4 years",
        "garden": "60"
      },
      {
        "type": "Chalet First, close to the sea, sea view",
        "minSqm": 160,
        "maxSqm": 160,
        "minPriceM": 40,
        "maxPriceM": 40,
        "delivery": "Ready to move",
        "plan": "20% down payment, 4 years"
      },
      {
        "type": "Chalet First, landscape and pool view",
        "minSqm": 150,
        "maxSqm": 150,
        "minPriceM": 17.5,
        "maxPriceM": 17.5,
        "delivery": "Ready to move",
        "plan": "20% down payment, 4 years"
      },
      {
        "type": "Chalet Ground, landscape and pool view",
        "minSqm": 150,
        "maxSqm": 150,
        "minPriceM": 20.5,
        "maxPriceM": 20.5,
        "delivery": "Ready to move",
        "plan": "20% down payment, 4 years",
        "garden": "60"
      },
      {
        "type": "Chalet First, sea and pool view",
        "minSqm": 150,
        "maxSqm": 150,
        "minPriceM": 20.8,
        "maxPriceM": 20.8,
        "delivery": "1 Apr 2026",
        "plan": "20% down payment, 5 years"
      },
      {
        "type": "Chalet Ground, sea and pool view",
        "minSqm": 150,
        "maxSqm": 150,
        "minPriceM": 27.5,
        "maxPriceM": 27.5,
        "delivery": "1 Apr 2026",
        "plan": "20% down payment, 5 years",
        "garden": "60"
      },
      {
        "type": "Chalet First, landscape and pool view",
        "minSqm": 150,
        "maxSqm": 150,
        "minPriceM": 17.5,
        "maxPriceM": 17.5,
        "delivery": "1 Jan 2028",
        "plan": "5% + 5% after 1 month, 7 years"
      },
      {
        "type": "Chalet Ground, landscape and pool view",
        "minSqm": 150,
        "maxSqm": 150,
        "minPriceM": 20.5,
        "maxPriceM": 20.5,
        "delivery": "1 Jan 2028",
        "plan": "5% + 5% after 1 month, 7 years",
        "garden": "60"
      }
    ],
    "finishing": "Fully Finished",
    "maintenance": "10%",
    "note": "Cash discount 20%. The delivery date shown is 1 Apr 2026, which has passed; confirm status with sales."
  },
  "la-vista-ras-el-hekma": {
    "slug": "la-vista-ras-el-hekma",
    "rows": [
      {
        "type": "Chalet Ground, sea view",
        "minSqm": 150,
        "maxSqm": 150,
        "minPriceM": 22.8,
        "maxPriceM": 22.8,
        "delivery": "Jan 2026",
        "plan": "20% down payment, 4 years",
        "garden": "50"
      },
      {
        "type": "Chalet First, sea view",
        "minSqm": 150,
        "maxSqm": 150,
        "minPriceM": 18.8,
        "maxPriceM": 20.8,
        "delivery": "Jan 2026",
        "plan": "20% down payment, 4 years"
      },
      {
        "type": "Twin House V, not sea view",
        "minSqm": 140,
        "maxSqm": 140,
        "minPriceM": 24.8,
        "maxPriceM": 24.8,
        "delivery": "Jan 2026",
        "plan": "20% down payment, 4 years",
        "garden": "40"
      },
      {
        "type": "Twin House, sea view",
        "minSqm": 220,
        "maxSqm": 220,
        "minPriceM": 66,
        "maxPriceM": 66,
        "delivery": "Ready to move",
        "plan": "20% down payment, 4 years",
        "garden": "60"
      },
      {
        "type": "Sea Via Ground",
        "minSqm": 160,
        "maxSqm": 160,
        "minPriceM": 24.8,
        "maxPriceM": 25.8,
        "delivery": "1 Jan 2028",
        "plan": "5% down payment, 5% after 1 month, rest over 7 years",
        "garden": "60"
      },
      {
        "type": "Sea Via 1st floor",
        "minSqm": 160,
        "maxSqm": 160,
        "minPriceM": 19.8,
        "maxPriceM": 20.8,
        "delivery": "1 Jan 2028",
        "plan": "5% down payment, 5% after 1 month, rest over 7 years"
      },
      {
        "type": "Sea Via 2nd floor (open roof)",
        "minSqm": 145,
        "maxSqm": 145,
        "minPriceM": 16.8,
        "maxPriceM": 17.8,
        "delivery": "1 Jan 2028",
        "plan": "5% down payment, 5% after 1 month, rest over 7 years",
        "garden": "145 open roof"
      },
      {
        "type": "Lagoona Ground",
        "minSqm": 120,
        "maxSqm": 120,
        "minPriceM": 16.58,
        "maxPriceM": 16.58,
        "delivery": "1 Dec 2029",
        "plan": "5% down payment, 5% after 1 month, rest over 7 years",
        "garden": "40"
      },
      {
        "type": "Lagoona Ground",
        "minSqm": 155,
        "maxSqm": 155,
        "minPriceM": 19.98,
        "maxPriceM": 19.98,
        "delivery": "1 Dec 2029",
        "plan": "5% down payment, 5% after 1 month, rest over 7 years",
        "garden": "40"
      },
      {
        "type": "Lagoona Ground (wide)",
        "minSqm": 165,
        "maxSqm": 165,
        "minPriceM": 21.98,
        "maxPriceM": 21.98,
        "delivery": "1 Dec 2029",
        "plan": "5% down payment, 5% after 1 month, rest over 7 years",
        "garden": "40"
      },
      {
        "type": "Lagoona 1st floor",
        "minSqm": 120,
        "maxSqm": 120,
        "minPriceM": 15.98,
        "maxPriceM": 15.98,
        "delivery": "1 Dec 2029",
        "plan": "5% down payment, 5% after 1 month, rest over 7 years"
      },
      {
        "type": "Lagoona 1st floor",
        "minSqm": 155,
        "maxSqm": 155,
        "minPriceM": 18.88,
        "maxPriceM": 18.88,
        "delivery": "1 Dec 2029",
        "plan": "5% down payment, 5% after 1 month, rest over 7 years"
      },
      {
        "type": "Lagoona 2nd floor",
        "minSqm": 120,
        "maxSqm": 120,
        "minPriceM": 14.98,
        "maxPriceM": 14.98,
        "delivery": "1 Dec 2029",
        "plan": "5% down payment, 5% after 1 month, rest over 7 years"
      },
      {
        "type": "Lagoona 2nd floor",
        "minSqm": 135,
        "maxSqm": 135,
        "minPriceM": 17.58,
        "maxPriceM": 17.58,
        "delivery": "1 Dec 2029",
        "plan": "5% down payment, 5% after 1 month, rest over 7 years"
      },
      {
        "type": "Lagoona 2nd floor",
        "minSqm": 145,
        "maxSqm": 145,
        "minPriceM": 18.68,
        "maxPriceM": 18.68,
        "delivery": "1 Dec 2029",
        "plan": "5% down payment, 5% after 1 month, rest over 7 years"
      },
      {
        "type": "Lagoona 2nd floor",
        "minSqm": 185,
        "maxSqm": 185,
        "minPriceM": 21.98,
        "maxPriceM": 21.98,
        "delivery": "1 Dec 2029",
        "plan": "5% down payment, 5% after 1 month, rest over 7 years"
      },
      {
        "type": "Lagoona Twin House",
        "minSqm": 250,
        "maxSqm": 250,
        "minPriceM": 37.98,
        "maxPriceM": 45.98,
        "delivery": "1 Dec 2029",
        "plan": "5% down payment, 5% after 1 month, rest over 7 years",
        "note": "The 160 m twin house price is not stated",
        "garden": "80"
      }
    ],
    "finishing": "Fully Finished",
    "maintenance": "10%",
    "note": "Cash discount 20% on the 20% down payment plans. Lagoona units are fully finished without ACs and kitchen. The page for Lagoona labels the first row 1/12/2028 in the text and 1/12/2029 in the table; the table date is used."
  },
  "la-vista-6": {
    "slug": "la-vista-6",
    "rows": [
      {
        "type": "Chalet 3 BR, 2nd floor",
        "minSqm": 130,
        "maxSqm": 130,
        "minPriceM": 9.45,
        "maxPriceM": 12.45,
        "delivery": "2.5 years",
        "plan": "5% down payment, 5% over the first 2 instalments, rest over 8 years",
        "note": "New Phase, pool view / sea view"
      },
      {
        "type": "Chalet 3 BR, 1st floor",
        "minSqm": 130,
        "maxSqm": 130,
        "minPriceM": 10.56,
        "maxPriceM": 13.67,
        "delivery": "2.5 years",
        "plan": "5% down payment, 5% over the first 2 instalments, rest over 8 years",
        "note": "New Phase"
      },
      {
        "type": "Chalet 3 BR, ground",
        "minSqm": 130,
        "maxSqm": 130,
        "soldOut": true,
        "note": "New Phase"
      },
      {
        "type": "Twin House, 2nd row",
        "minSqm": 180,
        "maxSqm": 180,
        "minPriceM": 19.14,
        "maxPriceM": 19.14,
        "delivery": "2.5 years",
        "plan": "5% down payment, 5% over the first 2 instalments, rest over 8 years",
        "note": "New Phase, pool view"
      },
      {
        "type": "Chalet 3 BR, 1st floor",
        "minSqm": 140,
        "maxSqm": 140,
        "minPriceM": 9.9,
        "maxPriceM": 11.3,
        "delivery": "Ready to move",
        "plan": "Cash only",
        "note": "Old Phases"
      },
      {
        "type": "Chalet 3 BR, 1st floor",
        "minSqm": 140,
        "maxSqm": 140,
        "minPriceM": 11.2,
        "maxPriceM": 12.6,
        "delivery": "Ready to move",
        "plan": "35% over 3 years",
        "note": "Old Phases"
      },
      {
        "type": "Chalet 3 BR, ground",
        "minSqm": 180,
        "maxSqm": 180,
        "soldOut": true,
        "note": "Old Phases"
      },
      {
        "type": "Twin House, 1st row",
        "minSqm": 400,
        "maxSqm": 400,
        "soldOut": true,
        "note": "Old Phases"
      }
    ],
    "note": "Starting price is 9.4M (New Phase) and 9.90M (Old Phases)."
  },
  "la-vista-7": {
    "slug": "la-vista-7",
    "rows": [
      {
        "type": "Penthouse 2 BR",
        "minSqm": 120,
        "maxSqm": 120,
        "soldOut": true,
        "note": "+ 100 m roof, 2nd floor"
      },
      {
        "type": "Chalet 3 BR, 1st floor",
        "minSqm": 150,
        "maxSqm": 150,
        "minPriceM": 11.25,
        "maxPriceM": 13.5
      },
      {
        "type": "Chalet 3 BR, 1st floor",
        "minSqm": 145,
        "maxSqm": 145,
        "minPriceM": 12.325,
        "maxPriceM": 12.325
      },
      {
        "type": "Twin House, 2nd row",
        "minSqm": 400,
        "maxSqm": 400,
        "minPriceM": 44,
        "maxPriceM": 44
      }
    ],
    "plan": "10% down payment, balance over 5 years",
    "delivery": "Ready to move"
  },
  "la-vista-topaz": {
    "slug": "la-vista-topaz",
    "rows": [
      {
        "type": "Penthouse 3 BR, ready to move",
        "minSqm": 190,
        "maxSqm": 190,
        "soldOut": true
      },
      {
        "type": "Chalet 3 BR, 1st floor, ready to move",
        "minSqm": 150,
        "maxSqm": 150,
        "soldOut": true
      },
      {
        "type": "Chalet 3 BR, ground, ready to move",
        "minSqm": 150,
        "maxSqm": 150,
        "minPriceM": 17.12,
        "maxPriceM": 18.18,
        "delivery": "Ready to move",
        "plan": "10% down payment, rest over 5 years"
      },
      {
        "type": "Chalet 2 BR + roof, 2nd floor, new release",
        "minSqm": 150,
        "maxSqm": 150,
        "minPriceM": 13.64,
        "maxPriceM": 14.25,
        "delivery": "1 Jan 2028",
        "plan": "5% down payment, 5% over the first 2 instalments, rest over 7 years"
      },
      {
        "type": "Chalet 3 BR, 1st floor, new release",
        "minSqm": 150,
        "maxSqm": 150,
        "minPriceM": 14.4,
        "maxPriceM": 15.0,
        "delivery": "1 Jan 2028",
        "plan": "5% down payment, 5% over the first 2 instalments, rest over 7 years"
      },
      {
        "type": "Chalet 3 BR, ground, new release",
        "minSqm": 150,
        "maxSqm": 150,
        "minPriceM": 16.67,
        "maxPriceM": 17.58,
        "delivery": "1 Jan 2028",
        "plan": "5% down payment, 5% over the first 2 instalments, rest over 7 years"
      },
      {
        "type": "Chalet 2 BR + roof, 2nd floor, new phase",
        "minSqm": 150,
        "maxSqm": 150,
        "minPriceM": 13.64,
        "maxPriceM": 14.65,
        "delivery": "1 Jan 2029",
        "plan": "5% down payment, 5% over the first 2 instalments, rest over 8 years"
      },
      {
        "type": "Chalet 3 BR, 1st floor, new phase",
        "minSqm": 150,
        "maxSqm": 150,
        "minPriceM": 14.4,
        "maxPriceM": 15.0,
        "delivery": "1 Jan 2029",
        "plan": "5% down payment, 5% over the first 2 instalments, rest over 8 years"
      },
      {
        "type": "Chalet 3 BR, ground, new phase",
        "minSqm": 150,
        "maxSqm": 150,
        "minPriceM": 16.67,
        "maxPriceM": 17.58,
        "delivery": "1 Jan 2029",
        "plan": "5% down payment, 5% over the first 2 instalments, rest over 8 years"
      }
    ],
    "note": "5th row, pool view. Delivery is 1.5 years; the date 1 Jan 2028 is used."
  },
  "la-vista-gardens": {
    "slug": "la-vista-gardens",
    "rows": [
      {
        "type": "Chalet 3 BR, 1st floor, old phases",
        "minSqm": 150.0,
        "maxSqm": 180.0,
        "minPriceM": 14.4,
        "maxPriceM": 17.68,
        "delivery": "Ready to move",
        "plan": "10% down payment, balance over 5 years"
      },
      {
        "type": "Chalet 3 BR, ground, street view, old phases",
        "minSqm": 150.0,
        "maxSqm": 180.0,
        "minPriceM": 18.44,
        "maxPriceM": 21.09,
        "delivery": "Ready to move",
        "plan": "Cash only"
      },
      {
        "type": "Chalet 3 BR, ground, old phases",
        "minSqm": 140.0,
        "maxSqm": 150.0,
        "minPriceM": 15.66,
        "maxPriceM": 17.12,
        "delivery": "Ready to move",
        "plan": "10% down payment, balance over 5 years"
      },
      {
        "type": "Chalet 2 BR, 1st floor, 2nd row (new release)",
        "minSqm": 115,
        "maxSqm": 115,
        "minPriceM": 11.52,
        "maxPriceM": 11.52,
        "delivery": "1 Jan 2028",
        "plan": "5% down payment, 5% over the first 2 instalments, rest over 7 years"
      },
      {
        "type": "Chalet 2 BR, ground, 2nd row (new release)",
        "minSqm": 115,
        "maxSqm": 115,
        "minPriceM": 13.54,
        "maxPriceM": 13.54,
        "delivery": "1 Jan 2028",
        "plan": "5% down payment, 5% over the first 2 instalments, rest over 7 years"
      },
      {
        "type": "Chalet 3 BR, 2nd floor, 2nd row (new release)",
        "minSqm": 130,
        "maxSqm": 130,
        "minPriceM": 11.82,
        "maxPriceM": 11.82,
        "delivery": "1 Jan 2028",
        "plan": "5% down payment, 5% over the first 2 instalments, rest over 7 years"
      },
      {
        "type": "Chalet 3 BR, 1st floor, 2nd row (new release)",
        "minSqm": 130,
        "maxSqm": 130,
        "minPriceM": 12.48,
        "maxPriceM": 12.48,
        "delivery": "1 Jan 2028",
        "plan": "5% down payment, 5% over the first 2 instalments, rest over 7 years"
      },
      {
        "type": "Chalet 3 BR, ground, 2nd row (new release)",
        "minSqm": 130,
        "maxSqm": 130,
        "minPriceM": 14.45,
        "maxPriceM": 14.45,
        "delivery": "1 Jan 2028",
        "plan": "5% down payment, 5% over the first 2 instalments, rest over 7 years"
      },
      {
        "type": "Chalet 3 BR, 2nd floor, 4th row (new phase)",
        "minSqm": 150,
        "maxSqm": 150,
        "minPriceM": 13.64,
        "maxPriceM": 13.94,
        "delivery": "1 Jan 2029",
        "plan": "5% down payment, 5% over the first 2 instalments, rest over 8 years"
      },
      {
        "type": "Chalet 3 BR, 1st floor, 4th row (new phase)",
        "minSqm": 150,
        "maxSqm": 150,
        "minPriceM": 14.4,
        "maxPriceM": 15.0,
        "delivery": "1 Jan 2029",
        "plan": "5% down payment, 5% over the first 2 instalments, rest over 8 years"
      },
      {
        "type": "Chalet 3 BR, ground, 4th row (new phase)",
        "minSqm": 150.0,
        "maxSqm": 200.0,
        "minPriceM": 17.58,
        "maxPriceM": 23.44,
        "delivery": "1 Jan 2029",
        "plan": "5% down payment, 5% over the first 2 instalments, rest over 8 years"
      }
    ],
    "note": "Starting price is 11.01M (new release)."
  },
  "glen": {
    "slug": "glen",
    "rows": [
      {
        "type": "2 bedroom apartment",
        "minSqm": 90,
        "maxSqm": 90,
        "minPriceM": 5.2,
        "maxPriceM": 5.2,
        "note": "From 90 m, starting price"
      },
      {
        "type": "3 bedroom apartment",
        "minPriceM": 7.8,
        "maxPriceM": 7.8,
        "note": "Starting price, area not stated"
      }
    ],
    "note": "New apartment inventory. Starting prices only."
  },
  "vea-new-cairo": {
    "slug": "vea-new-cairo",
    "rows": [
      {
        "type": "Townhouse",
        "minSqm": 180,
        "maxSqm": 180,
        "minPriceM": 18.228,
        "maxPriceM": 18.228,
        "delivery": "3 years"
      },
      {
        "type": "Standalone C",
        "minSqm": 220,
        "maxSqm": 220,
        "minPriceM": 26.038,
        "maxPriceM": 26.038,
        "delivery": "2 years"
      }
    ],
    "plan": "2.5% x 4 down payment, 10 years",
    "finishing": "Core & Shell",
    "note": "New Cairo, District 6."
  },
  "westdays": {
    "slug": "westdays",
    "rows": [
      {
        "type": "1-bedroom apartment",
        "minSqm": 75,
        "maxSqm": 75,
        "minPriceM": 4.497,
        "maxPriceM": 4.497
      },
      {
        "type": "2-bedroom apartment",
        "minSqm": 100,
        "maxSqm": 100,
        "minPriceM": 5.794,
        "maxPriceM": 5.794
      },
      {
        "type": "3-bedroom apartment",
        "minSqm": 135,
        "maxSqm": 135,
        "minPriceM": 7.611,
        "maxPriceM": 7.611
      }
    ],
    "plan": "2.5% x 4 down payment, 10 years",
    "delivery": "4 years",
    "finishing": "Semi-finished",
    "maintenance": "8%",
    "note": "6th of October."
  },
  "safia": {
    "slug": "safia",
    "rows": [
      {
        "type": "1 bedroom",
        "minSqm": 72,
        "maxSqm": 72,
        "minPriceM": 6.914,
        "maxPriceM": 6.914
      },
      {
        "type": "2 bedrooms",
        "minSqm": 105,
        "maxSqm": 105,
        "minPriceM": 9.968,
        "maxPriceM": 9.968
      },
      {
        "type": "3 bedrooms",
        "minSqm": 138,
        "maxSqm": 138,
        "minPriceM": 11.039,
        "maxPriceM": 11.039
      },
      {
        "type": "Middle townhouse",
        "minSqm": 165,
        "maxSqm": 165,
        "minPriceM": 21.114,
        "maxPriceM": 21.114
      },
      {
        "type": "Corner townhouse",
        "minSqm": 165,
        "maxSqm": 165,
        "minPriceM": 23.279,
        "maxPriceM": 23.279
      },
      {
        "type": "Standalone",
        "minSqm": 185,
        "maxSqm": 185,
        "minPriceM": 28.248,
        "maxPriceM": 28.248
      }
    ],
    "plan": "2.5% x 4 down payment, 10 years",
    "delivery": "4 years",
    "finishing": "Fully finished",
    "maintenance": "10%"
  },
  "creek-town": {
    "slug": "creek-town",
    "rows": [
      {
        "type": "2-bedroom apartment",
        "minSqm": 128,
        "maxSqm": 128,
        "minPriceM": 11.448,
        "maxPriceM": 11.448,
        "plan": "10% DP, 8 years, 10% maintenance"
      },
      {
        "type": "3-bedroom apartment",
        "minSqm": 165,
        "maxSqm": 165,
        "minPriceM": 12.375,
        "maxPriceM": 12.375,
        "plan": "10% DP, 8 years, 10% maintenance"
      },
      {
        "type": "Penthouse",
        "minSqm": 190,
        "maxSqm": 190,
        "minPriceM": 19.094,
        "maxPriceM": 19.094,
        "plan": "10% DP, 8 years, 10% maintenance"
      },
      {
        "type": "Town villa",
        "minSqm": 185,
        "maxSqm": 185,
        "minPriceM": 25.446,
        "maxPriceM": 25.446,
        "plan": "10% DP, 10 years"
      },
      {
        "type": "Town villa",
        "minSqm": 210,
        "maxSqm": 210,
        "minPriceM": 28.713,
        "maxPriceM": 28.713,
        "plan": "10% DP, 10 years"
      },
      {
        "type": "Prime standalone villa",
        "minSqm": 420,
        "maxSqm": 420,
        "minPriceM": 75.0,
        "maxPriceM": 75.0,
        "plan": "15% DP, 5 years"
      }
    ],
    "delivery": "Ready to move",
    "finishing": "Core & Shell",
    "note": "Marked ON HOLD by the developer in this update."
  },
  "mazarine": {
    "slug": "mazarine",
    "rows": [
      {
        "type": "Chalet, 3 BR",
        "minPriceM": 11.83,
        "maxPriceM": 11.83,
        "note": "Unit MZTZ4C1F, 1st floor. Price by plan: 3 years 11,830,000; 7 years 14,488,000; 12 years 16,707,000"
      },
      {
        "type": "Chalet, 3 BR",
        "minPriceM": 12.185,
        "maxPriceM": 12.185,
        "note": "Unit MZ73C1F, 1st floor. Price by plan: 3 years 12,185,000; 7 years 14,923,000; 12 years 17,208,000"
      },
      {
        "type": "Chalet, 1 BR",
        "minPriceM": 8.9,
        "maxPriceM": 8.9,
        "note": "Unit MZ73C1P, 2nd floor. Price by plan: 3 years 8,900,000; 7 years 10,900,000; 12 years 12,569,000"
      }
    ],
    "note": "3 units under Mazarine. 4 more units under Mazarine The Chalets (apartments from 7.747M) are not stored because it is unclear which site project they belong to."
  },
  "mazarine-apartments-new-alamein": {
    "slug": "mazarine-apartments-new-alamein",
    "rows": [
      {
        "type": "Apartment, 3 BR",
        "minPriceM": 22.977,
        "maxPriceM": 22.977,
        "note": "Unit B52RA52, 5th floor. Price by plan: 3 years 22,977,000; 7 years 28,140,000; 12 years 31,778,000"
      },
      {
        "type": "Apartment, 3 BR",
        "minPriceM": 11.25,
        "maxPriceM": 11.25,
        "note": "Unit MZC5I242, 1st floor. Price by plan: 3 years 11,250,000; 7 years 13,777,280; 12 years 15,559,000"
      },
      {
        "type": "Apartment, 3 BR",
        "minPriceM": 23.908,
        "maxPriceM": 23.908,
        "note": "Unit B62RA86, 6th floor. Price by plan: 3 years 23,908,000; 7 years 29,281,000; 12 years 33,067,000"
      }
    ]
  },
  "ivoire-west": {
    "slug": "ivoire-west",
    "rows": [
      {
        "type": "Apartment, 2 bed",
        "minSqm": 109.0,
        "maxSqm": 147.0,
        "minPriceM": 10.269,
        "maxPriceM": 13.714,
        "delivery": "2 & 3 years"
      },
      {
        "type": "Garden Duplex, 3 bed",
        "minSqm": 240.0,
        "maxSqm": 270.0,
        "minPriceM": 20.851,
        "maxPriceM": 26.269,
        "delivery": "2 & 3 years"
      },
      {
        "type": "Loft Duplex, 3 bed",
        "minSqm": 232.0,
        "maxSqm": 233.0,
        "minPriceM": 18.182,
        "maxPriceM": 18.259,
        "delivery": "2 & 3 years"
      },
      {
        "type": "Penthouse Duplex, 3 bed",
        "minSqm": 225,
        "maxSqm": 225,
        "minPriceM": 19.677,
        "maxPriceM": 19.99,
        "delivery": "2 & 3 years"
      },
      {
        "type": "Penthouse Duplex, 4 bed",
        "minSqm": 275.0,
        "maxSqm": 318.0,
        "minPriceM": 24.306,
        "maxPriceM": 27.232,
        "delivery": "2 & 3 years"
      },
      {
        "type": "OS Villa",
        "minSqm": 312,
        "maxSqm": 312,
        "minPriceM": 40.4,
        "maxPriceM": 42.515,
        "delivery": "2 years"
      },
      {
        "type": "Executive Villa",
        "minSqm": 382,
        "maxSqm": 382,
        "minPriceM": 57.275,
        "maxPriceM": 57.275,
        "delivery": "2 years"
      }
    ],
    "plan": "5% down payment over 10 years",
    "finishing": "Core & Shell",
    "maintenance": "8%",
    "note": "Sheikh Zayed."
  },
  "hadaba": {
    "slug": "hadaba",
    "rows": [
      {
        "type": "Town house",
        "minSqm": 304,
        "maxSqm": 304,
        "minPriceM": 26.929,
        "maxPriceM": 26.938
      },
      {
        "type": "Twin House",
        "minSqm": 300,
        "maxSqm": 300,
        "minPriceM": 29.925,
        "maxPriceM": 29.925
      },
      {
        "type": "Twin House",
        "minSqm": 362,
        "maxSqm": 362,
        "minPriceM": 35.993,
        "maxPriceM": 35.993
      }
    ],
    "plan": "15% down payment + 10% on delivery, over 5 years",
    "delivery": "6 months",
    "finishing": "Semi finished",
    "maintenance": "8%",
    "note": "Hadaba, October."
  },
  "the-brooks": {
    "slug": "the-brooks",
    "rows": [
      {
        "type": "Apartment, 1 bed",
        "minSqm": 80.0,
        "maxSqm": 105.0,
        "minPriceM": 6.175,
        "maxPriceM": 8.556,
        "delivery": "4 years"
      },
      {
        "type": "Apartment, 2 bed",
        "minSqm": 124.0,
        "maxSqm": 126.0,
        "minPriceM": 7.244,
        "maxPriceM": 7.981,
        "delivery": "4 years"
      },
      {
        "type": "Apartment, 3 bed",
        "minSqm": 145.0,
        "maxSqm": 194.0,
        "minPriceM": 8.937,
        "maxPriceM": 14.611,
        "delivery": "2 & 4 years"
      },
      {
        "type": "Garden Duplex",
        "minSqm": 244.0,
        "maxSqm": 249.0,
        "minPriceM": 18.088,
        "maxPriceM": 19.508,
        "delivery": "4 years"
      },
      {
        "type": "Loft Duplex",
        "minSqm": 251,
        "maxSqm": 251,
        "minPriceM": 16.999,
        "maxPriceM": 17.837,
        "delivery": "4 years"
      },
      {
        "type": "Penthouse Duplex",
        "minSqm": 211.0,
        "maxSqm": 257.0,
        "minPriceM": 13.52,
        "maxPriceM": 17.316,
        "delivery": "4 years"
      },
      {
        "type": "Town House, Corner",
        "minSqm": 266,
        "maxSqm": 266,
        "minPriceM": 27.089,
        "maxPriceM": 27.459,
        "delivery": "4 years"
      },
      {
        "type": "Senior Villa",
        "minSqm": 304,
        "maxSqm": 304,
        "minPriceM": 34.023,
        "maxPriceM": 36.592,
        "delivery": "4 years"
      }
    ],
    "plan": "5% down payment over 10 years",
    "finishing": "Core & Shell",
    "maintenance": "8%",
    "note": "New Cairo."
  },
  "ivoire-east": {
    "slug": "ivoire-east",
    "rows": [
      {
        "type": "Garden Duplex, 3 bed",
        "minSqm": 235.0,
        "maxSqm": 240.0,
        "minPriceM": 24.567,
        "maxPriceM": 25.736
      },
      {
        "type": "Loft Duplex, 3 bed",
        "minSqm": 232.0,
        "maxSqm": 233.0,
        "minPriceM": 21.714,
        "maxPriceM": 22.048
      },
      {
        "type": "Penthouse Duplex, 3 bed",
        "minSqm": 225,
        "maxSqm": 225,
        "minPriceM": 22.843,
        "maxPriceM": 23.255
      },
      {
        "type": "Townhouse, Middle",
        "minSqm": 266,
        "maxSqm": 266,
        "minPriceM": 29.63,
        "maxPriceM": 29.848
      },
      {
        "type": "Townhouse, Corner",
        "minSqm": 266,
        "maxSqm": 266,
        "minPriceM": 33.689,
        "maxPriceM": 36.477
      },
      {
        "type": "OS Villa",
        "minSqm": 312,
        "maxSqm": 312,
        "minPriceM": 41.78,
        "maxPriceM": 45.329
      },
      {
        "type": "Executive Villa",
        "minSqm": 382,
        "maxSqm": 382,
        "minPriceM": 58.931,
        "maxPriceM": 58.931
      }
    ],
    "plan": "5% down payment over 10 years",
    "delivery": "2 years",
    "finishing": "Core & Shell",
    "maintenance": "8%",
    "note": "New Cairo."
  },
  "sealine-seashore": {
    "slug": "sealine-seashore",
    "rows": [
      {
        "type": "Townhouse",
        "minSqm": 182.0,
        "maxSqm": 195.0,
        "minPriceM": 44.43,
        "maxPriceM": 44.43
      },
      {
        "type": "Twin House",
        "minSqm": 193.0,
        "maxSqm": 195.0,
        "minPriceM": 55.9,
        "maxPriceM": 55.9
      },
      {
        "type": "Twin House with Roof",
        "minSqm": 218,
        "maxSqm": 218,
        "minPriceM": 75.81,
        "maxPriceM": 75.81
      },
      {
        "type": "Small Villa",
        "minSqm": 245,
        "maxSqm": 245,
        "minPriceM": 103.65,
        "maxPriceM": 103.65
      },
      {
        "type": "Beach Medium Villa",
        "minSqm": 385,
        "maxSqm": 385,
        "minPriceM": 138.75,
        "maxPriceM": 138.75
      }
    ],
    "plan": "5% down payment, 5% after 3 months, 8 years equal instalments",
    "delivery": "Finished",
    "finishing": "Finished",
    "note": "Marketed as Sea Line Villas under Hyde Park North. Delivery is Finished."
  },
  "central-water-residences": {
    "slug": "central-water-residences",
    "rows": [
      {
        "type": "1 Bedroom",
        "minSqm": 63.0,
        "maxSqm": 71.0,
        "minPriceM": 6.41,
        "maxPriceM": 6.41
      },
      {
        "type": "2 Bedrooms",
        "minSqm": 102.0,
        "maxSqm": 117.0,
        "minPriceM": 9.11,
        "maxPriceM": 9.11
      },
      {
        "type": "3 Bedrooms",
        "minSqm": 133.0,
        "maxSqm": 156.0,
        "minPriceM": 11.23,
        "maxPriceM": 11.23
      },
      {
        "type": "4 Bedrooms",
        "minSqm": 155,
        "maxSqm": 155,
        "minPriceM": 15.68,
        "maxPriceM": 15.68
      },
      {
        "type": "5 Bedrooms",
        "minSqm": 178,
        "maxSqm": 178,
        "minPriceM": 16.24,
        "maxPriceM": 16.24
      },
      {
        "type": "Duplex 3 BR",
        "minSqm": 185.0,
        "maxSqm": 196.0,
        "minPriceM": 16.48,
        "maxPriceM": 16.48
      },
      {
        "type": "Duplex 4 BR",
        "minSqm": 185.0,
        "maxSqm": 211.0,
        "minPriceM": 16.86,
        "maxPriceM": 16.86
      }
    ],
    "plan": "5% down payment, 5% after 3 months, 10 years equal instalments",
    "delivery": "Jun 2030",
    "finishing": "Core & Shell",
    "note": "Marketed as Water Residence under Hyde Park Central. Prices are starting prices per unit type."
  },
  "park-central-mostakbal-city": {
    "slug": "park-central-mostakbal-city",
    "rows": [
      {
        "type": "Apartment, 1 BR",
        "minSqm": 81,
        "maxSqm": 81,
        "minPriceM": 9.0,
        "maxPriceM": 9.0
      },
      {
        "type": "Apartment, 2 BR",
        "minSqm": 110,
        "maxSqm": 110,
        "minPriceM": 13.1,
        "maxPriceM": 13.1
      },
      {
        "type": "Apartment, 3 BR",
        "minSqm": 150,
        "maxSqm": 150,
        "minPriceM": 16.0,
        "maxPriceM": 16.0
      },
      {
        "type": "Duplex",
        "minSqm": 253,
        "maxSqm": 253,
        "minPriceM": 29.3,
        "maxPriceM": 29.3
      },
      {
        "type": "Townhouse Middle",
        "minSqm": 195,
        "maxSqm": 195,
        "minPriceM": 28.3,
        "maxPriceM": 28.3
      },
      {
        "type": "Townhouse Corner",
        "minSqm": 195,
        "maxSqm": 195,
        "minPriceM": 29.5,
        "maxPriceM": 29.5
      },
      {
        "type": "Twin House",
        "minSqm": 200,
        "maxSqm": 200,
        "minPriceM": 31.5,
        "maxPriceM": 31.5
      },
      {
        "type": "One Story Villa",
        "minSqm": 210.0,
        "maxSqm": 275.0,
        "minPriceM": 50.0,
        "maxPriceM": 50.0
      }
    ],
    "plan": "5% down payment, up to 10 years",
    "delivery": "4 years",
    "finishing": "Fully Finished",
    "note": "Starting prices by unit type (The Signatures at Park Central)."
  },
  "the-valleys-mostakbal-city": {
    "slug": "the-valleys-mostakbal-city",
    "rows": [
      {
        "type": "Townhouse Middle",
        "minSqm": 190,
        "maxSqm": 190,
        "minPriceM": 29.9,
        "maxPriceM": 29.9
      },
      {
        "type": "Townhouse Corner",
        "minSqm": 200,
        "maxSqm": 200,
        "minPriceM": 30.8,
        "maxPriceM": 30.8
      },
      {
        "type": "Twin House",
        "minSqm": 218,
        "maxSqm": 218,
        "minPriceM": 39.5,
        "maxPriceM": 39.5,
        "note": "Starts at 218 m"
      },
      {
        "type": "Standalone Type 1",
        "minSqm": 240,
        "maxSqm": 240,
        "minPriceM": 47.7,
        "maxPriceM": 47.7
      },
      {
        "type": "Standalone Type 2",
        "minSqm": 300,
        "maxSqm": 300,
        "minPriceM": 55.6,
        "maxPriceM": 55.6
      }
    ],
    "plan": "5% down payment, up to 9 years",
    "delivery": "2.5 years",
    "finishing": "Fully Finished",
    "note": "Starting prices by unit type."
  },
  "swanlake-residences-new-cairo": {
    "slug": "swanlake-residences-new-cairo",
    "rows": [
      {
        "type": "Apartment, 1 BR + Study",
        "minSqm": 93,
        "maxSqm": 93,
        "minPriceM": 17.3,
        "maxPriceM": 17.3
      },
      {
        "type": "Apartment, 2 BR",
        "minSqm": 130,
        "maxSqm": 130,
        "minPriceM": 21.8,
        "maxPriceM": 21.8
      },
      {
        "type": "Apartment, 3 BR",
        "minSqm": 155,
        "maxSqm": 155,
        "minPriceM": 27.4,
        "maxPriceM": 27.4
      },
      {
        "type": "Twin House",
        "minSqm": 311,
        "maxSqm": 311,
        "minPriceM": 105.0,
        "maxPriceM": 105.0,
        "delivery": "3 years",
        "plan": "5% down payment, up to 7 years"
      },
      {
        "type": "Standalone",
        "minSqm": 793,
        "maxSqm": 793,
        "minPriceM": 228.0,
        "maxPriceM": 228.0,
        "delivery": "3 years",
        "plan": "5% down payment, up to 7 years"
      }
    ],
    "plan": "Apartments: 5% down payment, up to 10 years",
    "delivery": "Apartments: 2 years",
    "finishing": "Fully Finished (apartments)",
    "note": "Starting prices by unit type."
  },
  "swanlake-west": {
    "slug": "swanlake-west",
    "rows": [
      {
        "type": "Apartment, 2 BR",
        "minSqm": 151,
        "maxSqm": 151,
        "minPriceM": 24.2,
        "maxPriceM": 24.2
      },
      {
        "type": "Apartment, 3 BR",
        "minSqm": 190,
        "maxSqm": 190,
        "minPriceM": 30.0,
        "maxPriceM": 30.0
      },
      {
        "type": "Apartment, 4 BR",
        "minSqm": 265,
        "maxSqm": 265,
        "minPriceM": 49.5,
        "maxPriceM": 49.5
      },
      {
        "type": "Twin Villa",
        "minSqm": 254,
        "maxSqm": 254,
        "minPriceM": 51.0,
        "maxPriceM": 51.0
      },
      {
        "type": "One Story Twin House",
        "minSqm": 200,
        "maxSqm": 200,
        "minPriceM": 47.0,
        "maxPriceM": 47.0
      },
      {
        "type": "Type D",
        "minSqm": 525,
        "maxSqm": 525,
        "minPriceM": 120.0,
        "maxPriceM": 120.0
      },
      {
        "type": "Type E",
        "minSqm": 565,
        "maxSqm": 565,
        "minPriceM": 120.0,
        "maxPriceM": 120.0
      },
      {
        "type": "Type F",
        "minSqm": 606,
        "maxSqm": 606,
        "minPriceM": 122.0,
        "maxPriceM": 122.0
      },
      {
        "type": "Early delivery Twin House",
        "minSqm": 237,
        "maxSqm": 237,
        "minPriceM": 50.0,
        "maxPriceM": 50.0,
        "delivery": "Early delivery",
        "plan": "10% down payment, 7 years"
      },
      {
        "type": "Early delivery Standalone (RTM)",
        "minSqm": 377,
        "maxSqm": 377,
        "minPriceM": 71.0,
        "maxPriceM": 71.0,
        "delivery": "Ready to move",
        "plan": "10% down payment, 7 years"
      }
    ],
    "plan": "5% down payment, up to 10 years",
    "delivery": "4 years",
    "finishing": "Apartments fully finished",
    "note": "The One Story Villa line (300 m, from EGP 20M) is not stored: the figure is out of line with the other villas and the image is low quality."
  },
  "haptown": {
    "slug": "haptown",
    "rows": [
      {
        "type": "Commercial (admin office)",
        "minSqm": 39,
        "maxSqm": 39,
        "minPriceM": 4.7,
        "maxPriceM": 4.7
      },
      {
        "type": "Commercial (admin office)",
        "minSqm": 51,
        "maxSqm": 51,
        "minPriceM": 6.8,
        "maxPriceM": 6.8
      },
      {
        "type": "Commercial (admin office)",
        "minSqm": 88,
        "maxSqm": 88,
        "minPriceM": 10.7,
        "maxPriceM": 10.7
      },
      {
        "type": "Commercial (admin office)",
        "minSqm": 97,
        "maxSqm": 97,
        "minPriceM": 12.0,
        "maxPriceM": 12.0
      },
      {
        "type": "Commercial (admin office)",
        "minSqm": 117,
        "maxSqm": 117,
        "minPriceM": 14.6,
        "maxPriceM": 14.6
      },
      {
        "type": "Commercial (admin office)",
        "minSqm": 156,
        "maxSqm": 156,
        "minPriceM": 20.7,
        "maxPriceM": 20.7
      }
    ],
    "plan": "5% down payment over 9 years",
    "delivery": "4 years",
    "note": "HapTown Commercial, XChange Admin Offices. Prices in EGP million as shown by area."
  },
  "grova-east-hills": {
    "slug": "grova-east-hills",
    "rows": [
      {
        "type": "Town House Middle",
        "minSqm": 263,
        "maxSqm": 263,
        "minPriceM": 35.8,
        "maxPriceM": 41.6,
        "land": "297-311"
      },
      {
        "type": "Town House Corner",
        "minSqm": 263,
        "maxSqm": 263,
        "minPriceM": 38.5,
        "maxPriceM": 46.4,
        "land": "386-396"
      },
      {
        "type": "Twin House B",
        "minSqm": 287,
        "maxSqm": 287,
        "minPriceM": 43.6,
        "maxPriceM": 49.3,
        "land": "335-489"
      },
      {
        "type": "Twin House A",
        "minSqm": 276,
        "maxSqm": 276,
        "minPriceM": 49.1,
        "maxPriceM": 50.1,
        "land": "332-380"
      },
      {
        "type": "Villa V1",
        "minSqm": 332,
        "maxSqm": 332,
        "minPriceM": 49.8,
        "maxPriceM": 64.9,
        "land": "440-567"
      },
      {
        "type": "Villa V2B",
        "minSqm": 397,
        "maxSqm": 397,
        "minPriceM": 71.1,
        "maxPriceM": 77.9,
        "land": "641-765"
      }
    ],
    "plan": "5% down payment, 5% after 3 months, 8 years equal instalments",
    "delivery": "3 years",
    "finishing": "Fully Finished",
    "maintenance": "7%",
    "note": "Cash discount 25%. 300 feddan, villas only."
  },
  "seazen": {
    "slug": "seazen",
    "rows": [
      {
        "type": "Studio",
        "minSqm": 54,
        "maxSqm": 54,
        "minPriceM": 5.8,
        "maxPriceM": 6.4,
        "note": "8-year plan: 6.3 to 6.9M; 12-year plan: 7.5 to 8.3M; minimum monthly instalment 26,358"
      },
      {
        "type": "1 Bedroom Chalet",
        "minSqm": 63.0,
        "maxSqm": 72.0,
        "minPriceM": 7.2,
        "maxPriceM": 9.1,
        "note": "8-year plan: 7.8 to 9.9M; 12-year plan: 9.3 to 11.8M; minimum monthly instalment 32,650"
      },
      {
        "type": "2 Bedroom Chalet",
        "minSqm": 86,
        "maxSqm": 86,
        "minPriceM": 8.7,
        "maxPriceM": 11.0,
        "note": "8-year plan: 9.4 to 11.9M; 12-year plan: 11.3 to 14.3M; minimum monthly instalment 39,525"
      },
      {
        "type": "2 Bedroom Chalet Ground",
        "minSqm": 86,
        "maxSqm": 86,
        "minPriceM": 9.1,
        "maxPriceM": 11.5,
        "note": "8-year plan: 9.9 to 12.5M; 12-year plan: 11.9 to 15M; minimum monthly instalment 41,592; garden 24-38 m"
      },
      {
        "type": "2 Bedroom Chalet",
        "minSqm": 90.0,
        "maxSqm": 95.0,
        "minPriceM": 9.6,
        "maxPriceM": 11.0,
        "note": "8-year plan: 10.4 to 12M; 12-year plan: 12.5 to 14.4M; minimum monthly instalment 43,588"
      },
      {
        "type": "3 Bedroom Chalet",
        "minSqm": 110.0,
        "maxSqm": 140.0,
        "minPriceM": 12.0,
        "maxPriceM": 15.2,
        "note": "8-year plan: 13.1 to 16.5M; 12-year plan: 15.7 to 19.8M; minimum monthly instalment 54,671"
      },
      {
        "type": "3 Bedroom Chalet Ground",
        "minSqm": 110.0,
        "maxSqm": 125.0,
        "minPriceM": 15.7,
        "maxPriceM": 17.2,
        "note": "8-year plan: 17.1 to 18.7M; 12-year plan: 20.5 to 22.4M; minimum monthly instalment 71,275; garden 81-199 m"
      },
      {
        "type": "Senior Chalet Ground",
        "minSqm": 135,
        "maxSqm": 135,
        "minPriceM": 19.2,
        "maxPriceM": 26.5,
        "note": "8-year plan: 20.8 to 28.8M; 12-year plan: 25 to 34.5M; minimum monthly instalment 86,979; garden 238-65 m as printed"
      },
      {
        "type": "Town House",
        "minSqm": 170.0,
        "maxSqm": 175.0,
        "minPriceM": 27.0,
        "maxPriceM": 29.0,
        "note": "8-year plan: 29.3 to 31.4M; 12-year plan: 35.1 to 37.7M; minimum monthly instalment 122,200; garden 102-245 m"
      },
      {
        "type": "Twin House",
        "minSqm": 205,
        "maxSqm": 205,
        "minPriceM": 31.7,
        "maxPriceM": 31.7,
        "note": "8-year plan: 34.4M; 12-year plan: 41.2M; minimum monthly instalment 143,442; garden 205 m"
      },
      {
        "type": "Stand alone",
        "minSqm": 235.0,
        "maxSqm": 255.0,
        "minPriceM": 41.9,
        "maxPriceM": 52.2,
        "note": "8-year plan: 45.5 to 56.7M; 12-year plan: 54.5 to 67.9M; minimum monthly instalment 189,729; garden 224-359 m"
      }
    ],
    "finishing": "Serviced",
    "note": "Delivery and down payment are not stated. The garden size for Senior Chalet is 238-65 sqm, as given."
  },
  "cityzen": {
    "slug": "cityzen",
    "rows": [
      {
        "type": "2 Bedrooms Apartment",
        "minSqm": 125.0,
        "maxSqm": 135.0,
        "minPriceM": 6.1,
        "maxPriceM": 7.7,
        "note": "8-year plan: 7 to 8.9M; 12-year plan: 8.4 to 10.6M; minimum monthly instalment 29,217"
      },
      {
        "type": "Loft (2 BRs)",
        "minSqm": 135,
        "maxSqm": 135,
        "minPriceM": 6.4,
        "maxPriceM": 7.5,
        "note": "8-year plan: 7.1 to 8.7M; 12-year plan: 8.5 to 10.4M; minimum monthly instalment 29,692"
      },
      {
        "type": "Penthouse (2 BRs)",
        "minSqm": 130,
        "maxSqm": 130,
        "minPriceM": 9.9,
        "maxPriceM": 9.9,
        "note": "8-year plan: 11.5M; 12-year plan: 13.75M; minimum monthly instalment 47,608; terraces 52-58 m"
      },
      {
        "type": "3 Bedrooms Apartment",
        "minSqm": 145.0,
        "maxSqm": 170.0,
        "minPriceM": 6.8,
        "maxPriceM": 9.1,
        "note": "8-year plan: 7.6 to 10.5M; 12-year plan: 9.1 to 12.6M; minimum monthly instalment 31,850"
      },
      {
        "type": "3 Bedrooms Apartment",
        "minSqm": 190.0,
        "maxSqm": 200.0,
        "minPriceM": 9.0,
        "maxPriceM": 12.4,
        "note": "8-year plan: 9.9 to 14.3M; 12-year plan: 11.9 to 17.1M; minimum monthly instalment 41,517"
      },
      {
        "type": "3 Bedrooms Apartment (Ground)",
        "minSqm": 145.0,
        "maxSqm": 160.0,
        "minPriceM": 8.6,
        "maxPriceM": 8.7,
        "note": "8-year plan: 9.6 to 9.9M; 12-year plan: 11.5 to 11.9M; minimum monthly instalment 40,271; garden 56-93 m"
      },
      {
        "type": "3+ Bedrooms Apartment",
        "minSqm": 190,
        "maxSqm": 190,
        "minPriceM": 8.7,
        "maxPriceM": 11.6,
        "note": "8-year plan: 9.6 to 13.4M; 12-year plan: 11.5 to 16M; minimum monthly instalment 40,163"
      },
      {
        "type": "3+ Bedrooms Apartment (Ground)",
        "minSqm": 190,
        "maxSqm": 190,
        "minPriceM": 9.7,
        "maxPriceM": 12.7,
        "note": "8-year plan: 10.7 to 14.6M; 12-year plan: 12.9 to 17.6M; minimum monthly instalment 44,871; garden 55-67 m"
      },
      {
        "type": "Townhouses (3+ BRs)",
        "minSqm": 180.0,
        "maxSqm": 190.0,
        "minPriceM": 14.3,
        "maxPriceM": 16.8,
        "note": "8-year plan: 15.6 to 18.4M; 12-year plan: 18.8 to 22.1M; minimum monthly instalment 65,275"
      },
      {
        "type": "Townhouses (4 BRs)",
        "minSqm": 220.0,
        "maxSqm": 240.0,
        "minPriceM": 19.4,
        "maxPriceM": 20.4,
        "note": "8-year plan: 19.6 to 22.7M; 12-year plan: 23.5 to 27.3M; minimum monthly instalment 81,775"
      },
      {
        "type": "Standalone Villa (6 BRs)",
        "minSqm": 275,
        "maxSqm": 275,
        "minPriceM": 30.8,
        "maxPriceM": 30.8,
        "note": "8-year plan: 33.6M; 12-year plan: 40.4M; minimum monthly instalment 140,204"
      }
    ],
    "delivery": "2029",
    "note": "Delivery year 2029, confirmed by the project owner. Down payment is not stated."
  },
  "beta-greens": {
    "slug": "beta-greens",
    "rows": [
      {
        "type": "1 bed, fully finished (+43 m garden)",
        "minSqm": 79,
        "maxSqm": 79,
        "minPriceM": 7.85,
        "maxPriceM": 7.85
      },
      {
        "type": "2 bed, semi finished (+44 m garden)",
        "minSqm": 100,
        "maxSqm": 100,
        "minPriceM": 9.86,
        "maxPriceM": 9.86
      },
      {
        "type": "2 bed, fully finished",
        "minSqm": 127,
        "maxSqm": 127,
        "minPriceM": 10.155,
        "maxPriceM": 11.72
      },
      {
        "type": "3 bed, fully finished",
        "minSqm": 133,
        "maxSqm": 133,
        "minPriceM": 11.11,
        "maxPriceM": 12.62
      },
      {
        "type": "3 bed, semi finished",
        "minSqm": 151,
        "maxSqm": 151,
        "minPriceM": 9.56,
        "maxPriceM": 13.43
      },
      {
        "type": "3 bed, semi finished",
        "minSqm": 163,
        "maxSqm": 163,
        "minPriceM": 10.6,
        "maxPriceM": 14.05
      },
      {
        "type": "3 bed, semi finished",
        "minSqm": 180,
        "maxSqm": 180,
        "minPriceM": 11.56,
        "maxPriceM": 15.85
      },
      {
        "type": "3 bed ground, semi finished",
        "minSqm": 139.0,
        "maxSqm": 172.0,
        "minPriceM": 10.5,
        "maxPriceM": 16.63
      }
    ],
    "plan": "10% down payment + 10% after 1 year, over 6 years (limited units 7 years)",
    "delivery": "Ready to move",
    "maintenance": "8%",
    "note": "Clubhouse free. Each price is given as two figures in the source; the lower and upper are stored as the range."
  },
  "fifth-square": {
    "slug": "fifth-square",
    "rows": [
      {
        "type": "1 Bed (Garden)",
        "minSqm": 115,
        "maxSqm": 115,
        "minPriceM": 15.718,
        "maxPriceM": 15.718,
        "delivery": "Ready to move",
        "garden": "57"
      },
      {
        "type": "3 Beds (Garden)",
        "minSqm": 160,
        "maxSqm": 160,
        "minPriceM": 24.065,
        "maxPriceM": 24.065,
        "delivery": "Ready to move",
        "garden": "66"
      },
      {
        "type": "3 Beds (Penthouse)",
        "minSqm": 170,
        "maxSqm": 170,
        "minPriceM": 25.084,
        "maxPriceM": 25.084,
        "delivery": "Ready to move",
        "note": "115 m roof"
      },
      {
        "type": "3 Beds (Garden)",
        "minSqm": 195,
        "maxSqm": 195,
        "minPriceM": 33.224,
        "maxPriceM": 33.224,
        "delivery": "Ready to move",
        "garden": "112"
      },
      {
        "type": "3 Beds (Penthouse)",
        "minSqm": 187,
        "maxSqm": 187,
        "minPriceM": 27.331,
        "maxPriceM": 27.331,
        "delivery": "Ready to move",
        "note": "120 m roof"
      },
      {
        "type": "2 Beds (Penthouse)",
        "minSqm": 158,
        "maxSqm": 158,
        "minPriceM": 23.76,
        "maxPriceM": 23.76,
        "delivery": "1 year",
        "note": "6 m roof"
      },
      {
        "type": "2 Beds (Penthouse)",
        "minSqm": 158,
        "maxSqm": 158,
        "minPriceM": 26.483,
        "maxPriceM": 26.483,
        "delivery": "1 year",
        "note": "61 m roof"
      },
      {
        "type": "2 Beds (Penthouse)",
        "minSqm": 134,
        "maxSqm": 134,
        "minPriceM": 21.9,
        "maxPriceM": 21.9,
        "delivery": "1 year",
        "note": "48 m roof"
      }
    ],
    "plan": "Ready to move: 25% down payment, up to 6 years. 1 year delivery: 5% down payment, 5% on delivery, up to 8 years",
    "finishing": "Fully Finished",
    "maintenance": "6%",
    "note": "Cash discount 30% (ready to move) and 39.6% over 18 months (1 year delivery). The 1 Bed (95 m, garden) 1-year unit is not stored: the figures conflict (14.435M with 46 m garden vs 16.3M with 58 m garden)."
  },
  "marville": {
    "slug": "marville",
    "rows": [
      {
        "type": "1 Bed (Garden)",
        "minSqm": 95,
        "maxSqm": 95,
        "minPriceM": 9.851,
        "maxPriceM": 9.851,
        "garden": "51"
      },
      {
        "type": "2 Beds (Typical)",
        "minSqm": 136,
        "maxSqm": 136,
        "minPriceM": 12.106,
        "maxPriceM": 12.106
      },
      {
        "type": "2 Beds (Garden)",
        "minSqm": 136,
        "maxSqm": 136,
        "minPriceM": 14.641,
        "maxPriceM": 14.641,
        "garden": "77"
      },
      {
        "type": "3 Beds (Typical)",
        "minSqm": 180,
        "maxSqm": 180,
        "minPriceM": 16.581,
        "maxPriceM": 16.581
      },
      {
        "type": "3 Beds (Typical)",
        "minSqm": 187,
        "maxSqm": 187,
        "minPriceM": 17.225,
        "maxPriceM": 17.225
      },
      {
        "type": "3 Beds (Garden)",
        "minSqm": 187,
        "maxSqm": 187,
        "minPriceM": 20.149,
        "maxPriceM": 20.149,
        "garden": "73"
      },
      {
        "type": "3 Beds (Typical)",
        "minSqm": 222,
        "maxSqm": 222,
        "minPriceM": 22.549,
        "maxPriceM": 22.549
      },
      {
        "type": "3 Beds (Garden)",
        "minSqm": 222,
        "maxSqm": 222,
        "minPriceM": 25.765,
        "maxPriceM": 25.765,
        "garden": "95"
      },
      {
        "type": "4 Beds (Typical)",
        "minSqm": 240,
        "maxSqm": 240,
        "minPriceM": 24.377,
        "maxPriceM": 24.377
      },
      {
        "type": "4 Beds (Typical)",
        "minSqm": 258,
        "maxSqm": 258,
        "minPriceM": 24.368,
        "maxPriceM": 24.368
      },
      {
        "type": "4 Beds (Typical)",
        "minSqm": 272,
        "maxSqm": 272,
        "minPriceM": 26.99,
        "maxPriceM": 26.99
      },
      {
        "type": "4 Beds (Garden)",
        "minSqm": 272,
        "maxSqm": 272,
        "minPriceM": 30.319,
        "maxPriceM": 30.319,
        "garden": "138"
      }
    ],
    "plan": "5% down payment, 5% after 3 months, 10 years (underground parking 300k)",
    "delivery": "24 to 36 months",
    "finishing": "Fully Finished",
    "maintenance": "7%"
  },
  "marresidence": {
    "slug": "marresidence",
    "rows": [
      {
        "type": "Studio",
        "minSqm": 53.0,
        "maxSqm": 62.0,
        "minPriceM": 8.82,
        "maxPriceM": 12.18
      },
      {
        "type": "1 Bed",
        "minSqm": 72.0,
        "maxSqm": 82.0,
        "minPriceM": 11.34,
        "maxPriceM": 16.627
      },
      {
        "type": "2 Bed",
        "minSqm": 108.0,
        "maxSqm": 117.0,
        "minPriceM": 19.732,
        "maxPriceM": 21.377
      }
    ],
    "plan": "8% down payment + 8% on delivery over 8 years; 7%+7% over 7 years; 6%+6% over 6 years; 5%+5% over 5 years; custom plan over 4 years",
    "delivery": "3.5 years",
    "finishing": "Fully Finished, Fully Furnished, appliances included",
    "note": "Starting prices of 8.9M, 11.5M and 20.2M were also quoted; the ranges above are used."
  },
  "marbay-ras-el-hekma": {
    "slug": "marbay-ras-el-hekma",
    "rows": [
      {
        "type": "2 beds Chalet ground",
        "minSqm": 98.0,
        "maxSqm": 118.0,
        "minPriceM": 15.806,
        "maxPriceM": 15.806
      },
      {
        "type": "2 beds Chalet typical",
        "minSqm": 110.0,
        "maxSqm": 128.0,
        "minPriceM": 12.403,
        "maxPriceM": 12.403
      },
      {
        "type": "3 beds Chalet ground",
        "minSqm": 127.0,
        "maxSqm": 141.0,
        "minPriceM": 18.108,
        "maxPriceM": 18.108
      },
      {
        "type": "3 beds Chalet typical",
        "minSqm": 140.0,
        "maxSqm": 152.0,
        "minPriceM": 15.084,
        "maxPriceM": 15.084
      },
      {
        "type": "3 beds Penthouse",
        "minSqm": 165,
        "maxSqm": 165,
        "minPriceM": 18.25,
        "maxPriceM": 18.25
      },
      {
        "type": "4 beds Penthouse",
        "minSqm": 190,
        "maxSqm": 190,
        "minPriceM": 24.135,
        "maxPriceM": 24.135
      },
      {
        "type": "Townhouse middle",
        "minSqm": 155.0,
        "maxSqm": 175.0,
        "minPriceM": 22.742,
        "maxPriceM": 22.742
      },
      {
        "type": "Townhouse corner",
        "minSqm": 175.0,
        "maxSqm": 200.0,
        "soldOut": true,
        "note": "Sold out for now"
      },
      {
        "type": "Twinhouse 3 beds",
        "minSqm": 175,
        "maxSqm": 175,
        "minPriceM": 30.566,
        "maxPriceM": 30.566
      },
      {
        "type": "Twinhouse 4 beds",
        "minSqm": 220,
        "maxSqm": 220,
        "minPriceM": 36.89,
        "maxPriceM": 36.89
      },
      {
        "type": "Standalone Type D (3 beds)",
        "minSqm": 220,
        "maxSqm": 220,
        "minPriceM": 44.572,
        "maxPriceM": 44.572
      },
      {
        "type": "Standalone Type C (4 beds + guest)",
        "minSqm": 270,
        "maxSqm": 270,
        "minPriceM": 40.79,
        "maxPriceM": 40.79
      },
      {
        "type": "Standalone Type B (4 beds + guest)",
        "minSqm": 350,
        "maxSqm": 350,
        "soldOut": true,
        "note": "Sold out for now"
      }
    ],
    "plan": "5% down payment, 5% after 3 months, 8 or 10 years",
    "delivery": "3.5 and 4 years",
    "finishing": "Fully finished with kitchen cabinets and ACs",
    "maintenance": "8%",
    "note": "Different, rounded starting prices also circulate for MarBay (for example 2 BR typical 14M, townhouse middle 24.4M, Type D 40M); the values above are used."
  },
  "eastville": {
    "slug": "eastville",
    "rows": [
      {
        "type": "Townhouses & Twin Houses",
        "minPriceM": 12.5,
        "maxPriceM": 12.5,
        "note": "Starting price, core & shell"
      }
    ],
    "plan": "10% down payment over 9 years; or 10% over 5 years with 25% discount",
    "delivery": "2-year contract (limited units) and 4-year contract",
    "finishing": "Core & Shell",
    "note": "Cash discount 30%. Location: 1 minute from Ahly Club. All bedrooms are master bedrooms."
  },
  "carnelia": {
    "slug": "carnelia",
    "rows": [
      {
        "type": "Fully Finished and sea view units",
        "minPriceM": 4.5,
        "maxPriceM": 4.5,
        "note": "Starting price"
      }
    ],
    "plan": "10% down payment over 10 years; over 7 years with 15% discount; over 5 years with 30% discount",
    "delivery": "2-year and 4-year contracts",
    "finishing": "Fully Finished",
    "note": "Ain Sokhna, Galala Marina."
  },
  "talda": {
    "slug": "talda",
    "rows": [
      {
        "type": "1 Bed",
        "minSqm": 89,
        "maxSqm": 89,
        "minPriceM": 5.5,
        "maxPriceM": 5.5
      },
      {
        "type": "2 Bed",
        "minSqm": 112.0,
        "maxSqm": 141.0,
        "minPriceM": 7.2,
        "maxPriceM": 7.2
      },
      {
        "type": "3 Bed",
        "minSqm": 147.0,
        "maxSqm": 165.0,
        "minPriceM": 9.0,
        "maxPriceM": 9.0
      },
      {
        "type": "Townhome Middle",
        "minSqm": 275,
        "maxSqm": 275,
        "minPriceM": 21.5,
        "maxPriceM": 21.5
      },
      {
        "type": "Townhome Corner",
        "minSqm": 295,
        "maxSqm": 295,
        "minPriceM": 26.3,
        "maxPriceM": 26.3
      }
    ],
    "plan": "10% down payment, 10% delivery fees, 9 years",
    "delivery": "3 years",
    "finishing": "Apartments semi-finished, townhouses core & shell",
    "maintenance": "8%",
    "note": "30 acres, 250 units, G+5."
  },
  "square-one": {
    "slug": "square-one",
    "rows": [
      {
        "type": "1 Bed",
        "minSqm": 78,
        "maxSqm": 78,
        "minPriceM": 11.3,
        "maxPriceM": 11.3
      },
      {
        "type": "2 Bed",
        "minSqm": 134,
        "maxSqm": 134,
        "minPriceM": 21.7,
        "maxPriceM": 21.7,
        "note": "The price is printed as \"21.7\" with no M in the source."
      },
      {
        "type": "3 Bed",
        "minSqm": 173,
        "maxSqm": 173,
        "minPriceM": 25.3,
        "maxPriceM": 25.3
      },
      {
        "type": "Duplex",
        "minSqm": 240,
        "maxSqm": 240,
        "minPriceM": 40.6,
        "maxPriceM": 40.6
      }
    ],
    "plan": "10% down payment, 10% delivery fees, 8 years",
    "delivery": "2 years",
    "finishing": "Fully Finished",
    "maintenance": "8%",
    "note": "10 acres, 305 units. Located near 5A, One Ninety and Cairo Festival City."
  },
  "the-gray-hdp": {
    "slug": "the-gray-hdp",
    "rows": [
      {
        "type": "Office",
        "minSqm": 43.0,
        "maxSqm": 159.0,
        "minPriceM": 10.0,
        "maxPriceM": 37.8
      },
      {
        "type": "Clinic",
        "minSqm": 91,
        "maxSqm": 91,
        "minPriceM": 20.7,
        "maxPriceM": 20.7
      },
      {
        "type": "Clinic",
        "minSqm": 137,
        "maxSqm": 137,
        "minPriceM": 29.1,
        "maxPriceM": 29.1
      },
      {
        "type": "Poly Clinic",
        "minSqm": 21,
        "maxSqm": 21,
        "minPriceM": 4.7,
        "maxPriceM": 4.7
      },
      {
        "type": "Bank",
        "minSqm": 592,
        "maxSqm": 592,
        "minPriceM": 270.0,
        "maxPriceM": 270.0,
        "note": "Plus 120 m2 outdoor area"
      }
    ],
    "plan": "20% down payment over 4 years, or 25% down payment over 5 years",
    "delivery": "1.5 years",
    "finishing": "Offices core & shell, clinics flexi finished, poly clinics fully finished",
    "maintenance": "8%",
    "note": "Commercial building, G+4 with 2 basements."
  },
  "grand-lane": {
    "slug": "grand-lane",
    "rows": [
      {
        "type": "1 Bed",
        "minSqm": 68.0,
        "maxSqm": 94.0,
        "minPriceM": 4.9,
        "maxPriceM": 4.9
      },
      {
        "type": "2 Bed",
        "minSqm": 107.0,
        "maxSqm": 144.0,
        "minPriceM": 6.0,
        "maxPriceM": 6.0
      },
      {
        "type": "3 Bed",
        "minSqm": 139.0,
        "maxSqm": 167.0,
        "minPriceM": 8.3,
        "maxPriceM": 8.3
      },
      {
        "type": "Townhomes",
        "minSqm": 169.0,
        "maxSqm": 199.0,
        "minPriceM": 13.9,
        "maxPriceM": 13.9
      },
      {
        "type": "Standalone Villas",
        "minSqm": 235.0,
        "maxSqm": 251.0,
        "minPriceM": 28.0,
        "maxPriceM": 28.0
      }
    ],
    "plan": "15% down payment over 4 years; 5% + 5% down payment over 8 or 10 years; 10% down payment over 14 years",
    "delivery": "4 years",
    "finishing": "Apartments semi-finished, townhouses and villas core & shell",
    "maintenance": "8%",
    "note": "98 acres, G+9."
  },
  "terrace-sheikh-zayed": {
    "slug": "terrace-sheikh-zayed",
    "rows": [
      {
        "type": "3 Bed",
        "minSqm": 140.0,
        "maxSqm": 188.0,
        "minPriceM": 10.3,
        "maxPriceM": 15.4
      }
    ],
    "plan": "10% down payment, 5 years",
    "delivery": "6 months",
    "finishing": "Semi-finished",
    "maintenance": "8%",
    "note": "Terrace Plaza (commercial, G+2, delivery 3 years, 10% down payment over 5 years, maintenance 9%): offices 133-280 m2 at EGP 135,000 per m2, clinics 43-75 m2 at EGP 146,000 per m2. Not included in the starting price."
  },
  "club-hills-residence": {
    "slug": "club-hills-residence",
    "rows": [
      {
        "type": "2 Bed",
        "minSqm": 109.0,
        "maxSqm": 154.0,
        "minPriceM": 8.7,
        "maxPriceM": 13.2
      },
      {
        "type": "3 Bed",
        "minSqm": 138.0,
        "maxSqm": 168.0,
        "minPriceM": 11.2,
        "maxPriceM": 16.0
      },
      {
        "type": "Lofts (4th and 5th floors)",
        "minSqm": 228.0,
        "maxSqm": 240.0,
        "minPriceM": 18.6,
        "maxPriceM": 21.0
      },
      {
        "type": "Townhome Middle (without roof)",
        "minSqm": 190,
        "maxSqm": 190,
        "minPriceM": 18.0,
        "maxPriceM": 18.0
      },
      {
        "type": "Townhome Middle",
        "minSqm": 225,
        "maxSqm": 225,
        "minPriceM": 21.0,
        "maxPriceM": 21.0
      },
      {
        "type": "Townhome Corner",
        "minSqm": 245,
        "maxSqm": 245,
        "minPriceM": 24.3,
        "maxPriceM": 24.3
      }
    ],
    "plan": "10% down payment, 8 years",
    "delivery": "2 years",
    "finishing": "Apartments and duplexes semi-finished, townhouses core & shell",
    "maintenance": "8%",
    "note": "30 acres, 70% townhouses and 30% apartments."
  },
  "the-island-marina-5": {
    "slug": "the-island-marina-5",
    "rows": [
      {
        "type": "Studio",
        "minSqm": 35,
        "maxSqm": 35,
        "minPriceM": 10.1,
        "maxPriceM": 10.1,
        "note": "10-year plan price: 13.2M"
      },
      {
        "type": "1 Bed",
        "minSqm": 62,
        "maxSqm": 62,
        "minPriceM": 15.7,
        "maxPriceM": 15.7,
        "note": "10-year plan price: 20.4M"
      },
      {
        "type": "2 Bed",
        "minSqm": 94,
        "maxSqm": 94,
        "minPriceM": 21.3,
        "maxPriceM": 21.3,
        "note": "10-year plan price: 27.7M"
      }
    ],
    "plan": "15% down payment over 4 years; 10% down payment over 5, 8 or 10 years",
    "delivery": "2 years",
    "finishing": "Fully Finished",
    "maintenance": "8%",
    "note": "21 acres, 150 m beachfront, G+3."
  },
  "naia-west": {
    "slug": "naia-west",
    "rows": [
      {
        "type": "Townhouse Corner",
        "minSqm": 205,
        "maxSqm": 205,
        "minPriceM": 21.0,
        "maxPriceM": 21.0,
        "delivery": "6 months to 1 year",
        "plan": "10% down payment, 10% on delivery, 10 years"
      },
      {
        "type": "Twin House",
        "minSqm": 280,
        "maxSqm": 280,
        "minPriceM": 28.5,
        "maxPriceM": 28.5,
        "delivery": "6 months to 1 year",
        "plan": "10% down payment, 10% on delivery, 10 years"
      },
      {
        "type": "Townhouse Middle",
        "minSqm": 195,
        "maxSqm": 195,
        "soldOut": true,
        "delivery": "6 months to 1 year",
        "note": "Sold out"
      },
      {
        "type": "Twin House",
        "minSqm": 255,
        "maxSqm": 255,
        "soldOut": true,
        "delivery": "6 months to 1 year",
        "note": "Sold out"
      },
      {
        "type": "Standalone",
        "minSqm": 385,
        "maxSqm": 385,
        "soldOut": true,
        "delivery": "6 months to 1 year",
        "note": "Sold out"
      },
      {
        "type": "Townhouse Middle",
        "minSqm": 195,
        "maxSqm": 195,
        "minPriceM": 19.1,
        "maxPriceM": 19.1,
        "delivery": "3 years",
        "plan": "5% down payment, 5% after 3 months, 10 years"
      },
      {
        "type": "Townhouse Corner",
        "minSqm": 205,
        "maxSqm": 205,
        "minPriceM": 20.2,
        "maxPriceM": 20.2,
        "delivery": "3 years",
        "plan": "5% down payment, 5% after 3 months, 10 years"
      },
      {
        "type": "Twin House",
        "minSqm": 255,
        "maxSqm": 255,
        "minPriceM": 21.9,
        "maxPriceM": 21.9,
        "delivery": "3 years",
        "plan": "5% down payment, 5% after 3 months, 10 years"
      },
      {
        "type": "Twin House",
        "minSqm": 280,
        "maxSqm": 280,
        "minPriceM": 26.8,
        "maxPriceM": 26.8,
        "delivery": "3 years",
        "plan": "5% down payment, 5% after 3 months, 10 years"
      },
      {
        "type": "Standalone",
        "minSqm": 385,
        "maxSqm": 385,
        "minPriceM": 36.0,
        "maxPriceM": 36.0,
        "delivery": "3 years",
        "plan": "5% down payment, 5% after 3 months, 10 years"
      },
      {
        "type": "Standalone",
        "minSqm": 475,
        "maxSqm": 475,
        "minPriceM": 42.0,
        "maxPriceM": 42.0,
        "delivery": "3 years",
        "plan": "5% down payment, 5% after 3 months, 10 years"
      },
      {
        "type": "Apartment, 2 BR (135 and 140 m), fully finished",
        "minSqm": 135.0,
        "maxSqm": 140.0,
        "minPriceM": 10.2,
        "maxPriceM": 10.2,
        "finishing": "Fully Finished",
        "plan": "Up to 10 years",
        "note": "From 10.2M"
      },
      {
        "type": "Apartment, 3 BR (155 and 175 m), fully finished",
        "minSqm": 155.0,
        "maxSqm": 175.0,
        "minPriceM": 11.6,
        "maxPriceM": 11.6,
        "finishing": "Fully Finished",
        "plan": "Up to 10 years",
        "note": "From 11.6M"
      },
      {
        "type": "Apartment, 2 BR (135 and 140 m), core & shell",
        "minSqm": 135.0,
        "maxSqm": 140.0,
        "minPriceM": 7.3,
        "maxPriceM": 7.3,
        "finishing": "Core & Shell",
        "plan": "Up to 10 years",
        "note": "From 7.3M"
      },
      {
        "type": "Apartment, 3 BR (155 and 175 m), core & shell",
        "minSqm": 155.0,
        "maxSqm": 175.0,
        "minPriceM": 9.7,
        "maxPriceM": 9.7,
        "finishing": "Core & Shell",
        "plan": "Up to 10 years",
        "note": "From 9.7M"
      },
      {
        "type": "Phase Two: Twin Island (Type C), 5 BR + 2 living, roof terrace 95 m",
        "minSqm": 300,
        "maxSqm": 300,
        "minPriceM": 40.063,
        "maxPriceM": 40.063,
        "land": "500",
        "delivery": "1.5 years",
        "finishing": "Fully Finished",
        "plan": "5% down payment, 5% after 3 months, 10% on delivery, 10 years",
        "note": "Crystal Lagoon view"
      },
      {
        "type": "Phase Two: Townhouse Type D, 4 BR + 2 living, roof terrace 75 m",
        "minSqm": 225,
        "maxSqm": 225,
        "minPriceM": 30.731,
        "maxPriceM": 30.731,
        "land": "200",
        "delivery": "1.5 years",
        "finishing": "Fully Finished",
        "plan": "5% down payment, 5% after 3 months, 10% on delivery, 10 years",
        "note": "Crystal Lagoon view"
      },
      {
        "type": "Phase Two: Floating Townhouse, 3 BR + 1 living, roof terrace 60 m, 35-40 m wooden deck",
        "minSqm": 180.0,
        "maxSqm": 190.0,
        "minPriceM": 28.294,
        "maxPriceM": 28.294,
        "delivery": "1 year",
        "finishing": "Fully Finished",
        "plan": "10% down payment, 5% on delivery, 10 years",
        "note": "Crystal Lagoon view"
      }
    ],
    "note": "Directly in front of Sphinx International Airport."
  },
  "katameya-forty": {
    "slug": "katameya-forty",
    "rows": [
      {
        "type": "1 Bed, typical",
        "minSqm": 90,
        "maxSqm": 90,
        "minPriceM": 12.7,
        "maxPriceM": 12.7,
        "note": "Average price"
      },
      {
        "type": "2 Beds, typical",
        "minSqm": 127,
        "maxSqm": 127,
        "minPriceM": 19.0,
        "maxPriceM": 19.0,
        "note": "Average price, from 127 m"
      },
      {
        "type": "3 Beds, typical",
        "minSqm": 176,
        "maxSqm": 176,
        "minPriceM": 22.0,
        "maxPriceM": 22.0,
        "note": "Average price, from 176 m"
      },
      {
        "type": "4 Beds, typical",
        "minSqm": 227,
        "maxSqm": 227,
        "minPriceM": 27.5,
        "maxPriceM": 27.5,
        "note": "Average price, from 227 m"
      },
      {
        "type": "1 Bed, ground",
        "minSqm": 90,
        "maxSqm": 90,
        "minPriceM": 15.0,
        "maxPriceM": 15.0,
        "note": "Average price"
      },
      {
        "type": "2 Beds, ground",
        "minSqm": 127,
        "maxSqm": 127,
        "minPriceM": 22.5,
        "maxPriceM": 22.5,
        "note": "Average price, from 127 m"
      },
      {
        "type": "3 Beds, ground",
        "minSqm": 176,
        "maxSqm": 176,
        "minPriceM": 24.5,
        "maxPriceM": 24.5,
        "note": "Average price, from 176 m"
      },
      {
        "type": "4 Beds, ground",
        "minSqm": 227,
        "maxSqm": 227,
        "minPriceM": 30.0,
        "maxPriceM": 30.0,
        "note": "Average price, from 227 m"
      }
    ],
    "plan": "5% down payment + 5% after 3 months, 8 years; or 10% down payment + 5% after 3 months, 9 years",
    "delivery": "4 years",
    "finishing": "Fully Finished + ACs + Smart Home",
    "note": "Average price per m2: EGP 125,000 to 130,000. Penthouses also available (no price given). EOI 250,000 EGP."
  },
  "il-monte-galala": {
    "slug": "il-monte-galala",
    "rows": [
      {
        "type": "Chalet, 2 BR",
        "minSqm": 92,
        "minPriceM": 13.12,
        "delivery": "Ready to 1 year",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Chalet, 3 BR",
        "minSqm": 126,
        "minPriceM": 12.09,
        "delivery": "Ready to 1 year",
        "note": "The 3 BR price is lower than the 2 BR price as printed in the source. Area and price are \"from\" values"
      },
      {
        "type": "Loft, 2 BR",
        "minSqm": 95,
        "minPriceM": 15.28,
        "delivery": "1 year",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Loft, 3 BR",
        "minSqm": 112,
        "minPriceM": 19.81,
        "delivery": "1 year",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Twin House, 3+ BR",
        "minSqm": 175,
        "minPriceM": 20.29,
        "delivery": "6 months",
        "note": "Area and price are \"from\" values"
      }
    ],
    "plan": "10% down payment, 9 years; or 5 years with 30% discount",
    "note": "Tatweer Misr Mega Offer: 1-year delivery is available in all projects, 10% down payment with the first installment after 1 year, and a 5-year plan with up to 35% discount."
  },
  "salt": {
    "slug": "salt",
    "rows": [
      {
        "type": "Chalet, Studio",
        "minSqm": 45,
        "minPriceM": 7.72,
        "delivery": "4.5 years",
        "plan": "Delivery in 4.5 years: 5% down payment, 10 years",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Chalet, 1 BR",
        "minSqm": 65,
        "minPriceM": 9.35,
        "delivery": "4.5 years",
        "plan": "Delivery in 4.5 years: 5% down payment, 10 years",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Chalet, 2 BR",
        "minSqm": 95,
        "minPriceM": 12.64,
        "delivery": "1 to 4.5 years",
        "plan": "Delivery in 4.5 years: 5% down payment, 10 years. Delivery in 1 year: 10% down payment, 9 years; or 5 years with 30% discount",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Chalet, 3 BR",
        "minSqm": 110,
        "minPriceM": 13.76,
        "delivery": "1 to 4.5 years",
        "plan": "Delivery in 4.5 years: 5% down payment, 10 years. Delivery in 1 year: 10% down payment, 9 years; or 5 years with 30% discount",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Townhouse, 3+ BR",
        "minSqm": 130,
        "minPriceM": 19.46,
        "delivery": "4.5 years",
        "plan": "Delivery in 4.5 years: 5% down payment, 10 years",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Twin House, 3+ BR",
        "minSqm": 165,
        "minPriceM": 29.43,
        "delivery": "1 to 4.5 years",
        "plan": "Delivery in 4.5 years: 5% down payment, 10 years. Delivery in 1 year: 10% down payment, 9 years; or 5 years with 30% discount",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Villa, 3+ BR",
        "minSqm": 180,
        "minPriceM": 36.32,
        "delivery": "1 to 4.5 years",
        "plan": "Delivery in 4.5 years: 5% down payment, 10 years. Delivery in 1 year: 10% down payment, 9 years; or 5 years with 30% discount",
        "note": "Area and price are \"from\" values"
      }
    ],
    "plan": "Delivery in 4.5 years: 5% down payment, 10 years. Delivery in 1 year: 10% down payment, 9 years; or 5 years with 30% discount",
    "note": "Tatweer Misr Mega Offer: 1-year delivery is available in all projects, 10% down payment with the first installment after 1 year, and a 5-year plan with up to 35% discount."
  },
  "scenes": {
    "slug": "scenes",
    "rows": [
      {
        "type": "Townhouse, 3+ BR",
        "minSqm": 158,
        "minPriceM": 15.16,
        "delivery": "1 to 2 years",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Twin House, 4+ BR",
        "minSqm": 175,
        "minPriceM": 20.98,
        "delivery": "1 to 2 years",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Villa, 4+ BR",
        "minSqm": 195,
        "minPriceM": 27.81,
        "delivery": "1 to 2 years",
        "note": "Area and price are \"from\" values"
      }
    ],
    "plan": "10% down payment, 9 years; or 5 years with up to 35% discount",
    "note": "Tatweer Misr Mega Offer: 1-year delivery is available in all projects, 10% down payment with the first installment after 1 year, and a 5-year plan with up to 35% discount."
  },
  "bloomfields": {
    "slug": "bloomfields",
    "rows": [
      {
        "type": "Apartment, 1 BR",
        "minSqm": 76,
        "minPriceM": 5.85,
        "delivery": "3 months",
        "plan": "Delivery in 4.5 years: 5% down payment, 10 years. Delivery in 1 year: 10% down payment, 9 years; or 5 years with 30% discount",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Apartment, 2 BR",
        "minSqm": 120,
        "minPriceM": 7.99,
        "delivery": "Ready to 4.5 years",
        "plan": "Delivery in 4.5 years: 5% down payment, 10 years. Delivery in 1 year: 10% down payment, 9 years; or 5 years with 30% discount",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Apartment, 3 BR",
        "minSqm": 155,
        "minPriceM": 9.89,
        "delivery": "Ready to 4.5 years",
        "plan": "Delivery in 4.5 years: 5% down payment, 10 years. Delivery in 1 year: 10% down payment, 9 years; or 5 years with 30% discount",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Duplex, 3+ BR",
        "minSqm": 238,
        "minPriceM": 20.16,
        "delivery": "Ready to 1 year",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Twin House, 3+ BR",
        "minSqm": 260,
        "minPriceM": 30.52,
        "delivery": "3 months",
        "note": "Area and price are \"from\" values"
      }
    ],
    "plan": "Delivery in 4.5 years: 5% down payment, 10 years. Delivery in 1 year: 10% down payment, 9 years; or 5 years with 30% discount",
    "note": "Tatweer Misr Mega Offer: 1-year delivery is available in all projects, 10% down payment with the first installment after 1 year, and a 5-year plan with up to 35% discount."
  },
  "rivers": {
    "slug": "rivers",
    "rows": [
      {
        "type": "Apartment, 2 BR",
        "minSqm": 120,
        "minPriceM": 7.84,
        "delivery": "1 year",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Apartment, 3 BR",
        "minSqm": 155,
        "minPriceM": 10.45,
        "delivery": "1 year",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Duplex, 3+ BR",
        "minSqm": 220,
        "minPriceM": 16.54,
        "delivery": "1 year",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Twin House, 4+ BR",
        "minSqm": 205,
        "minPriceM": 20.9,
        "delivery": "3 months to 2 years",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Villa, 5+ BR",
        "minSqm": 250,
        "minPriceM": 34.45,
        "delivery": "3 months",
        "note": "Area and price are \"from\" values"
      }
    ],
    "plan": "10% down payment, 9 years; or 5 years with 30% discount",
    "note": "Tatweer Misr Mega Offer: 1-year delivery is available in all projects, 10% down payment with the first installment after 1 year, and a 5-year plan with up to 35% discount."
  },
  "fouka-bay": {
    "slug": "fouka-bay",
    "rows": [
      {
        "type": "Chalet, 2 BR",
        "minSqm": 95,
        "minPriceM": 13.11,
        "delivery": "1 year",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Chalet, 3 BR",
        "minSqm": 120,
        "minPriceM": 17.14,
        "delivery": "1 year",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Serviced Apartment, 1 BR",
        "minSqm": 80,
        "minPriceM": 14.84,
        "delivery": "1 year",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Serviced Apartment, 2 BR",
        "minSqm": 110,
        "minPriceM": 17.23,
        "delivery": "3 months to 1 year",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Serviced Apartment, 3 BR",
        "minSqm": 140,
        "minPriceM": 29.47,
        "delivery": "3 months to 1 year",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Villa, 4+ BR",
        "minSqm": 252,
        "minPriceM": 44.48,
        "delivery": "1 year",
        "note": "Area and price are \"from\" values"
      }
    ],
    "plan": "10% down payment, 9 years; or 5 years with 30% discount",
    "note": "Tatweer Misr Mega Offer: 1-year delivery is available in all projects, 10% down payment with the first installment after 1 year, and a 5-year plan with up to 35% discount."
  },
  "d-bay": {
    "slug": "d-bay",
    "rows": [
      {
        "type": "Chalet, 1 BR",
        "minSqm": 70,
        "minPriceM": 10.24,
        "delivery": "1 year",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Chalet, 2 BR",
        "minSqm": 95,
        "minPriceM": 13.18,
        "delivery": "1 year",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Chalet, 3 BR",
        "minSqm": 110,
        "minPriceM": 15.26,
        "delivery": "1 year",
        "note": "Area and price are \"from\" values"
      },
      {
        "type": "Villa, 5+ BR",
        "minSqm": 280,
        "minPriceM": 56.25,
        "delivery": "Ready to 1 year",
        "note": "Area and price are \"from\" values"
      }
    ],
    "plan": "10% down payment, 9 years; or 5 years with 30% discount",
    "note": "Tatweer Misr Mega Offer: 1-year delivery is available in all projects, 10% down payment with the first installment after 1 year, and a 5-year plan with up to 35% discount."
  },
  "solare": {
    "slug": "solare",
    "rows": [
      {
        "type": "Amare (Seafront Villas): Twinhouse 3 Beds 1 Storey",
        "minSqm": 174,
        "maxSqm": 174,
        "minPriceM": 39.6,
        "maxPriceM": 49.5,
        "land": "392-417",
        "delivery": "May 2028",
        "finishing": "Fully Finished without ACs"
      },
      {
        "type": "Amare (Seafront Villas): Twinhouse 4 Beds 1 Storey",
        "minSqm": 215.0,
        "maxSqm": 218.0,
        "minPriceM": 45.0,
        "maxPriceM": 57.5,
        "land": "472-500",
        "delivery": "May 2028",
        "finishing": "Fully Finished without ACs"
      },
      {
        "type": "Amare (Seafront Villas): Twinhouse 4 Beds 2 Floors",
        "minSqm": 197.0,
        "maxSqm": 251.0,
        "minPriceM": 31.7,
        "maxPriceM": 38.8,
        "land": "206-215",
        "delivery": "May 2028",
        "finishing": "Fully Finished without ACs"
      },
      {
        "type": "Amare (Seafront Villas): Standalone Villa 4 Beds 1 Storey",
        "minSqm": 300,
        "maxSqm": 300,
        "minPriceM": 80.1,
        "maxPriceM": 80.1,
        "land": "823",
        "delivery": "May 2028",
        "finishing": "Fully Finished without ACs"
      },
      {
        "type": "Amare (Seafront Villas): Standalone Villa 4 Beds 2 Floors",
        "minSqm": 359,
        "maxSqm": 359,
        "minPriceM": 39.5,
        "maxPriceM": 41.1,
        "land": "411",
        "delivery": "May 2028",
        "finishing": "Fully Finished without ACs"
      },
      {
        "type": "Amare (Seafront Villas): Standalone Villa 5 Beds 1 Storey",
        "minSqm": 354,
        "maxSqm": 354,
        "minPriceM": 80.1,
        "maxPriceM": 80.1,
        "land": "1022",
        "delivery": "May 2028",
        "finishing": "Fully Finished without ACs"
      },
      {
        "type": "Clubhill: 1 Bed Typical Chalet",
        "minSqm": 66,
        "maxSqm": 66,
        "minPriceM": 8.5,
        "maxPriceM": 8.5,
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Clubhill: 1 Bed Garden Chalet",
        "minSqm": 66,
        "maxSqm": 66,
        "minPriceM": 8.7,
        "maxPriceM": 10.7,
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets",
        "garden": "14-42"
      },
      {
        "type": "Clubhill: 2 Beds Typical Chalet",
        "minSqm": 99,
        "maxSqm": 99,
        "minPriceM": 10.2,
        "maxPriceM": 11.8,
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Clubhill: 2 Beds Garden Chalet",
        "minSqm": 96.0,
        "maxSqm": 98.0,
        "minPriceM": 12.2,
        "maxPriceM": 13.1,
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets",
        "garden": "29-57"
      },
      {
        "type": "Clubhill: 2 Beds Seaview Penthouse",
        "minSqm": 140.0,
        "maxSqm": 173.0,
        "minPriceM": 14.4,
        "maxPriceM": 16.2,
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Clubhill: 2 Beds Penthouse",
        "minSqm": 130.0,
        "maxSqm": 145.0,
        "minPriceM": 13.4,
        "maxPriceM": 14.1,
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Clubhill: 2 Beds Pool Seaview Penthouse",
        "minSqm": 173,
        "maxSqm": 173,
        "minPriceM": 18.5,
        "maxPriceM": 18.5,
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Clubhill: 3 Beds Penthouse",
        "minSqm": 168,
        "maxSqm": 168,
        "minPriceM": 14.4,
        "maxPriceM": 17.5,
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Clubhill: 3 Beds Seaview Penthouse",
        "minSqm": 168.0,
        "maxSqm": 203.0,
        "minPriceM": 19.9,
        "maxPriceM": 21.5,
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Clubhill: 3 Beds Pool Seaview Penthouse",
        "minSqm": 190,
        "maxSqm": 190,
        "minPriceM": 21.8,
        "maxPriceM": 21.8,
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Hill Top: 3 Bed Typical Chalet",
        "minSqm": 128.0,
        "maxSqm": 139.0,
        "minPriceM": 14.1,
        "maxPriceM": 15.3,
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Hill Top: 3 Bed Garden Chalet",
        "minSqm": 129,
        "maxSqm": 129,
        "minPriceM": 17.3,
        "maxPriceM": 18.9,
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets",
        "garden": "40"
      },
      {
        "type": "Hill Top: 3 Beds Seaview Penthouse",
        "minSqm": 186.0,
        "maxSqm": 203.0,
        "minPriceM": 20.6,
        "maxPriceM": 21.4,
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Hill Top: 3 Beds Penthouse",
        "minSqm": 175.0,
        "maxSqm": 183.0,
        "minPriceM": 14.4,
        "maxPriceM": 17.5,
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Olive Oasis: Water Villa 2 Beds",
        "minSqm": 125,
        "maxSqm": 125,
        "minPriceM": 17.8,
        "maxPriceM": 21.7,
        "land": "166-318",
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Olive Oasis: Water Villa 3 Beds",
        "minSqm": 142.0,
        "maxSqm": 145.6,
        "minPriceM": 19.7,
        "maxPriceM": 23.1,
        "land": "165-294",
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Olive Oasis: Townhouse 3 Beds",
        "minSqm": 174,
        "maxSqm": 174,
        "minPriceM": 24.7,
        "maxPriceM": 24.7,
        "land": "177",
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Olive Oasis: Townhouse 4 Beds",
        "minSqm": 257,
        "maxSqm": 257,
        "minPriceM": 27.8,
        "maxPriceM": 27.8,
        "land": "176-178",
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Olive Oasis: Twin House 1 Storey 4 Beds",
        "minSqm": 187,
        "maxSqm": 187,
        "minPriceM": 30.9,
        "maxPriceM": 32.2,
        "land": "411-479",
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Olive Oasis: Standalone Villa 3 Beds",
        "minSqm": 210,
        "maxSqm": 210,
        "minPriceM": 29.2,
        "maxPriceM": 30.1,
        "land": "320-339",
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Olive Oasis: Standalone 1 Storey 4 Beds",
        "minSqm": 234,
        "maxSqm": 234,
        "minPriceM": 39,
        "maxPriceM": 39,
        "land": "636",
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Olive Oasis: Standalone 5 Beds",
        "minSqm": 417,
        "maxSqm": 417,
        "minPriceM": 51.3,
        "maxPriceM": 57.5,
        "land": "589",
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Cielo: Townhouse Middle 3 Beds",
        "minSqm": 174,
        "maxSqm": 174,
        "minPriceM": 25,
        "maxPriceM": 25,
        "land": "165",
        "delivery": "Jan 2029",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Cielo: Townhouse Corner 3 Beds",
        "minSqm": 174,
        "maxSqm": 174,
        "minPriceM": 27.4,
        "maxPriceM": 27.4,
        "land": "211",
        "delivery": "Jan 2029",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Ciano: Townhouse Middle 3 Beds",
        "minSqm": 174,
        "maxSqm": 174,
        "minPriceM": 23.8,
        "maxPriceM": 24.7,
        "land": "170",
        "delivery": "Nov 2029",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Ciano: Townhouse Corner 3 Beds",
        "minSqm": 174,
        "maxSqm": 174,
        "minPriceM": 27.8,
        "maxPriceM": 27.8,
        "land": "230",
        "delivery": "Nov 2029",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Ciano: Twin House Special Design 4 Beds",
        "minSqm": 188,
        "maxSqm": 188,
        "minPriceM": 28.0,
        "maxPriceM": 32.2,
        "land": "196-280",
        "delivery": "Nov 2029",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Ciano: Standalone Special Villa 3 Beds",
        "minSqm": 208,
        "maxSqm": 208,
        "minPriceM": 34.5,
        "maxPriceM": 34.5,
        "land": "355",
        "delivery": "Nov 2029",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Ciano: Standalone Villa 4 Beds",
        "minSqm": 271,
        "maxSqm": 271,
        "minPriceM": 44.5,
        "maxPriceM": 44.5,
        "land": "400",
        "delivery": "Nov 2029",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Lumera: 2 Beds Typical Chalet",
        "minSqm": 114,
        "maxSqm": 114,
        "minPriceM": 13,
        "maxPriceM": 13,
        "delivery": "Dec 2028",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Lumera: 3 Beds Typical Chalet",
        "minSqm": 135,
        "maxSqm": 135,
        "minPriceM": 15.0,
        "maxPriceM": 16.1,
        "delivery": "Dec 2028",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Lumera: 3 Beds Typical Senior Chalet",
        "minSqm": 147.0,
        "maxSqm": 156.0,
        "minPriceM": 16.3,
        "maxPriceM": 17.0,
        "delivery": "Dec 2028",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Lumera: 3 Beds Garden Senior Chalet",
        "minSqm": 148,
        "maxSqm": 148,
        "minPriceM": 18.4,
        "maxPriceM": 19.0,
        "delivery": "Dec 2028",
        "finishing": "Fully Finished without ACs and kitchen cabinets",
        "garden": "62"
      },
      {
        "type": "Maison Solare (Serviced Residences): 1 Bed Typical Chalet",
        "soldOut": true,
        "delivery": "Dec 2030",
        "finishing": "Fully Finished + ACs and kitchen cabinets",
        "note": "Sold out"
      },
      {
        "type": "Maison Solare (Serviced Residences): 1 Bed Ground Chalet",
        "soldOut": true,
        "delivery": "Dec 2030",
        "finishing": "Fully Finished + ACs and kitchen cabinets",
        "note": "Sold out"
      },
      {
        "type": "Maison Solare (Serviced Residences): 2 Beds Typical Chalet",
        "minSqm": 128.0,
        "maxSqm": 145.0,
        "minPriceM": 14.7,
        "maxPriceM": 16.0,
        "delivery": "Dec 2030",
        "finishing": "Fully Finished + ACs and kitchen cabinets"
      },
      {
        "type": "Maison Solare (Serviced Residences): 2 Beds Ground Chalet",
        "minSqm": 132.0,
        "maxSqm": 147.0,
        "minPriceM": 16.8,
        "maxPriceM": 18.0,
        "delivery": "Dec 2030",
        "finishing": "Fully Finished + ACs and kitchen cabinets",
        "garden": "Deck: 32"
      },
      {
        "type": "Maison Solare (Serviced Residences): 3 Beds + Nanny Chalet",
        "minSqm": 307,
        "maxSqm": 307,
        "minPriceM": 26.1,
        "maxPriceM": 26.1,
        "delivery": "Dec 2030",
        "finishing": "Fully Finished + ACs and kitchen cabinets"
      }
    ],
    "plan": "Hill Top, Olive Oasis, Ciano, Cielo, Lumera: 5% down payment, 5% after 3 months, rest over 10 years equal annual installments (limited offer: 5% down payment, 10% after 3 months, rest over 12 years). Amare: 5% down payment, 5% after 3 months, rest over 8 years (limited offer: 5% down payment, rest over 10 years). Maison Solare: 5% down payment, 10% after 3 years, rest over 9 years. Maintenance 10% for all phases.",
    "maintenance": "10%",
    "note": "Prices are ranges per unit type, not individual units. Covers all Solare phases: Amare, Clubhill, Hill Top, Olive Oasis, Cielo, Ciano, Lumera, Maison Solare."
  },
  "club-hill-solare": {
    "slug": "club-hill-solare",
    "rows": [
      {
        "type": "1 Bed Typical Chalet",
        "minSqm": 66,
        "maxSqm": 66,
        "minPriceM": 8.5,
        "maxPriceM": 8.5,
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "1 Bed Garden Chalet",
        "minSqm": 66,
        "maxSqm": 66,
        "minPriceM": 8.7,
        "maxPriceM": 10.7,
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets",
        "garden": "14-42"
      },
      {
        "type": "2 Beds Typical Chalet",
        "minSqm": 99,
        "maxSqm": 99,
        "minPriceM": 10.2,
        "maxPriceM": 11.8,
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "2 Beds Garden Chalet",
        "minSqm": 96.0,
        "maxSqm": 98.0,
        "minPriceM": 12.2,
        "maxPriceM": 13.1,
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets",
        "garden": "29-57"
      },
      {
        "type": "2 Beds Seaview Penthouse",
        "minSqm": 140.0,
        "maxSqm": 173.0,
        "minPriceM": 14.4,
        "maxPriceM": 16.2,
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "2 Beds Penthouse",
        "minSqm": 130.0,
        "maxSqm": 145.0,
        "minPriceM": 13.4,
        "maxPriceM": 14.1,
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "2 Beds Pool Seaview Penthouse",
        "minSqm": 173,
        "maxSqm": 173,
        "minPriceM": 18.5,
        "maxPriceM": 18.5,
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "3 Beds Penthouse",
        "minSqm": 168,
        "maxSqm": 168,
        "minPriceM": 14.4,
        "maxPriceM": 17.5,
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "3 Beds Seaview Penthouse",
        "minSqm": 168.0,
        "maxSqm": 203.0,
        "minPriceM": 19.9,
        "maxPriceM": 21.5,
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "3 Beds Pool Seaview Penthouse",
        "minSqm": 190,
        "maxSqm": 190,
        "minPriceM": 21.8,
        "maxPriceM": 21.8,
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      }
    ],
    "plan": "5% down payment, 5% after 3 months, rest over 10 years equal annual installments (limited offer: 5% down payment, 10% after 3 months, rest over 12 years)",
    "delivery": "Sep 2030",
    "finishing": "Fully Finished without ACs and kitchen cabinets",
    "maintenance": "10%"
  },
  "olive-oasis": {
    "slug": "olive-oasis",
    "rows": [
      {
        "type": "Water Villa 2 Beds",
        "minSqm": 125,
        "maxSqm": 125,
        "minPriceM": 17.8,
        "maxPriceM": 21.7,
        "land": "166-318",
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Water Villa 3 Beds",
        "minSqm": 142.0,
        "maxSqm": 145.6,
        "minPriceM": 19.7,
        "maxPriceM": 23.1,
        "land": "165-294",
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Townhouse 3 Beds",
        "minSqm": 174,
        "maxSqm": 174,
        "minPriceM": 24.7,
        "maxPriceM": 24.7,
        "land": "177",
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Townhouse 4 Beds",
        "minSqm": 257,
        "maxSqm": 257,
        "minPriceM": 27.8,
        "maxPriceM": 27.8,
        "land": "176-178",
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Twin House 1 Storey 4 Beds",
        "minSqm": 187,
        "maxSqm": 187,
        "minPriceM": 30.9,
        "maxPriceM": 32.2,
        "land": "411-479",
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Standalone Villa 3 Beds",
        "minSqm": 210,
        "maxSqm": 210,
        "minPriceM": 29.2,
        "maxPriceM": 30.1,
        "land": "320-339",
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Standalone 1 Storey 4 Beds",
        "minSqm": 234,
        "maxSqm": 234,
        "minPriceM": 39,
        "maxPriceM": 39,
        "land": "636",
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      },
      {
        "type": "Standalone 5 Beds",
        "minSqm": 417,
        "maxSqm": 417,
        "minPriceM": 51.3,
        "maxPriceM": 57.5,
        "land": "589",
        "delivery": "Sep 2030",
        "finishing": "Fully Finished without ACs and kitchen cabinets"
      }
    ],
    "plan": "5% down payment, 5% after 3 months, rest over 10 years equal annual installments (limited offer: 5% down payment, 10% after 3 months, rest over 12 years)",
    "delivery": "Sep 2030",
    "finishing": "Fully Finished without ACs and kitchen cabinets",
    "maintenance": "10%"
  },
  "la-vista-city": {
    "slug": "la-vista-city",
    "rows": [
      {
        "type": "Townhouse Middle Classic",
        "minSqm": 228,
        "maxSqm": 228,
        "minPriceM": 32.1,
        "maxPriceM": 32.1,
        "delivery": "Ready to move",
        "finishing": "Fully Finished",
        "plan": "10% down payment, up to 10 years",
        "note": "10-year price 32.1M, 8-year price 30.3M, cash 20.7M"
      },
      {
        "type": "Townhouse Middle Modern",
        "minSqm": 235,
        "maxSqm": 235,
        "minPriceM": 33.1,
        "maxPriceM": 33.1,
        "delivery": "Ready to move",
        "finishing": "Fully Finished",
        "plan": "10% down payment, up to 10 years",
        "note": "10-year price 33.1M, 8-year price 31.3M, cash 21.4M"
      },
      {
        "type": "Townhouse Corner Classic",
        "minSqm": 253,
        "maxSqm": 253,
        "minPriceM": 36.4,
        "maxPriceM": 36.4,
        "delivery": "Ready to move",
        "finishing": "Fully Finished",
        "plan": "10% down payment, up to 10 years",
        "note": "10-year price 36.4M, 8-year price 34.3M, cash 23.4M"
      },
      {
        "type": "Twin House Classic",
        "minSqm": 275,
        "maxSqm": 275,
        "minPriceM": 39.4,
        "maxPriceM": 39.4,
        "delivery": "Ready to move",
        "finishing": "Fully Finished",
        "plan": "10% down payment, up to 10 years",
        "note": "10-year price 39.4M, 8-year price 37.2M, cash 25.4M"
      },
      {
        "type": "Twin House Modern",
        "minSqm": 283,
        "maxSqm": 283,
        "minPriceM": 40.5,
        "maxPriceM": 40.5,
        "delivery": "Ready to move",
        "finishing": "Fully Finished",
        "plan": "10% down payment, up to 10 years",
        "note": "10-year price 40.5M, 8-year price 38.2M, cash 26.1M"
      },
      {
        "type": "Villa A Classic",
        "minSqm": 303,
        "maxSqm": 303,
        "minPriceM": 45.5,
        "maxPriceM": 45.5,
        "delivery": "Ready to move",
        "finishing": "Fully Finished",
        "plan": "10% down payment, 10% after 3 months, 8 years",
        "note": "8-year price 45.5M, cash 31.1M"
      },
      {
        "type": "Villa A Modern",
        "minSqm": 312,
        "maxSqm": 312,
        "minPriceM": 46.8,
        "maxPriceM": 46.8,
        "delivery": "Ready to move",
        "finishing": "Fully Finished",
        "plan": "10% down payment, 10% after 3 months, 8 years",
        "note": "8-year price 46.8M, cash 32M"
      },
      {
        "type": "Villa B Modern",
        "minSqm": 347,
        "maxSqm": 347,
        "minPriceM": 52.1,
        "maxPriceM": 52.1,
        "delivery": "Ready to move",
        "finishing": "Fully Finished",
        "plan": "10% down payment, 10% after 3 months, 8 years",
        "note": "8-year price 52.1M, cash 35.6M"
      },
      {
        "type": "Villa C2 Modern",
        "minSqm": 432,
        "maxSqm": 432,
        "minPriceM": 64.8,
        "maxPriceM": 64.8,
        "delivery": "Ready to move",
        "finishing": "Fully Finished",
        "plan": "10% down payment, 10% after 3 months, 8 years",
        "note": "8-year price 64.8M, cash 44.3M"
      },
      {
        "type": "Villa C1 Classic",
        "minSqm": 450,
        "maxSqm": 450,
        "minPriceM": 67.5,
        "maxPriceM": 67.5,
        "delivery": "Ready to move",
        "finishing": "Fully Finished",
        "plan": "10% down payment, 10% after 3 months, 8 years",
        "note": "8-year price 67.5M, cash 46.2M"
      }
    ],
    "plan": "Townhouses and twin houses: 10% down payment, up to 10 years. Standalone villas: 10% down payment, 10% after 3 months, 8 years",
    "delivery": "Ready to move",
    "finishing": "Fully Finished",
    "note": "Price shown per row is the 10-year plan price for townhouses and twin houses, and the 8-year plan price for villas; the other plan prices and the cash price are in each row note. Special cash discounts: 35% on townhouses and twin houses, 31.5% on standalone villas."
  },
  "kasakoun": {
    "slug": "kasakoun",
    "rows": [
      {
        "type": "Serviced Apartments",
        "minPriceM": 4.2,
        "maxPriceM": 4.2,
        "note": "Starting price, fully finished with central ACs"
      }
    ],
    "plan": "10% down payment over 9 years",
    "delivery": "4 years",
    "finishing": "Fully Finished with central ACs",
    "note": "Hotel-serviced residences managed by Prime Hospitality. G+5 hotel building, 40 units per floor. Cash discount 30%. Inside Carnelia, Ain Sokhna; the map pin is approximate and delivery year 2030 is calculated from the 4-year delivery, not stated."
  }
};

export function getTypePricing(slug: string): TypePricing | undefined {
  return typePricingBySlug[slug];
}

/** Lowest price (EGP millions) among rows that are not sold out. */
export function typePricingStartingPrice(slug: string): number | undefined {
  const t = typePricingBySlug[slug];
  if (!t) return undefined;
  const prices = t.rows
    .filter((r) => !r.soldOut && typeof r.minPriceM === "number" && r.minPriceM > 0)
    .map((r) => r.minPriceM as number);
  return prices.length ? Math.round(Math.min(...prices) * 100) / 100 : undefined;
}
