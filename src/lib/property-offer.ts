import { planNumbers, type PlanInput } from "./plan-math";
import type { ComparePdfOptions } from "./compare-pdf";

export type OfferSnapshot = {
  v: 1;
  project: string;
  developer: string;
  slug: string;
  unit: string;
  basis: "listing" | "starting";
  terms: string;
  custom: boolean;
  date: string;
  input: PlanInput;
};

type OfferLine = { label: string; amount: number; count?: number; subtotal?: number };
const money = (amount: number) =>
  `EGP ${amount.toLocaleString("en-GB", { maximumFractionDigits: 0 })}`;
export { money as offerMoney };

export function calculateOffer(snapshot: OfferSnapshot) {
  const input = snapshot.input;
  const price = input.priceEgp;
  const numbers = planNumbers(input);
  const lines: OfferLine[] = [];
  const add = (label: string, amount: number, count?: number) => {
    if (amount > 0 && (count ?? 1) > 0)
      lines.push({ label, amount, count, subtotal: amount * (count ?? 1) });
  };
  if (input.cash) {
    const total = Math.round(numbers.downPayment);
    add("Cash amount due", total);
    return { price, total, lines };
  }
  if (numbers.schedule) {
    numbers.schedule.downPayments.forEach((amount, i) =>
      add(i === 0 ? "At signing" : `Down payment, month ${i + 1}`, amount),
    );
    numbers.schedule.rows.forEach((row) => {
      add(`Year ${row.year}, monthly instalment`, row.monthly, row.monthlyCount);
      add(`Year ${row.year}, annual payment`, row.annualBulk);
    });
  } else {
    add("Down payment", Math.round(numbers.downPayment));
    add("At 3 months", Math.round(numbers.month3));
    add("At 6 months", Math.round(numbers.month6));
    add("At handover", Math.round(numbers.delivery));
    const balance = price - lines.reduce((sum, line) => sum + (line.subtotal ?? 0), 0);
    if (balance < 0 || !Number.isInteger(numbers.months) || numbers.months <= 0)
      throw Error("Invalid payment terms");
    // Whole pounds only: the balance is split into equal monthly payments, and the few
    // pounds left over add one pound each to the final payments, never a lump at the end.
    const regular = Math.floor(balance / numbers.months);
    const extra = balance - regular * numbers.months;
    if (numbers.months - extra > 0) add("Monthly instalment", regular, numbers.months - extra);
    if (extra > 0)
      add(
        extra === 1 ? "Final monthly instalment" : `Final ${extra} monthly instalments`,
        regular + 1,
        extra,
      );
  }
  if (lines.reduce((sum, line) => sum + (line.subtotal ?? 0), 0) !== price)
    throw Error("The payment schedule does not reconcile");
  return { price, total: price, lines };
}

const text = (value: unknown, max: number): value is string =>
  typeof value === "string" &&
  value.length > 0 &&
  value.length <= max &&
  !/[\u0000-\u001f\u007f]/u.test(value);
const number = (value: unknown, min: number, max: number): value is number =>
  typeof value === "number" && Number.isFinite(value) && value >= min && value <= max;
const BASE64_PREFIX = "o1_";

/**
 * A share link is a URL, so the snapshot travels base64url-encoded. A JSON-looking value
 * gets parsed back into an object by the router's search parser; an opaque string does not.
 */
