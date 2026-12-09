// Kayan City (STM) is its own project, not the unrelated "Kayan" building by badreldin.
// Its first phase, Evora Greens, is sold out: the prices stay beside the badge, the project
// is ready to move, and no payment plan is stated while Sayed's plan is still outstanding.
import { describe, expect, it } from "vitest";
import { availabilityFull } from "@/data/availability-full";
import { compoundBySlug } from "@/data/compounds";
import { getTypePricing } from "@/data/type-pricing.generated";
import { formatDeliveryStatus } from "@/lib/delivery";

const kayanCity = compoundBySlug("kayan-city")!;
const kayanBuilding = compoundBySlug("kayan")!;
const evoraGreens = availabilityFull
  .find((a) => a.slug === "kayan-city")!
  .breakdown.filter((r) => r.cluster === "Evora Greens");

describe("Kayan City", () => {
  it("is its own project, not the Kayan building by badreldin", () => {
    expect(kayanCity).toBeTruthy();
    // The registry presents the developer as "Badreldin"; the stored row says "badreldin".
    // The building itself is untouched by this patch, which is the point of the assertion.
    expect(kayanBuilding.developer.toLowerCase()).toBe("badreldin");
    expect(kayanCity.developer).toBe("STM Developments");
    expect(kayanCity.slug).not.toBe(kayanBuilding.slug);
  });

  it("keeps the sold-out first phase and its two starting prices", () => {
    expect(evoraGreens.length).toBe(2);
    expect(evoraGreens.every((r) => r.soldOut)).toBe(true);
    expect(evoraGreens.map((r) => r.minPriceM).sort((a, b) => a - b)).toEqual([6.9, 8]);
    expect(evoraGreens.map((r) => r.minSqm).sort((a, b) => a - b)).toEqual([133, 142]);
  });

  it("never shows its sold-out price without the badge beside it", () => {
    // Every priced type in the project is sold out, so the from-price is a sold-out price.
    // A card that prints "Starting From 6.9M" with no badge reads as something available.
    expect(kayanCity.soldOut).toBe(true);
    expect(kayanCity.soldOutNote).toBe("Sold out");
  });

  it("is ready to move, so its phase never reads off-plan", () => {
    const delivery = formatDeliveryStatus("Ready to Move", kayanCity.deliveryYear, kayanCity.status);
    expect(delivery.category).toBe("rtm");
    expect(delivery.label).not.toMatch(/off-plan/i);
  });

  it("states his plan on the project and keeps it off the sold-out unit rows", () => {
    // The plan arrived on 9 Dec 2026. It belongs to the project; Evora Greens is sold out,
    // so no unit row carries a plan of its own.
    const pricing = getTypePricing("kayan-city")!;
    expect(pricing.rows.every((r) => !r.plan)).toBe(true);
    expect(kayanCity.paymentPlan).toMatch(/10% down over 3 months/);
    expect(kayanCity.paymentPlans?.[0]?.scheduleSpec?.monthlyStart).toBe(17000);
  });
});
