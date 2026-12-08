import type { ProjectPaymentPlans } from "./payment-plans";

/**
 * Plans that replace the generated ones for a project.
 *
 * La Vista City: the developer's unit sheet carries the plan on every unit row and every row
 * says ten years, so the project-level plan is ten years. The sheet gives no separate down
 * payment, so none is shown. A unit row that names its own plan still wins over this.
 */
export const paymentPlanOverrides: Record<string, ProjectPaymentPlans> = {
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
