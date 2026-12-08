// A guard for text that comes from the developer sheets: a price must never reach
// the page inside a quoted sentence. The data is already cleaned, so this only
// matters for stale copies (an admin-edited project, a cached record).
const PRICE = /(?:EGP|L\.E\.?)\s?[\d.,]+\s?[MK]?(?:\s?\/\s?m²)?/i;

export function stripPriceClauses(text?: string | null): string {
  if (!text) return "";
  if (!PRICE.test(text)) return text;
  return text
    .split(/(?<=[.;])\s+/)
    .map((sentence) => {
      if (!PRICE.test(sentence)) return sentence;
      const kept = sentence.split(/\s*[—–,]\s*/).filter((part) => !PRICE.test(part));
      return kept.join(", ").replace(/,\s*\./, ".");
    })
    .filter(Boolean)
    .join(" ")
    .replace(/\s{2,}/g, " ")
    .trim();
}