export function encodeOffer(snapshot: OfferSnapshot): string {
  const bytes = new TextEncoder().encode(JSON.stringify(snapshot));
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  const base64 =
    typeof btoa === "function"
      ? btoa(binary)
      : (
          globalThis as {
            Buffer?: { from: (b: Uint8Array) => { toString: (e: string) => string } };
          }
        )
          .Buffer!.from(bytes)
          .toString("base64");
  return BASE64_PREFIX + base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeOffer(encoded: string): string {
  const base64 = encoded.slice(BASE64_PREFIX.length).replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
  const binary =
    typeof atob === "function"
      ? atob(padded)
      : (
          globalThis as {
            Buffer?: { from: (s: string, e: string) => { toString: (e: string) => string } };
          }
        )
          .Buffer!.from(padded, "base64")
          .toString("binary");
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function readOfferSnapshot(encoded: unknown): OfferSnapshot | null {
  if (typeof encoded !== "string" || !encoded.startsWith(BASE64_PREFIX) || encoded.length > 5000)
    return null;
  try {
    // A share URL is explicitly an editable estimate, not an authenticated developer quote.
    const snapshot = JSON.parse(decodeOffer(encoded)) as OfferSnapshot;
    if (
      snapshot.v !== 1 ||
      !text(snapshot.project, 120) ||
      !text(snapshot.developer, 120) ||
      !text(snapshot.slug, 120) ||
      !/^[a-z0-9-]+$/.test(snapshot.slug) ||
      !text(snapshot.unit, 200) ||
      !text(snapshot.terms, 240) ||
      typeof snapshot.custom !== "boolean" ||
      !["starting", "listing"].includes(snapshot.basis) ||
      !/^20\d{2}-\d{2}-\d{2}$/.test(snapshot.date) ||
      !Number.isFinite(Date.parse(snapshot.date)) ||
      new Date(snapshot.date).toISOString().slice(0, 10) !== snapshot.date
    )
      return null;
    const i = snapshot.input;
    if (
      !i ||
      !number(i.priceEgp, 1, 10_000_000_000) ||
      !Number.isInteger(i.priceEgp) ||
      !number(i.years, 1, 40) ||
      !Number.isInteger(i.years) ||
      !number(i.downPaymentPct, 0, 100) ||
      [i.month3Pct, i.month6Pct, i.deliveryPct, i.cashDiscountPct].some(
        (x) => x !== undefined && !number(x, 0, 100),
      ) ||
      (i.cash !== undefined && typeof i.cash !== "boolean") ||
      i.includeLumps === false ||
      (i.downPaymentPct ?? 0) + (i.month3Pct ?? 0) + (i.month6Pct ?? 0) + (i.deliveryPct ?? 0) > 100
    )
      return null;
    const s = i.scheduleSpec;
    if (
      s &&
      (i.cash ||
        !Array.isArray(s.downSplitPct) ||
        s.downSplitPct.length < 1 ||
        s.downSplitPct.length > 12 ||
        !s.downSplitPct.every((x) => number(x, 0, 100)) ||
        s.downSplitPct.reduce((a, b) => a + b, 0) > 100 ||
        !number(s.monthlyStart, 0, 100_000_000) ||
        !number(s.monthlyGrowthPct, 0, 100) ||
        !number(s.annualStart, 0, 100_000_000) ||
        !number(s.annualStep, 0, 100_000_000) ||
        [s.monthlyStopYear, s.annualStopYear].some(
          (x) => x !== undefined && (!number(x, 1, 40) || !Number.isInteger(x)),
        ) ||
        s.closeOnLastAnnual === false ||
        (i.month3Pct ?? 0) + (i.month6Pct ?? 0) + (i.deliveryPct ?? 0) > 0)
    )
      return null;
    calculateOffer(snapshot);
    return snapshot;
  } catch {
    return null;
  }
}

const pctText = (n: number) => `${Math.round(n * 100) / 100}`;

/** The plan as the client reads it, built from the same numbers the schedule uses. */
export function offerTerms(input: PlanInput): string {
  if (input.cash) {
    return input.cashDiscountPct
      ? `Cash with ${pctText(input.cashDiscountPct)}% discount`
      : "Cash payment";
  }
  const parts: string[] = [];
  const spec = input.scheduleSpec;
  const split = spec?.downSplitPct;
  if (split?.length) {
    parts.push(
      `${pctText(split.reduce((a, b) => a + b, 0))}% down over ${split.length} months (${split.map(pctText).join(" + ")}%)`,
    );
  } else {
    parts.push(`${pctText(input.downPaymentPct ?? 0)}% down`);
  }
  if (input.month3Pct) parts.push(`${pctText(input.month3Pct)}% at 3 months`);
  if (input.month6Pct) parts.push(`${pctText(input.month6Pct)}% at 6 months`);
  if (input.deliveryPct) parts.push(`${pctText(input.deliveryPct)}% on delivery`);
  const years = input.years ?? 0;
  parts.push(`${years} year${years === 1 ? "" : "s"}`);
  if (spec) {
    parts.push(
      `monthly ${money(spec.monthlyStart)} rising ${pctText(spec.monthlyGrowthPct)}% a year`,
      `annual ${money(spec.annualStart)} rising ${money(spec.annualStep)} a year`,
    );
  } else {
    parts.push(`${years * 12} monthly instalments`);
  }
  return parts.join(" · ");
}

export const OFFER_NOTICE =
  "Indicative estimate, not a reservation or a developer-issued quote. Confirm current unit availability, price, terms and any additional fees before committing. Whole-pound instalments may be adjusted in the final payment.";

export function offerPdfOptions(s: OfferSnapshot): ComparePdfOptions {
  const { price, total, lines } = calculateOffer(s);
  const row = (category: string, label: string, value: string) => ({
    category,
    label,
    values: [{ text: value }],
  });
  return {
    documentTitle: "Property Offer Estimate",
    orientation: "portrait",
    projects: [
      {
        name: s.project,
        developer: s.developer,
        destination: "",
        priceEgpM: price / 1_000_000,
        priceText: s.basis === "starting" ? `${money(price)} · starting price` : money(price),
        delivery: "",
      },
    ],
    rows: [
      row(
        "Offer details",
        "Unit / basis",
        `${s.unit} (${s.basis === "starting" ? "starting price" : "listed unit"})`,
      ),
      row(
        "Offer details",
        "Terms",
        `${s.custom ? "Custom estimate: " : "Catalog plan: "}${s.terms}`,
      ),
      row("Offer details", "Listed price", money(price)),
      row("Offer details", "Total due", money(total)),
      ...lines.map((line) =>
        row(
          "Payment schedule",
          line.label,
          line.count && line.count > 1
            ? `${money(line.amount)} x ${line.count} = ${money(line.subtotal ?? 0)}`
            : money(line.amount),
        ),
      ),
    ],
    generatedAt: new Date(`${s.date}T12:00:00Z`),
    disclaimer: OFFER_NOTICE,
    fileName: `property-atlas-offer-${s.slug}-${s.date}.pdf`,
  };
}
