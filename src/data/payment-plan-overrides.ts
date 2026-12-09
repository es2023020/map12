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
  // Hacienda Blue (Palm Hills, El Dabaa km 165) — Sayed corrected this on 10 December 2026:
  // 2.5% down payment over 12 years. That replaces the developer-page reading of "5% down
  // payment 5% contract 10 YEARS ESCALATING" and the resale record before it, which said
  // "100% down · 8 years equal installments" and could not produce a schedule at all.
  // He gave no annual escalation, so the instalments are flat over the 12 years and no
  // step-up is invented.
  "hacienda-blue": {
    verifiedAt: "2026-12-10",
    plans: [
      {
        id: "hacienda-blue-palm-hills",
        label: "2.5% down payment · 12 years · equal instalments",
        kind: "developer",
        type: "installment",
        downPaymentPct: 2.5,
        years: 12,
        installmentType: "Equal",
        approximate: false,
      },
    ],
    text: "2.5% down payment, then 12 years of equal instalments. Given by Sayed on 10 December 2026, with no annual escalation, so the instalments stay flat.",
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
