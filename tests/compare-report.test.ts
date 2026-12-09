// The matrix, the page cards, the chat summary and the PDF print the same figures for
// the same comparison. These tests pin that to the sheet itself, on the three cases the
// comparison has to get right: whole project vs whole project, a phase vs a whole
// project, and a single unit vs a single unit.
import { describe, expect, it } from "vitest";
import { buyableUnits, cheapestBuyableUnitWithArea } from "@/data/starting-price";
import { compoundBySlug } from "@/data/compounds";
import { comparePlanFor } from "@/lib/compare-plan";
import { pricePerSqmCard, scopeLabel, unitsInScope, type CompareScopeChoice } from "@/lib/compare-scope";
import { perSqmCardLines, planBasisNote, planCardLines, scopeNote } from "@/lib/compare-report";
import { compareChatSummary } from "@/lib/compare-selection";
import { formatExactPrice } from "@/lib/currency";
import { planNumbers } from "@/lib/plan-math";

const money = (v: number) => formatExactPrice(v, "EGP");

function side(slug: string, scope: CompareScopeChoice) {
  const comp = compoundBySlug(slug)!;
  const units = unitsInScope(slug, scope);
  const card = pricePerSqmCard(units);
  const label = scopeLabel(scope, buyableUnits(slug));
  const narrowed = scope.kind !== "project";
  const basisEgp = narrowed
    ? Math.min(...units.map((u) => u.priceEGP))
    : comp.priceFrom * 1_000_000;
  const basisArea = narrowed
    ? Math.min(...units.map((u) => u.areaSqm))
    : cheapestBuyableUnitWithArea(slug)?.areaSqm ?? 0;
  const plan = comparePlanFor(comp, {
    basisEgp,
    basisArea,
    basisLabel: narrowed ? "the scope's cheapest unit" : "the project's starting price",
  });
  return {
    comp,
    units,
    card,
    plan,
    label,
    perSqm: perSqmCardLines(card, money),
    planLines: planCardLines(plan, money),
    scope: scopeNote(label),
  };
}

/** What the chat summary says for one side, built the way the page builds it. */
function chatFor(s: ReturnType<typeof side>) {
  return compareChatSummary(
    [
      {
        name: s.comp.name,
        developer: s.comp.developer,
        destination: s.comp.destination.replace(/-/g, " "),
        priceText: `from ${money(s.card?.cheapestPrice ?? s.comp.priceFrom * 1_000_000)}`,
        bua: "",
        delivery: "",
        payment: s.plan?.label ?? "",
        perSqm: s.perSqm?.figure ?? "",
        monthly: s.plan && !s.plan.cash ? `${money(s.plan.monthly)}/month` : "",
        scope: s.scope,
      },
    ],
    "https://propertyatlas.info/compare?c=test",
  );
}

/** The price-per-m² block, computed straight from the sheet with no helpers. */
function sheetPerSqm(slug: string, scope: CompareScopeChoice) {
  const priced = unitsInScope(slug, scope).filter((u) => u.areaSqm > 0 && u.priceEGP > 0);
  const per = priced.map((u) => Math.round(u.priceEGP / u.areaSqm));
  const cheapest = [...priced].sort((a, b) => a.priceEGP - b.priceEGP)[0];
  return {
    figure: Math.round(cheapest.priceEGP / cheapest.areaSqm),
    lo: Math.min(...per),
    hi: Math.max(...per),
    units: per.length,
    cheapestPrice: cheapest.priceEGP,
    cheapestArea: cheapest.areaSqm,
  };
}

const ogamiCluster = buyableUnits("ogami")[0].cluster;
const ogamiUnit = buyableUnits("ogami")[0].id;
const atEastUnit = buyableUnits("at-east")[0].id;

const cases: { name: string; a: CompareScopeChoice; b: CompareScopeChoice; aSlug: string; bSlug: string }[] = [
  { name: "whole project vs whole project", aSlug: "ogami", bSlug: "badya", a: { kind: "project", key: "" }, b: { kind: "project", key: "" } },
  { name: "phase vs whole project", aSlug: "ogami", bSlug: "badya", a: { kind: "cluster", key: ogamiCluster }, b: { kind: "project", key: "" } },
  { name: "single unit vs single unit", aSlug: "ogami", bSlug: "at-east", a: { kind: "unit", key: ogamiUnit }, b: { kind: "unit", key: atEastUnit } },
];

