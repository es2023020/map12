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
  /** Present only for a plan whose instalments are not flat: see PlanScheduleSpec. */
  schedule?: PlanSchedule;
};

/**
 * A plan whose instalments are not flat. The monthly instalment and an annual bulk
 * payment both grow, and the growth stops partway through the term; the last annual
 * payment then takes the difference so the schedule lands on the balance.
 *
 * Every field lives behind this optional spec, so a plan without one is calculated by
 * the flat path exactly as before.
 */
export type PlanScheduleSpec = {
  /** Percent of the price due in each of the first months, in order: [2.5, 2.5, 5] is 10% over three months. */
  downSplitPct: number[];
  /** First-year monthly instalment, in EGP. */
  monthlyStart: number;
  /** The monthly instalment grows by this percent each year, before rounding to whole EGP. */
  monthlyGrowthPct: number;
  /** The year the monthly stops growing. Omit when the monthly grows through the whole term. */
  monthlyStopYear?: number;
  /** First-year annual bulk payment, in EGP. */
  annualStart: number;
  /** The annual bulk grows by this many EGP a year. */
  annualStep: number;
  /** The year the annual bulk stops growing. Omit to use the year that lands closest to the balance. */
  annualStopYear?: number;
  /** The last annual bulk takes the difference, so the schedule collects the balance exactly. Default true. */
  closeOnLastAnnual?: boolean;
};

export type PlanScheduleRow = {
  year: number;
  /** Monthly instalment in this year, in EGP. */
  monthly: number;
  /** How many monthly instalments fall in this year: the down-payment months carry none in year 1. */
  monthlyCount: number;
  monthlyTotal: number;
  /** The annual bulk payment in this year, in EGP. */
  annualBulk: number;
  yearTotal: number;
  runningTotal: number;
  /** Set on the year whose annual bulk took the closing difference, when it is not zero. */
  closingAdjustment?: number;
};

export type PlanSchedule = {
  rows: PlanScheduleRow[];
  /** Down payment amounts, in the order they fall. */
  downPayments: number[];
  /** Price minus the down payment: what the instalments have to collect. */
  financed: number;
  /** Sum of the year rows. Equals financed when the last annual bulk closes the schedule. */
  total: number;
  /** The year the monthly stops growing, when the plan names one. Undefined means it grows to the end. */
  monthlyStopYear?: number;
  annualStopYear: number;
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
  /** A plan whose instalments grow instead of staying flat. Absent for every flat plan. */
  scheduleSpec?: PlanScheduleSpec;
};

const pct = (price: number, value?: number) =>
  typeof value === "number" && Number.isFinite(value) ? (price * value) / 100 : 0;

const whole = (n: number) => Math.round(n);

function monthlyByYear(spec: PlanScheduleSpec, years: number): number[] {
  const out: number[] = [];
  let m = whole(spec.monthlyStart);
  for (let y = 1; y <= years; y += 1) {
    out.push(m);
    // The next year grows from the figure printed this year, so the table reads as one series.
    if (spec.monthlyStopYear === undefined || y < spec.monthlyStopYear) m = whole(m * (1 + spec.monthlyGrowthPct / 100));
  }
  return out;
}

function annualByYear(spec: PlanScheduleSpec, years: number, stopYear: number): number[] {
  const out: number[] = [];
  let a = spec.annualStart;
  for (let y = 1; y <= years; y += 1) {
    out.push(whole(a));
    if (y < stopYear) a += spec.annualStep;
  }
  return out;
}

function buildYears(price: number, years: number, spec: PlanScheduleSpec, stopYear: number) {
  const downPayments = spec.downSplitPct.map((p) => whole((price * p) / 100));
  const financed = Math.max(price - downPayments.reduce((s, n) => s + n, 0), 0);
  const monthly = monthlyByYear(spec, years);
  const annual = annualByYear(spec, years, stopYear);
  const firstYearMonths = Math.max(12 - spec.downSplitPct.length, 0);
  const rows: PlanScheduleRow[] = monthly.map((m, i) => {
    const year = i + 1;
    const monthlyCount = year === 1 ? firstYearMonths : 12;
    const monthlyTotal = m * monthlyCount;
    return {
      year,
      monthly: m,
      monthlyCount,
      monthlyTotal,
      annualBulk: annual[i],
      yearTotal: monthlyTotal + annual[i],
      runningTotal: 0,
    };
  });
  const total = rows.reduce((s, r) => s + r.yearTotal, 0);
  return { rows, downPayments, financed, total };
}

/**
 * The year-by-year schedule for a plan whose instalments grow. The annual bulk stops
 * growing at the year that lands closest to the balance unless the plan names one, and
 * the last annual bulk then takes the difference, so the schedule collects the balance
 * to the pound.
 */
export function planSchedule(priceEgp: number, yearsIn: number, spec: PlanScheduleSpec): PlanSchedule {
  const price = Number.isFinite(priceEgp) && priceEgp > 0 ? priceEgp : 0;
  const years = Math.min(Math.max(Math.round(Number.isFinite(yearsIn) && yearsIn > 0 ? yearsIn : 1), 1), 40);
  let stopYear = spec.annualStopYear;
  if (stopYear === undefined) {
    let best = 1;
    let bestDiff = Number.POSITIVE_INFINITY;
    for (let k = 1; k <= years; k += 1) {
      const candidate = buildYears(price, years, spec, k);
      const diff = Math.abs(candidate.total - candidate.financed);
      if (diff < bestDiff) {
        bestDiff = diff;
        best = k;
      }
    }
    stopYear = best;
  }
  const built = buildYears(price, years, spec, stopYear);
  if (spec.closeOnLastAnnual !== false && built.rows.length) {
    const diff = built.financed - built.total;
    const last = built.rows[built.rows.length - 1];
    if (diff !== 0) last.closingAdjustment = diff;
    last.annualBulk += diff;
    last.yearTotal += diff;
  }
  let running = 0;
  for (const row of built.rows) {
    running += row.yearTotal;
    row.runningTotal = running;
  }
  return {
    rows: built.rows,
    downPayments: built.downPayments,
    financed: built.financed,
    total: running,
    monthlyStopYear: spec.monthlyStopYear,
    annualStopYear: stopYear,
  };
}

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

  const flat = {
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

  if (!input.scheduleSpec) return flat;

  // A growing plan: the down payment is the split the plan states, and the monthly figure
  // shown is year 1's instalment, because that is the one the buyer signs up to.
  const schedule = planSchedule(price, years, input.scheduleSpec);
  const year1 = schedule.rows[0];
  return {
    ...flat,
    downPayment: schedule.downPayments.reduce((s, n) => s + n, 0),
    remaining: schedule.financed,
    monthly: year1 ? year1.monthly : flat.monthly,
    quarterly: year1 ? year1.monthly * 3 : flat.quarterly,
    annual: years > 0 ? schedule.financed / years : flat.annual,
    schedule,
  };
}
