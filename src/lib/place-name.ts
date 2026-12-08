// Place names for people to read. Data stores a slug ("new-cairo"), and printing
// the slug straight onto a card gave "new cairo" in the middle of a sentence.
import { destinationBySlug } from "@/data/destinations";

const SMALL_WORDS = new Set(["of", "and", "the", "el", "al", "de"]);

export function placeName(value?: string): string {
  if (!value) return "";
  const known = destinationBySlug(value);
  if (known?.name) return known.name;
  const words = value.replace(/-/g, " ").trim().split(/\s+/);
  return words
    .map((w, i) => {
      const lower = w.toLowerCase();
      if (i > 0 && SMALL_WORDS.has(lower)) return lower;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ");
}