describe("price per m² block", () => {
  it.each(cases)("$name: the card equals the sheet, and the chat prints that card", ({ aSlug, bSlug, a, b }) => {
    for (const [slug, scope] of [
      [aSlug, a],
      [bSlug, b],
    ] as const) {
      const s = side(slug, scope);
      const sheet = sheetPerSqm(slug, scope);
      expect(s.card).not.toBeNull();
      expect(s.card!.figure).toBe(sheet.figure);
      expect(s.card!.lo).toBe(sheet.lo);
      expect(s.card!.hi).toBe(sheet.hi);
      expect(s.card!.units).toBe(sheet.units);
      // The PDF card and the chat line are the same strings.
      expect(s.perSqm!.figure).toBe(`${money(sheet.figure)} / m²`);
      expect(chatFor(s)).toContain(s.perSqm!.figure);
    }
  });
});

describe("payment plans", () => {
  it.each(cases)("$name: the plan card is computed on the scope's own price", ({ aSlug, bSlug, a, b }) => {
    for (const [slug, scope] of [
      [aSlug, a],
      [bSlug, b],
    ] as const) {
      const s = side(slug, scope);
      expect(s.plan).not.toBeNull();
      const expectedBasis =
        scope.kind === "project"
          ? compoundBySlug(slug)!.priceFrom * 1_000_000
          : Math.min(...unitsInScope(slug, scope).map((u) => u.priceEGP));
      expect(s.plan!.basis).toBe(expectedBasis);

      const recomputed = planNumbers({
        priceEgp: s.plan!.basis,
        years: s.plan!.years,
        downPaymentPct: s.plan!.downPaymentPct,
        cash: s.plan!.cash,
      });
      expect(s.plan!.monthly).toBe(recomputed.monthly);

      // The PDF's plan rows carry the plan's own numbers, and the chat repeats them.
      const monthlyRow = s.planLines!.rows.find((r) => r.label === "Monthly instalment");
      expect(monthlyRow!.value).toBe(money(recomputed.monthly));
      expect(chatFor(s)).toContain(`${money(recomputed.monthly)}/month`);
    }
  });
});

describe("scope", () => {
  it("a narrowed side says what it compares, in the PDF heading and in the chat", () => {
    const phase = side("ogami", { kind: "cluster", key: ogamiCluster });
    const unit = side("ogami", { kind: "unit", key: ogamiUnit });
    const whole = side("badya", { kind: "project", key: "" });

    expect(whole.scope).toBe("");
    expect(phase.scope).toBe(`Phase ${ogamiCluster}`);
    expect(unit.scope).toMatch(/Apartment|Chalet|Villa|Townhouse|Twin|Duplex/);

    const text = chatFor(phase);
    expect(text).toContain(`Ogami — Phase ${ogamiCluster}`);
    expect(chatFor(whole)).not.toContain("—");
    expect(chatFor(unit)).toContain("Ogami — ");
  });

  it("a unit's own figures are not the project's", () => {
    const unit = side("ogami", { kind: "unit", key: ogamiUnit });
    const whole = side("ogami", { kind: "project", key: "" });
    expect(unit.card!.units).toBe(1);
    expect(unit.card!.lo).toBe(unit.card!.hi);
    // A single unit is priced on itself, not on the project's entry price.
    expect(unit.plan!.basis).not.toBe(whole.plan!.basis);
    expect(unit.plan!.basis).toBe(buyableUnits("ogami").find((u) => u.id === ogamiUnit)!.priceEGP);
  });
});

describe("not like-for-like plans", () => {
  it("says so when the two sides are computed on different unit sizes", () => {
    const phase = side("ogami", { kind: "cluster", key: ogamiCluster });
    const whole = side("badya", { kind: "project", key: "" });
    const note = planBasisNote([phase.plan!.basisArea, whole.plan!.basisArea]);
    expect(note).toBe(
      `These plans are computed on different unit sizes (${Math.round(
        Math.min(phase.plan!.basisArea, whole.plan!.basisArea),
      )} m² to ${Math.round(
        Math.max(phase.plan!.basisArea, whole.plan!.basisArea),
      )} m²), so the monthly instalments are not like-for-like.`,
    );
  });

  it("stays quiet when the sizes match, or are within 5%", () => {
    expect(planBasisNote([100, 100])).toBeNull();
    expect(planBasisNote([100, 104])).toBeNull();
    expect(planBasisNote([100])).toBeNull();
    expect(planBasisNote([0, 0])).toBeNull();
  });

  it("the page and the PDF get the same sentence from one function", () => {
    const areas = [63, 58];
    expect(planBasisNote(areas)).toContain("58 m² to 63 m²");
    expect(planBasisNote(areas)).toContain("not like-for-like");
  });
});
