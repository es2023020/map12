// A ready project must never read as off-plan. The row's own words come first, the
// project's record fills in when the row says nothing, and only a project with no
// record at all is "schedule pending".
import { describe, expect, it } from "vitest";
import { formatDeliveryStatus, hasOffPlanUnits, isReadyToMove } from "@/lib/delivery";

describe("delivery label precedence", () => {
  it("keeps a ready project ready when a row's note says nothing about delivery", () => {
    expect(formatDeliveryStatus("Upon contract", 2026, "RTM").label).toBe("RTM (Immediate Delivery)");
    expect(formatDeliveryStatus("TBA", 2026, "RTM").label).toBe("RTM (Immediate Delivery)");
    expect(formatDeliveryStatus(undefined, 2026, "RTM").label).toBe("RTM (Immediate Delivery)");
  });

  it("lets a row's own later date win over a ready project", () => {
    expect(formatDeliveryStatus("2029", 2026, "RTM").label).toBe("Off-Plan (In 3 Years / 2029)");
    expect(formatDeliveryStatus("1.5 Years", 2026, "RTM").label).toBe("Off-Plan (In 1.5 Years / 2028)");
    expect(isReadyToMove(2026, "2029", "RTM")).toBe(false);
  });

  it("keeps a ready row ready inside an off-plan project", () => {
    expect(formatDeliveryStatus("Ready to move", 2028, "Off-Plan").label).toBe("RTM (Immediate Delivery)");
    expect(isReadyToMove(2028, "Ready to move", "Off-Plan")).toBe(true);
  });

  it("reads a ready project's status even when an old listing year is later", () => {
    expect(formatDeliveryStatus(undefined, 2027, "RTM").label).toBe("RTM (Immediate Delivery)");
    expect(hasOffPlanUnits({ status: "RTM", deliveryYear: 2027 })).toBe(false);
  });

  it("still says off-plan when the project's own record is off-plan", () => {
    expect(formatDeliveryStatus(undefined, 2028, "Off-Plan").label).toBe("Off-Plan (In 2 Years / 2028)");
    expect(formatDeliveryStatus(undefined, 2027, undefined).label).toBe("Off-Plan (In 1 Year / 2027)");
  });

  it("keeps a delivered project delivered, and names an unknown one as pending", () => {
    expect(formatDeliveryStatus(undefined, 2024, "RTM").label).toBe("Delivered (Handed Over)");
    expect(formatDeliveryStatus(undefined, undefined, undefined).label).toBe("Off-Plan (Schedule Pending)");
    expect(formatDeliveryStatus("Upon contract", undefined, undefined).label).toBe(
      "Off-Plan (Schedule Pending)"
    );
  });
});
