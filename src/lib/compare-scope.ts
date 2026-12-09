// The levels a comparison can be made at: the whole project, one phase, one unit type,
// or a single unit. One place decides what each level means, so the matrix, the plan
// cards and the share link all describe the same thing.
import { buyableUnits, type BuyableUnit } from "@/data/starting-price";

export type ScopeKind = "project" | "cluster" | "type" | "unit";

export interface CompareScopeChoice {
  kind: ScopeKind;
  /** Empty for the whole project, the cluster name, the unit type, or the unit id. */
  key: string;
}

export interface ScopeOptions {
  clusters: string[];
  types: string[];
  units: BuyableUnit[];
}

/** What this project can be compared at, from its own sheet. Nothing is invented: a
 *  project with no sheet offers only the whole project. */
export function scopeOptions(slug: string): ScopeOptions {
  const units = buyableUnits(slug);
  const clusters = [...new Set(units.map((u) => u.cluster).filter(Boolean))].sort();
  const types = [...new Set(units.map((u) => u.type).filter(Boolean))].sort();
  return { clusters, types, units };
}

/** The units a chosen scope covers. An unknown key covers nothing rather than everything. */
export function unitsInScope(slug: string, scope: CompareScopeChoice): BuyableUnit[] {
  const units = buyableUnits(slug);
  if (scope.kind === "project") return units;
  if (scope.kind === "cluster") return units.filter((u) => u.cluster === scope.key);
  if (scope.kind === "type") return units.filter((u) => u.type === scope.key);
  if (scope.kind === "unit") return units.filter((u) => u.id === scope.key);
  return [];
}

/** How the scope reads at the top of the page and in the share link. */
export function scopeLabel(scope: CompareScopeChoice, units: BuyableUnit[]): string {
  if (scope.kind === "project") return "Whole project";
  if (scope.kind === "cluster") return `Phase ${scope.key}`;
  if (scope.kind === "type") return `${scope.key} units`;
  const unit = units.find((u) => u.id === scope.key);
  if (!unit) return "One unit";
  const bed = unit.beds ? `${unit.beds} bed ` : "";
  const area = unit.areaSqm ? `${Math.round(unit.areaSqm)} m²` : "";
  return `${bed}${unit.type || "unit"}${area ? `, ${area}` : ""}`.trim();
}

/** "project|", "cluster|Bloom Island", "type|Chalet", "unit|<id>" */
export function encodeScope(scope: CompareScopeChoice): string {
  return `${scope.kind}|${scope.key}`;
}

export function decodeScope(raw: string | undefined): CompareScopeChoice {
  if (!raw) return { kind: "project", key: "" };
  const [kind, ...rest] = raw.split("|");
  const key = rest.join("|");
  if (kind === "cluster" || kind === "type" || kind === "unit") {
    return key ? { kind, key } : { kind: "project", key: "" };
  }
  return { kind: "project", key: "" };
}
