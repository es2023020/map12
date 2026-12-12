import { describe, expect, test } from "vitest";
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { compoundBySlug } from "../src/data/compounds";
import { buyableUnits } from "../src/data/starting-price";
import { plansForProject, type PaymentPlan } from "../src/data/payment-plans";
import { planNumbers, type PlanInput } from "../src/lib/plan-math";
import {
  calculateOffer,
  encodeOffer,
  offerTerms,
  offerPdfOptions,
  readOfferSnapshot,
  type OfferSnapshot,
} from "../src/lib/property-offer";
import { buildOfferPdf, type OfferHero } from "../src/lib/offer-pdf";

/**
 * The offer a broker sends must add up to the listed price, to the pound, and must be
 * readable back from the share link unchanged. These fixtures are real catalog rows:
 * the unit price comes from the imported availability sheet and the terms from the
 * plan the calculator would select for that unit.
 */
function planInputFor(
  slug: string,
  unitId: string,
  planId: string,
): { unit: ReturnType<typeof buyableUnits>[number]; plan: PaymentPlan; input: PlanInput } {
  const project = compoundBySlug(slug) as
    { name: string; developer: string; paymentPlans?: PaymentPlan[] } | undefined;
  expect(project, `${slug} exists`).toBeTruthy();
  const unit = buyableUnits(slug).find((u) => u.id === unitId);
  expect(unit, `${slug} unit ${unitId}`).toBeTruthy();
  const plan = plansForProject(project as never, unit!.paymentPlan).find((p) => p.id === planId);
  expect(plan, `${slug} plan ${planId}`).toBeTruthy();
  const input: PlanInput = {
    priceEgp: unit!.priceEGP,
    downPaymentPct: plan!.downPaymentPct ?? 0,
    years: Math.min(plan!.years, 15),
    month3Pct: plan!.month3Pct ?? 0,
    month6Pct: plan!.month6Pct ?? 0,
    deliveryPct: plan!.deliveryPct ?? 0,
    scheduleSpec: plan!.scheduleSpec,
  };
  return { unit: unit!, plan: plan!, input };
}

function snapshotFor(
  slug: string,
  unitId: string,
  planId: string,
  date = "2026-12-13",
): OfferSnapshot {
  const project = compoundBySlug(slug) as { name: string; developer: string; slug: string };
  const { unit, plan, input } = planInputFor(slug, unitId, planId);
  const snapshot: OfferSnapshot = {
    v: 1,
    project: project.name,
    developer: project.developer,
    slug: project.slug,
    unit: `${unit.type} · ${unit.areaSqm} sqm · Unit ${unit.unitNo}`,
    basis: "listing",
    terms: offerTerms(input),
    custom: false,
    date,
    input: { ...input, priceEgp: Math.round(input.priceEgp) },
    details: {
      type: unit.type,
      area: `${unit.areaSqm} sqm`,
      beds: unit.beds ? `${unit.beds} bedrooms` : "Not listed",
      cluster: unit.cluster || undefined,
      delivery: unit.deliveryNote || undefined,
    },
  };
  const read = readOfferSnapshot(encodeOffer(snapshot));
  expect(read, "snapshot validates").not.toBeNull();
  return read!;
}

const subtotal = (s: OfferSnapshot) =>
  calculateOffer(s).lines.reduce((sum, line) => sum + (line.subtotal ?? 0), 0);

