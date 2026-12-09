import { describe, it, expect } from "vitest";
import { compoundBySlug } from "@/data/compounds";
import { compoundRegistry } from "@/data/compound-registry";
import { deliveryDateFor, readyWindowEnd, statusFromDelivery } from "@/lib/status";

// The owner's rule, given on 9 December 2026: a delivery counts as ready to move
// if it is already delivered, or if it lands between today and nine months out.
// On that date the window ran to 9 September 2027.
const TODAY = new Date("2026-12-09T12:00:00Z");

describe("the nine month ready window", () => {
  it("ends nine months out", () => {
    expect(readyWindowEnd(TODAY).toISOString().slice(0, 10)).toBe("2027-09-09");
  });

  it("reads a delivery on the last day of the window as ready", () => {
    expect(statusFromDelivery({ deliveryDate: "2027-09-09" }, TODAY)).toBe("RTM");
  });

  it("reads a delivery one day past the window as off-plan", () => {
    expect(statusFromDelivery({ deliveryDate: "2027-09-10" }, TODAY)).toBe("Off-Plan");
  });

  it("reads anything already delivered as ready", () => {
    expect(statusFromDelivery({ deliveryDate: "2024-03-01" }, TODAY)).toBe("RTM");
    expect(statusFromDelivery({ deliveryYear: 2015 }, TODAY)).toBe("RTM");
  });

  it("takes a year-only delivery as mid-year, so 2027 is in and 2028 is out", () => {
    expect(deliveryDateFor({ deliveryYear: 2027 })?.toISOString().slice(0, 10)).toBe("2027-06-30");
    expect(statusFromDelivery({ deliveryYear: 2027 }, TODAY)).toBe("RTM");
    expect(statusFromDelivery({ deliveryYear: 2028 }, TODAY)).toBe("Off-Plan");
  });

  it("prefers a known date over the year", () => {
    // Q4 2027 starts no earlier than 1 October, which is past 9 September.
    expect(statusFromDelivery({ deliveryYear: 2027, deliveryDate: "2027-10-01" }, TODAY)).toBe(
      "Off-Plan",
    );
  });

  it("says off-plan when nothing is known", () => {
    expect(statusFromDelivery({}, TODAY)).toBe("Off-Plan");
  });
});

describe("the window as the app applies it", () => {
  it("keeps the quarter-dated 2027 projects off-plan", () => {
    // Reedy Group and Property Finder put Azzar Islands at Q4 2027;
    // West Capital puts Marsa Baghush at Q4 2027.
    expect(compoundRegistry["azzar-islands"]?.deliveryDate).toBe("2027-10-01");
    expect(compoundRegistry["marsa-baghush"]?.deliveryDate).toBe("2027-10-01");
    expect(compoundBySlug("azzar-islands")?.status).toBe("Off-Plan");
    expect(compoundBySlug("marsa-baghush")?.status).toBe("Off-Plan");
  });

  it("keeps 2028 and 2029 projects off-plan", () => {
    expect(compoundBySlug("koun")?.status).toBe("Off-Plan");
    // The generated sheet marks Keeva ready to move while its delivery is 2028;
    // the registry is the curated field and it is not.
    expect(compoundBySlug("keeva")?.status).toBe("Off-Plan");
  });

  it("reads a 2027 delivery as ready", () => {
    expect(compoundBySlug("trio")?.status).toBe("RTM");
    expect(compoundBySlug("kayan-city")?.status).toBe("RTM");
  });

  it("keeps a curated on-hold on hold", () => {
    expect(compoundBySlug("the-crest")?.status).toBe("On-Hold");
  });

  it("shows Eastown as sold out rather than on hold", () => {
    const eastown = compoundBySlug("eastown");
    expect(eastown?.soldOut).toBe(true);
    expect(eastown?.status).not.toBe("On-Hold");
  });
});
