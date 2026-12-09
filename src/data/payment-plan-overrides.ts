import type { ProjectPaymentPlans } from "./payment-plans";

/**
 * Plans that replace the generated ones for a project.
 *
 * La Vista City: the developer's unit sheet carries the plan on every unit row and every row
 * says ten years, so the project-level plan is ten years. The sheet gives no separate down
 * payment, so none is shown. A unit row that names its own plan still wins over this.
 */
export const paymentPlanOverrides: Record<string, ProjectPaymentPlans> = {
  // Kayan City (STM) — the plan Sayed gave on 9 Dec 2026, which is not flat: 10% down over
  // three months, then a monthly instalment that starts at 17,000 and grows 10% a year and an
  // annual bulk payment that starts at 150,000 and grows 100,000 a year. The monthly keeps
  // growing through the nine years; the annual bulk stops growing at the year that lands
  // closest to the balance, and the last annual payment takes the difference, so the schedule
  // collects exactly the price less the down payment. Evora Greens, the only phase
  // in the app, is sold out, so this plan sits on the project and never on a unit row.
  "kayan-city": {
    verifiedAt: "2026-12-09",
    plans: [
      {
        id: "kayan-city-escalating",
        label:
          "10% down over 3 months (2.5% + 2.5% + 5%) · 9 years · 17,000 monthly rising 10% a year · 150,000 annual bulk rising 100,000 a year until it stops",
        kind: "developer",
        type: "installment",
        downPaymentPct: 10,
        years: 9,
        installmentType: "Escalating",
        approximate: false,
        scheduleSpec: {
          downSplitPct: [2.5, 2.5, 5],
          monthlyStart: 17000,
          monthlyGrowthPct: 10,
          annualStart: 150000,
          annualStep: 100000,
          closeOnLastAnnual: true,
        },
      },
    ],
    text: "10% down over 3 months (2.5% + 2.5% + 5%), then 9 years: 17,000 monthly rising 10% a year, and a 150,000 annual bulk rising 100,000 a year until it stops. The last annual payment lands the schedule on the price. Modelled from the plan as given; confirm the schedule with the developer.",
  },
  // Hacienda Blue (Palm Hills, El Dabaa km 165) — the developer's own page states
  // "Payment 5% down payment 5% contract 10 YEARS ESCALATING", read on 9 December 2026
  // (palmhills-eg.com/hacienda-blue). The generated record had the Hassan Allam plan text
  // pasted onto it and a resale plan of "100% down · 8 years equal installments", which
  // takes the whole price at signing and then asks for instalments of nothing, so it could
  // not produce a schedule. Palm Hills does not publish the escalation rate, so the balance
  // is spread in equal yearly instalments and the label says so rather than inventing one.
  "hacienda-blue": {
    verifiedAt: "2026-12-09",
    plans: [
      {
        id: "hacienda-blue-palm-hills",
        label:
          "5% down + 5% on contract · 10 years (the developer's schedule escalates; rate not published, so instalments here are equal)",
        kind: "developer",
        type: "installment",
        downPaymentPct: 10,
        years: 10,
        installmentType: "Equal",
        approximate: true,
      },
    ],
    text: "10% paid at contract (5% at reservation, 5% at contract), then 10 years. Palm Hills' published plan escalates and the rate is not published, so the instalments here are equal. Source: palmhills-eg.com/hacienda-blue, read 9 December 2026.",
  },
  "la-vista-city": {
    verifiedAt: "2026-12-08",
    plans: [
      {
        id: "la-vista-city-units",
        label: "10 years equal installments (stated on each unit)",
        kind: "developer",
        type: "installment",
        years: 10,
        installmentType: "Equal",
        approximate: false,
      },
    ],
    text: "10 years equal installments (stated on each unit)",
  },
};
