export function summarizeFinishing(
  rows: readonly {
    finishing?: string | null;
    units?: readonly { finishing?: string | null }[];
  }[] = [],
): string {
  const labels = new Map<string, string>();
  for (const row of rows) {
    const unitFinishes = (row.units ?? []).map((unit) => unit.finishing?.trim()).filter(Boolean);
    for (const finish of unitFinishes.length ? unitFinishes : [row.finishing?.trim()]) {
      if (!finish || /^(none|n\/a|unknown|not stated|-)$/i.test(finish)) continue;
      labels.set(finish.toLowerCase(), finish);
    }
  }
  return Array.from(labels.values()).sort().join(" · ") || "Not stated";
}
