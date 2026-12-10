import { describe, it, expect } from "vitest";
import { compounds } from "@/data/compounds";
import { destinations, destinationLocationString } from "@/data/destinations";
import { destinationCount } from "@/lib/atlas-counts";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

describe("Assiut destination", () => {
  it("exists once, in Upper Egypt, with a governorate in its address", () => {
    const all = destinations.filter((d) => d.slug === "assiut");
    expect(all).toHaveLength(1);
    const a = all[0];
    expect(a.name).toBe("Assiut");
    expect(a.region).toBe("other");
    // Upper Egypt groups with the other "other" region entry, not with Cairo or the coast.
    expect(destinations.filter((d) => d.region === "other").map((d) => d.slug).sort()).toEqual([
      "alexandria",
      "assiut",
      "fayoum",
    ]);
    expect(destinationLocationString("assiut")).toBe("Assiut, Assiut Governorate, Egypt");
  });

  it("describes its own drive from Cairo instead of the city template", () => {
    const a = destinations.find((d) => d.slug === "assiut")!;
    expect(a.cairoAccess).toBeTruthy();
    expect(a.cairoAccess).toContain("375 km");
    // The templated line for a non-coast destination claims 20-30 minutes from Cairo.
    expect(a.cairoAccess).not.toMatch(/20-30 minutes/);
    const route = readFileSync(
      fileURLToPath(new URL("../src/routes/destinations.$slug.tsx", import.meta.url)),
      "utf8",
    );
    expect(route).toContain("a.cairoAccess");
  });

  it("counts as one destination everywhere the site prints the number", () => {
    expect(destinationCount).toBe(destinations.length);
    expect(destinationCount).toBe(27);
  });

  it("holds Zahw Assiut at its own pin, moved off New Cairo", () => {
    const zahw = compounds.find((c) => c.slug === "zahw-assuit");
    expect(zahw).toBeTruthy();
    expect(zahw!.destination).toBe("assiut");
    // The pin was already right; only the destination changed.
    expect(zahw!.lat).toBeCloseTo(27.079604, 5);
    expect(zahw!.lng).toBeCloseTo(31.065418, 5);
    expect(compounds.filter((c) => c.destination === "new-cairo").map((c) => c.slug)).not.toContain(
      "zahw-assuit",
    );
  });
});
