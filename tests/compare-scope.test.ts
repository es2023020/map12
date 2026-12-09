import { describe, expect, test } from "vitest";
import {
  decodeScope,
  encodeScope,
  scopeLabel,
  scopeOptions,
  unitsInScope,
} from "../src/lib/compare-scope";

describe("compare scope", () => {
  test("a project with no sheet offers only the whole project", () => {
    const opts = scopeOptions("no-such-project-anywhere");
    expect(opts.clusters).toEqual([]);
    expect(opts.types).toEqual([]);
    expect(opts.units).toEqual([]);
    expect(unitsInScope("no-such-project-anywhere", { kind: "project", key: "" })).toEqual([]);
  });

  test("an unknown key covers nothing rather than everything", () => {
    expect(unitsInScope("ogami", { kind: "cluster", key: "no-such-phase" })).toEqual([]);
    expect(unitsInScope("ogami", { kind: "unit", key: "no-such-unit" })).toEqual([]);
  });

  test("scope round-trips through a string", () => {
    for (const scope of [
      { kind: "project" as const, key: "" },
      { kind: "cluster" as const, key: "Bloom Island" },
      { kind: "unit" as const, key: "ogami-1" },
    ]) {
      expect(decodeScope(encodeScope(scope))).toEqual(scope);
    }
    expect(decodeScope(undefined)).toEqual({ kind: "project", key: "" });
    expect(decodeScope("nonsense")).toEqual({ kind: "project", key: "" });
  });

  test("the label says what is being compared", () => {
    expect(scopeLabel({ kind: "project", key: "" }, [])).toBe("Whole project");
    expect(scopeLabel({ kind: "cluster", key: "Bloom Island" }, [])).toBe("Phase Bloom Island");
    expect(scopeLabel({ kind: "type", key: "Chalet" }, [])).toBe("Chalet units");
    expect(scopeLabel({ kind: "unit", key: "missing" }, [])).toBe("One unit");
  });
});
