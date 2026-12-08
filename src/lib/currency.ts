// Every money figure in the app goes through this file.
//
// Rates are fixed by hand: there is no live feed. They were set on 8 Dec 2026
// (USD 1/50, SAR 1/13.3, AED 1/13.6). When they need to change, change them here
// and nowhere else.
export type CurrencyCode = "EGP" | "USD" | "SAR" | "AED";

export const CURRENCY_CONFIG: Record<
  CurrencyCode,
  { code: CurrencyCode; label: string; symbol: string; rateFromEgp: number }
> = {
  EGP: { code: "EGP", label: "EGP (L.E)", symbol: "EGP ", rateFromEgp: 1 },
  USD: { code: "USD", label: "USD ($)", symbol: "$", rateFromEgp: 1 / 50.0 },
  SAR: { code: "SAR", label: "SAR (SR)", symbol: "SR ", rateFromEgp: 1 / 13.3 },
  AED: { code: "AED", label: "AED (Dhs)", symbol: "AED ", rateFromEgp: 1 / 13.6 },
};

export const CURRENCY_CODES: CurrencyCode[] = ["EGP", "USD", "SAR", "AED"];

function configFor(code: CurrencyCode | undefined) {
  return (code && CURRENCY_CONFIG[code]) || CURRENCY_CONFIG.EGP;
}

/** Convert an amount in EGP into the selected currency. */
export function toCurrency(amountEgp: number, code: CurrencyCode = "EGP"): number {
  return amountEgp * configFor(code).rateFromEgp;
}

/** Convert an amount in the selected currency back into EGP. */
export function toEgp(amount: number, code: CurrencyCode = "EGP"): number {
  return amount / configFor(code).rateFromEgp;
}

/**
 * The one rule for money, wherever it appears: millions with two decimals, whole
 * thousands below a million, whole units below a thousand. The symbol always
 * carries the currency, so no figure can be read in the wrong one.
 */
export function formatMoney(amountEgp: number, code: CurrencyCode = "EGP"): string {
  if (!Number.isFinite(amountEgp) || amountEgp <= 0) return "Price on request";
  const { symbol } = configFor(code);
  const value = toCurrency(amountEgp, code);
  if (value >= 1_000_000) return `${symbol}${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `${symbol}${Math.round(value / 1_000)}K`;
  return `${symbol}${Math.round(value).toLocaleString("en-US")}`;
}

/** A price stated in millions of EGP (the shape project data uses). */
export function formatCurrency(
  priceEgpM: number,
  currencyCode: CurrencyCode = "EGP"
): string {
  if (!priceEgpM || priceEgpM <= 0) return "Price on request";
  return formatMoney(priceEgpM * 1_000_000, currencyCode);
}

/** A full price in EGP, rounded to the whole unit of the selected currency. */
export function formatExactPrice(
  priceEgp: number,
  currencyCode: CurrencyCode = "EGP"
): string {
  if (!priceEgp || priceEgp <= 0) return "Price on request";
  const { symbol } = configFor(currencyCode);
  return `${symbol}${Math.round(toCurrency(priceEgp, currencyCode)).toLocaleString("en-US")}`;
}

/**
 * Price per square metre, in the selected currency. For projects sold by area,
 * where a per-unit starting price would mislead. Always carries the /m² suffix
 * so it cannot be read as a unit price.
 */
export function formatPricePerSqm(
  priceEgpPerSqm: number,
  currencyCode: CurrencyCode = "EGP"
): string {
  if (!priceEgpPerSqm || priceEgpPerSqm <= 0) return "";
  const { symbol } = configFor(currencyCode);
  return `${symbol}${Math.round(toCurrency(priceEgpPerSqm, currencyCode)).toLocaleString("en-US")}/m²`;
}

/** A price range, with each end converted the same way. */
export function formatMoneyRange(
  fromEgpM: number,
  toEgpM: number,
  code: CurrencyCode = "EGP"
): string {
  if (!fromEgpM || fromEgpM <= 0) return "Price on request";
  if (!toEgpM || toEgpM <= fromEgpM) return formatCurrency(fromEgpM, code);
  return `${formatCurrency(fromEgpM, code)} – ${formatCurrency(toEgpM, code)}`;
}
