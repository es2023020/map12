import { compoundBySlug } from "./compounds";

/**
 * Curated comparison presets. A preset only ever offers projects that are still
 * on the site: Saada was taken off on 25 Nov 2026, and a preset that points at a
 * removed slug opens with one project and a "no longer on the site" warning.
 */
export type ComparePreset = { label: string; slugs: string[] };

export const comparePresets: ComparePreset[] = [
  {
    label: "West Cairo: Nyoum October vs Creekview vs Direction White",
    slugs: ["nyoum-october", "creekview", "direction-white"],
  },
  {
    label: "North Coast: Marassi vs Solare vs Ogami",
    slugs: ["marassi", "solare", "ogami"],
  },
];

/** Presets with their slugs filtered to projects that exist, needing two to compare. */
export function availablePresets(): ComparePreset[] {
  return comparePresets
    .map((p) => ({ label: p.label, slugs: p.slugs.filter((s) => !!compoundBySlug(s)) }))
    .filter((p) => p.slugs.length >= 2);
}
