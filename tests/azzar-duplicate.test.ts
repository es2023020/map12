import { describe, it, expect } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { compounds, compoundBySlug } from "@/data/compounds";
import { projectImages } from "@/data/project-images";

const root = (p: string) => fileURLToPath(new URL(`../${p}`, import.meta.url));

describe("Azzar Islands is one project", () => {
  const azzar = compounds.filter((c) => /azzar/i.test(c.name));

  it("appears once in the atlas", () => {
    expect(azzar.map((c) => c.slug)).toEqual(["azzar-islands"]);
  });

  it("carries the details the developer publishes", () => {
    const c = compoundBySlug("azzar-islands")!;
    expect(c).toBeTruthy();
    expect(c.developer).toBe("Reedy Group");
    expect(c.destination).toBe("ras-el-hekma");
    expect(c.km).toBe(182);
    expect(c.deliveryYear).toBe(2027);
    expect(c.priceFrom).toBe(17.9);
    expect(c.areaSize).toBe("100 acres");
    expect(c.unitSizes).toBe("140-345 m2");
    // The base row builder types a project from its price band, not from curated data,
    // so the villa list is the best we can assert here.
    expect(c.types.length).toBeGreaterThan(0);
  });

  it("still resolves the removed duplicate's slug, so old share links work", () => {
    const c = compoundBySlug("azzar-island");
    expect(c?.slug).toBe("azzar-islands");
  });

  it("leaves no reference to the removed slug in the data files", () => {
    const files = [
      "src/data/compounds.generated.ts",
      "src/data/compound-registry.ts",
      "src/data/project-images.ts",
      "src/data/project-locations.ts",
      "src/data/payment-plans.generated.ts",
      "src/data/brochure-map.ts",
      "src/data/media-registry.json",
      "src/data/wikimapia-locations.json",
    ];
    // compounds.ts is exempt: it carries the alias that keeps the old slug resolving.
    const offenders = files
      .filter((f) => !f.endsWith("compounds.ts"))
      .filter((f) => /"azzar-island"|'azzar-island'/.test(readFileSync(root(f), "utf8")));
    expect(offenders).toEqual([]);
  });

  it("lists only photos that are actually on disk", () => {
    const images = projectImages["azzar-islands"] ?? [];
    expect(images.length).toBeGreaterThan(0);
    const missing = images.filter((p) => !existsSync(root(`public${p}`)));
    expect(missing).toEqual([]);
  });
});
