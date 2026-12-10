import { describe, it, expect } from "vitest";
import { comparePresets, availablePresets } from "@/data/compare-presets";
import { compoundBySlug } from "@/data/compounds";

describe("comparison presets only offer projects that are on the site", () => {
  it("every preset has at least two projects that resolve", () => {
    const broken = comparePresets
      .map((p) => ({ label: p.label, missing: p.slugs.filter((s) => !compoundBySlug(s)) }))
      .filter((p) => p.missing.length > 0);
    expect(broken).toEqual([]);
    expect(comparePresets.every((p) => p.slugs.length >= 2)).toBe(true);
  });

  it("never points at Saada, which came off the site on 25 Nov 2026", () => {
    const saada = comparePresets.flatMap((p) => p.slugs).filter((s) => /saada|sa-ada/.test(s));
    expect(saada).toEqual([]);
  });

  it("still shows presets to a visitor", () => {
    expect(availablePresets().length).toBeGreaterThanOrEqual(2);
  });
});
