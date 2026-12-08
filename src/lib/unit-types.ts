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

export function canonicalUnitType(type?: string): string {
  if (!type) return "";
  const trimmed = type.trim();
  return CANON[trimmed.toLowerCase()] ?? trimmed;
}
