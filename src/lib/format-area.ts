// Areas come off the sheets with full float noise ("131.1569926"). One rounding
// rule for every place an area is printed, the way prices go through one formatter.
export function formatArea(sqm?: number | null): string {
  if (typeof sqm !== "number" || !Number.isFinite(sqm) || sqm <= 0) return "";
  const rounded = Math.round(sqm * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}