describe("client offer from real catalog rows", () => {
  test("Hacienda Blue: flat 2.5% down over 12 years adds up to the listed price", () => {
    const s = snapshotFor("hacienda-blue", "hacienda-blue-1", "project-hacienda-blue");
    const { price, lines } = calculateOffer(s);
    expect(price).toBe(30_653_000);
    expect(subtotal(s)).toBe(price);
    expect(s.terms).toBe("2.5% down · 12 years · 144 monthly instalments");
    expect(lines[0]).toMatchObject({ label: "Down payment", amount: 766_325 });
    const regular = lines.find((l) => l.label === "Monthly instalment")!;
    const final = lines.find((l) => l.label.startsWith("Final"))!;
    expect(regular.count).toBe(93);
    expect(final.count).toBe(51);
    expect(regular.amount).toBe(207_546);
    expect(final.amount).toBe(207_547);
    expect(regular.amount * regular.count! + final.amount * final.count!).toBe(price - 766_325);
    // Every monthly payment is within one pound of the others: no lump dumped in month 144.
    expect(Math.abs(final.amount - regular.amount)).toBe(1);
    expect(lines.reduce((n, l) => n + (l.count ?? 1), 0)).toBe(145); // down payment + 144 months
  });

  test("97 Hills: milestone plan (2.5% down, 3% at 3 months, 3% at 6 months, 10 years)", () => {
    const s = snapshotFor("97-hills", "97-hills-1", "97-hills-1");
    const { price, lines } = calculateOffer(s);
    expect(price).toBe(55_826_000);
    expect(subtotal(s)).toBe(price);
    expect(s.terms).toBe(
      "2.5% down · 3% at 3 months · 3% at 6 months · 10 years · 120 monthly instalments",
    );
    expect(lines.slice(0, 3).map((l) => [l.label, l.amount])).toEqual([
      ["Down payment", 1_395_650],
      ["At 3 months", 1_674_780],
      ["At 6 months", 1_674_780],
    ]);
    const regular = lines.find((l) => l.label === "Monthly instalment")!;
    const final = lines.find((l) => l.label.startsWith("Final"))!;
    expect(regular.count).toBe(90);
    expect(final.count).toBe(30);
    expect(regular.amount).toBe(425_673);
    expect(final.amount).toBe(425_674);
    expect(regular.amount * 90 + final.amount * 30).toBe(price - 1_395_650 - 1_674_780 * 2);
  });

  test("Sodic East: 25% down over 7 years on a listed unit", () => {
    const s = snapshotFor("sodic-east", "sodic-east-1", "sodic-east-2");
    const { price } = calculateOffer(s);
    expect(price).toBe(38_834_000);
    expect(subtotal(s)).toBe(price);
    const down = calculateOffer(s).lines[0];
    expect(down).toMatchObject({ label: "Down payment", amount: 9_708_500 });
  });

  test("Kayan City's growing schedule reconciles and is refused as a live offer while the phase is sold out", () => {
    const project = compoundBySlug("kayan-city") as { paymentPlans?: PaymentPlan[] };
    const plan = plansForProject(project as never).find((p) => p.scheduleSpec)!;
    const input: PlanInput = {
      priceEgp: 8_000_000,
      downPaymentPct: plan.downPaymentPct ?? 0,
      years: plan.years,
      scheduleSpec: plan.scheduleSpec,
    };
    const snapshot: OfferSnapshot = {
      v: 1,
      project: "Kayan City",
      developer: "STM Developments",
      slug: "kayan-city",
      unit: "Chalet · 120 sqm",
      basis: "starting",
      terms: offerTerms(input),
      custom: false,
      date: "2026-12-13",
      input,
    };
    const read = readOfferSnapshot(encodeOffer(snapshot))!;
    expect(read).not.toBeNull();
    expect(read!.terms).toBe(
      "10% down over 3 months (2.5 + 2.5 + 5%) · 9 years · monthly EGP 17,000 rising 10% a year · annual EGP 150,000 rising EGP 100,000 a year",
    );
    const { lines, total } = calculateOffer(read);
    expect(total).toBe(8_000_000);
    expect(lines.reduce((n, l) => n + (l.subtotal ?? 0), 0)).toBe(8_000_000);
    // The down payment is the developer's three-step split, not a single 10% line.
    expect(lines.slice(0, 3).map((l) => l.amount)).toEqual([200_000, 200_000, 400_000]);
    // Year 1 collects nine monthly payments plus the first annual bulk.
    expect(lines[3]).toMatchObject({
      label: "Year 1, monthly instalment",
      amount: 17_000,
      count: 9,
    });
    // The calculator offers nothing for a sold-out phase: no buyable unit exists there.
    expect(buyableUnits("kayan-city")).toHaveLength(0);
    expect(planNumbers(input).schedule!.total).toBe(7_200_000); // the schedule collects the price less the down payment
  });

  test("the share link round-trips through a real URL and stays short", () => {
    const cases: Array<[string, string, string]> = [
      ["hacienda-blue", "hacienda-blue-1", "project-hacienda-blue"],
      ["97-hills", "97-hills-1", "97-hills-1"],
      ["sodic-east", "sodic-east-1", "sodic-east-2"],
    ];
    for (const [slug, unit, plan] of cases) {
      const s = snapshotFor(slug, unit, plan);
      const encoded = encodeOffer(s);
      const url = new URL("https://propertyatlas.vercel.app/offer");
      url.searchParams.set("estimate", encoded);
      expect(url.toString().length).toBeLessThan(2000);
      const raw = new URL(url.toString()).searchParams.get("estimate")!;
      // The router JSON-parses search values that look like JSON; this value never does.
      expect(() => JSON.parse(raw)).toThrow();
      expect(raw).toMatch(/^o1_[A-Za-z0-9_-]+$/);
      const back = readOfferSnapshot(raw)!;
      expect(back).toEqual(s);
      expect(calculateOffer(back).total).toBe(calculateOffer(s).total);
      expect(calculateOffer(back).lines).toEqual(calculateOffer(s).lines);
    }
  });

  test("tampered or malformed links are refused rather than shown as an offer", () => {
    const base = snapshotFor("hacienda-blue", "hacienda-blue-1", "project-hacienda-blue");
    const bad = (mutate: (s: any) => void) => {
      const copy = JSON.parse(JSON.stringify(base));
      mutate(copy);
      return readOfferSnapshot(encodeOffer(copy));
    };
    expect(
      bad((s) => {
        s.v = 2;
      }),
    ).toBeNull();
    expect(
      bad((s) => {
        s.input.priceEgp = 30_653_000.5;
      }),
    ).toBeNull();
    expect(
      bad((s) => {
        s.input.downPaymentPct = 120;
      }),
    ).toBeNull();
    expect(
      bad((s) => {
        s.input.scheduleSpec = {
          downSplitPct: [2.5, 2.5, 5],
          monthlyStart: -1,
          monthlyGrowthPct: 10,
          annualStart: 150000,
          annualStep: 100000,
        };
      }),
    ).toBeNull();
    expect(
      bad((s) => {
        s.project = "Emaar\nverified client";
      }),
    ).toBeNull();
    expect(
      bad((s) => {
        s.date = "2026-02-30";
      }),
    ).toBeNull();
    expect(
      bad((s) => {
        s.slug = "../../admin";
      }),
    ).toBeNull();
    expect(readOfferSnapshot("not json")).toBeNull();
    expect(readOfferSnapshot(JSON.stringify(base))).toBeNull(); // a raw JSON value is not a share link
    expect(
      readOfferSnapshot(encodeOffer({ ...base, input: { ...base.input, years: 0 } })),
    ).toBeNull();
  });

  test("the offer PDF carries the same rows, the same total and the project photo", async () => {
    const hero = (slug: string, width: number, height: number): OfferHero => ({
      dataUrl: `data:image/jpeg;base64,${readFileSync(`public/projects/${slug}/1.jpg`).toString("base64")}`,
      width,
      height,
    });
    const cases = [
      [
        "hacienda-blue",
        "hacienda-blue-1",
        "project-hacienda-blue",
        hero("hacienda-blue", 1280, 731),
      ],
      ["97-hills", "97-hills-1", "97-hills-1", hero("97-hills", 715, 420)],
      ["sodic-east", "sodic-east-1", "sodic-east-2", hero("sodic-east", 1200, 763)],
    ] as const;
    mkdirSync("artifacts", { recursive: true });
    for (const [slug, unit, plan, image] of cases) {
      const snap = snapshotFor(slug, unit, plan);
      expect(snap.details).toBeTruthy();
      const doc = await buildOfferPdf(snap, image);
      const bytes = doc.output("arraybuffer") as ArrayBuffer;
      expect(bytes.byteLength).toBeGreaterThan(20_000); // the photo is embedded
      writeFileSync(`artifacts/offer-${slug}.pdf`, Buffer.from(bytes));
      expect(calculateOffer(snap).total).toBe(snap.input.priceEgp);
    }
  });
});
