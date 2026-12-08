// The one place a payment plan turns into money.
//
// The project page's plan cards and the calculator both call this. Before it
// existed each did its own arithmetic, and the same plan showed two different
// monthly figures: the card ignored the lump sums (3 months, 6 months, on
// delivery) that the calculator subtracted. One function, one answer.

export type PlanNumbers = {
  /** Down payment, in EGP. */
  downPayment: number;
  /** Lump sum at 3 months, in EGP. */
  month3: number;
  /** Lump sum at 6 months, in EGP. */
  month6: number;
  /** Lump sum on delivery, in EGP. */
  delivery: number;
  /** What is actually spread over the installments, in EGP. */
  remaining: number;
  months: number;
  monthly: number;
  quarterly: number;
  annual: number;
};

export type PlanInput = {
  /** The unit or starting price the plan applies to, in EGP. */
  priceEgp: number;
  /** Down payment as a percentage of the price. */
  downPaymentPct?: number;
  /** Installment term in years. */
  years?: number;
  month3Pct?: number;
  month6Pct?: number;
  deliveryPct?: number;
  /** A cash plan: paid up front, with the cash discount applied. */
  cash?: boolean;
  cashDiscountPct?: number;
  /** When false the lump sums are ignored, for a custom down payment or term. */
  includeLumps?: boolean;
};

const pct = (price: number, value?: number) =>
  typeof value === "number" && Number.isFinite(value) ? (price * value) / 100 : 0;

export function planNumbers(input: PlanInput): PlanNumbers {
  const price = Number.isFinite(input.priceEgp) && input.priceEgp > 0 ? input.priceEgp : 0;
  const years = Number.isFinite(input.years) && (input.years ?? 0) > 0 ? (input.years as number) : 0;
  const months = years * 12;

  if (input.cash) {
    const downPayment = price * (1 - (input.cashDiscountPct ?? 0) / 100);
    return {
      downPayment,
      month3: 0,
      month6: 0,
      delivery: 0,
      remaining: 0,
      months,
      monthly: 0,
      quarterly: 0,
      annual: 0,
    };
  }

  const lumps = input.includeLumps !== false;
  const downPayment = pct(price, input.downPaymentPct);
  const month3 = lumps ? pct(price, input.month3Pct) : 0;
  const month6 = lumps ? pct(price, input.month6Pct) : 0;
  const delivery = lumps ? pct(price, input.deliveryPct) : 0;
  const remaining = Math.max(price - downPayment - month3 - month6 - delivery, 0);

  return {
    downPayment,
    month3,
    month6,
    delivery,
    remaining,
    months,
    monthly: months > 0 ? remaining / months : 0,
    quarterly: months > 0 ? remaining / (months / 3) : 0,
    annual: years > 0 ? remaining / years : 0,
  };
}
