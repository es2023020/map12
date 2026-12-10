import { describe, it, expect } from "vitest";
import { compoundRegistry } from "@/data/compound-registry";
import { compounds } from "@/data/compounds";
import { destinations } from "@/data/destinations";

const R = 6371;
function km(a: [number, number], b: [number, number]) {
  const dLat = ((b[0] - a[0]) * Math.PI) / 180;
  const dLng = ((b[1] - a[1]) * Math.PI) / 180;
  const la1 = (a[0] * Math.PI) / 180;
  const la2 = (b[0] * Math.PI) / 180;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

describe("Mountain View Crystal", () => {
  it("is on the Sidi Abdelrahman coast, not Ain Sokhna", () => {
    const reg = (compoundRegistry as any)["mountain-view-crystal"];
    expect(reg.destination).toBe("sidi-abdelrahman");
    // The pasted coordinate was in Sheikh Zayed; it is gone so the area rule places the pin.
    expect(reg.lat).toBeUndefined();
    expect(reg.lng).toBeUndefined();
  });

  it("lands inside its own destination after the area rule places it", () => {
    const c = compounds.find((x) => x.slug === "mountain-view-crystal")!;
    const centre = (destinations.find((d) => d.slug === "sidi-abdelrahman") as any).center as [
      number,
      number,
    ];
    expect(km([c.lat, c.lng], centre)).toBeLessThan(25);
  });
});
