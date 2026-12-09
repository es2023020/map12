import { describe, it, expect } from "vitest";
import { priceSlot } from "@/lib/price-slot";

// A sold-out project keeps its price. When there is no price, the slot says
// "Price on request" instead of repeating the Sold out badge.
describe("the card price slot", () => {
  it("shows a sold-out project's price rather than a second badge", () => {
    expect(priceSlot({ soldOut: true, priceFrom: 12 })).toEqual({
      label: "Starting From",
      onRequest: false,
    });
  });

  it("says price on request when a sold-out project has no price", () => {
    expect(priceSlot({ soldOut: true, priceFrom: 0 })).toEqual({
      label: "Availability",
      onRequest: true,
    });
    expect(priceSlot({ soldOut: true }).onRequest).toBe(true);
  });

  it("keeps a normal project's price", () => {
    expect(priceSlot({ priceFrom: 5.5 })).toEqual({ label: "Starting From", onRequest: false });
  });

  it("prefers the per m² price when that is what is known", () => {
    expect(priceSlot({ priceFrom: 220, priceFromPerSqm: 220 })).toEqual({
      label: "Price per m²",
      onRequest: false,
    });
  });
});
