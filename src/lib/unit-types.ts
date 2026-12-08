// One spelling per unit type, so the filter does not offer "Beach House" and
// "Beach Houses" as two different things.
const CANON: Record<string, string> = {
  "beach houses": "Beach House",
  "beach house": "Beach House",
  clinics: "Clinic",
  clinic: "Clinic",
  apartments: "Apartment",
  "twin houses": "Twin House",
  "town houses": "Townhouse",
  townhouses: "Townhouse",
  "standalone villas": "Standalone Villa",
  chalets: "Chalet",
  studios: "Studio",
  offices: "Office",
  "admin offices": "Office",
  duplexes: "Duplex",
};

// Type codes the sheets append to a type name: "Twin House A", "Villa 2A", "Townhouse B1".
const TYPE_CODE = /\s+(?:[A-Z]{1,2}\d{0,2}|\d{1,2}[A-Z]{1,2})$/;

export function canonicalUnitType(type?: string): string {
  if (!type) return "";
  const trimmed = type.trim();
  const base = trimmed.replace(TYPE_CODE, "").trim() || trimmed;
  return CANON[base.toLowerCase()] ?? base;
}
