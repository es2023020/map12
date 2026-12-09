/** The price slot on a project card.
 *
 * A sold-out project keeps its price: what it sold for is more useful than a second
 * badge. When there is no price to show, the slot says so instead of repeating the
 * badge, so the card still reads as a priced project.
 */
export function priceSlot(facts: {
  soldOut?: boolean;
  priceFrom?: number | null;
  priceFromPerSqm?: number | null;
}): { label: "Availability" | "Starting From" | "Price per m²"; onRequest: boolean } {
  if (facts.priceFromPerSqm) return { label: "Price per m²", onRequest: false };
  if (facts.priceFrom) return { label: "Starting From", onRequest: false };
  return { label: "Availability", onRequest: true };
}
