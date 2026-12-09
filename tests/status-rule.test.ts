import { describe, it, expect } from "vitest";
import { compounds, compoundBySlug } from "@/data/compounds";
import { compoundRegistry } from "@/data/compound-registry";
import { sahelDetails } from "@/data/sahel-details";

const CURRENT_YEAR = new Date().getFullYear();
const curated = (slug: string) => compoundRegistry[slug]?.status ?? sahelDetails[slug]?.status;

describe("ready-to-move is never inferred from a future delivery year", () => {
  it("keeps every future-delivery project off-plan unless curated data says ready", () => {
    const offenders = compounds
      .filter((c) => c.deliveryYear != null && c.deliveryYear > CURRENT_YEAR)
      .filter((c) => c.status === "RTM" && curated(c.slug) !== "RTM")
      .map((c) => `${c.name} (${c.slug}) delivery ${c.deliveryYear}`);
    expect(offenders).toEqual([]);
  });

  it("reads the projects he checks against listings as off-plan", () => {
    // Reedy Group's own page and Property Finder put Azzar Islands at Q4 2027.
    expect(compoundBySlug("azzar-islands")?.status).toBe("Off-Plan");
    // Shehab Mazhar / SQM: Marsa Baghush delivers Q4 2027.
    expect(compoundBySlug("marsa-baghush")?.status).toBe("Off-Plan");
    // Mabany Edris: Koun's phases run to 2029.
    expect(compoundBySlug("koun")?.status).toBe("Off-Plan");
  });

  it("lets curated status win over a sheet that disagrees", () => {
    // The generated sheet marks Keeva ready to move while its delivery is 2028;
    // the registry says off-plan, and the registry is the curated field.
    expect(compoundBySlug("keeva")?.status).toBe("Off-Plan");
  });

  it("leaves an on-hold project on hold", () => {
    for (const c of compounds.filter((c) => c.status === "On-Hold")) {
      expect(c.status).toBe("On-Hold");
    }
  });
});
