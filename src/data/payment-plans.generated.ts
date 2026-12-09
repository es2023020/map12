// Auto-generated plan data, last refreshed 2026-11-25 — edit via scripts, not by hand.
// Percentages are rounded because each plan is derived from per-unit prices (approximate: true).
import type { ProjectPaymentPlans } from "./payment-plans";

export const paymentPlansGenerated: Record<string, ProjectPaymentPlans> = {
  "o-west": {
    "verifiedAt": "2026-12-07",
    "plans": [
      {
        "id": "o-west-1",
        "label": "15% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15,
        "years": 7,
        "installmentType": "Equal"
      },
      {
        "id": "o-west-2",
        "label": "5% down · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5,
        "years": 9,
        "installmentType": "Equal"
      }
    ]
  },
  "eastvale": {
    "verifiedAt": "2026-12-09",
    "plans": [
      {
        "id": "eastvale-1",
        "label": "2.5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 2.5,
        "years": 10,
        "installmentType": "Equal"
      }
    ]
  },
  // Park Sight (IL Cazar) — plans as given by Sayed on 7 Dec 2026. The down payment is not
  // part of those figures, so it is left out rather than invented; per-plan prices live in
  // type-pricing.generated.ts under the same plan ids.
  "park-sight": {
    "verifiedAt": "2026-12-07",
    "plans": [
      {
        "id": "park-sight-10y",
        "label": "10-Year Payment Plan",
        "kind": "developer",
        "type": "installment",
        "years": 10,
        "installmentType": "Equal"
      },
      {
        "id": "park-sight-8y",
        "label": "8-Year Payment Plan · 8.25% discount",
        "kind": "developer",
        "type": "installment",
        "years": 8,
        "installmentType": "Equal",
        "discountPct": 8.25
      },
      {
        "id": "park-sight-6y",
        "label": "6-Year Payment Plan · 16% discount",
        "kind": "developer",
        "type": "installment",
        "years": 6,
        "installmentType": "Equal",
        "discountPct": 16
      }
    ],
    "text": "10-year, 8-year (8.25% discount) or 6-year (16% discount) payment plans"
  },
  "31-west": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "31-west-1",
        "label": "5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "97-hills": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "97-hills-1",
        "label": "2.5% down · 3% after 3 months · 3% after 6 months · 10 years (Back Loaded)",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 2.5,
        "years": 10,
        "month3Pct": 3,
        "month6Pct": 3,
        "installmentType": "Back Loaded",
        "approximate": true
      },
      {
        "id": "97-hills-2",
        "label": "20% down · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 9,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "97-hills-3",
        "label": "20% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "address-east": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "address-east-1",
        "label": "50% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "address-east-2",
        "label": "75% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 75,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "al-rehab": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "al-rehab-1",
        "label": "5% down · 11 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 11,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "al-rehab-2",
        "label": "10% down · 11 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 11,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "al-rehab-3",
        "label": "45% down · 8 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "al-rehab-4",
        "label": "75% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 75,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "almaza-bay": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "almaza-bay-1",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "almaza-bay-2",
        "label": "70% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 70,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "almaza-bay-3",
        "label": "75% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 75,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "almaza-bay-4",
        "label": "6% down · 7 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 6.0,
        "years": 7
      }
    ],
    "text": "35% down · 6 years equal installments"
  },
  "amwaj": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "amwaj-1",
        "label": "15% down · 4 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15.0,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "amwaj-2",
        "label": "80% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 80,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "amwaj-3",
        "label": "95% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 95,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "15% down · 4 years equal installments"
  },
  "aqua-lagoons-june": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "aqua-lagoons-june-1",
        "label": "5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 10 years equal installments"
  },
  "ashgar-city": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "ashgar-city-1",
        "label": "35% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "ashgar-city-2",
        "label": "70% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 70,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "ashgar-city-3",
        "label": "70% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 70,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "35% down · 5 years equal installments"
  },
  "at-east": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "at-east-1",
        "label": "25% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "at-east-2",
        "label": "25% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "at-east-3",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "at-east-4",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "at-east-5",
        "label": "40% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "at-east-6",
        "label": "45% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "azad": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "azad-1",
        "label": "30% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "azad-2",
        "label": "55% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 55,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "azad-3",
        "label": "60% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "30% down · 5 years equal installments"
  },
  "azha": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "azha-1",
        "label": "25% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "azha-2",
        "label": "75% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 75,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "azha-3",
        "label": "90% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "azha-4",
        "label": "5% down · 10 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10
      }
    ],
    "text": "25% down · 7 years equal installments"
  },
  "azha-north-coast": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "azha-north-coast-1",
        "label": "30% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "azha-north-coast-2",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "azha-north-coast-3",
        "label": "45% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "azha-north-coast-4",
        "label": "60% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "30% down · 7 years equal installments | 30% down · 6 years equal installments"
  },
  "azha-sokhna": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "azha-sokhna-1",
        "label": "25% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "azha-sokhna-2",
        "label": "75% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 75,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "azha-sokhna-3",
        "label": "90% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "azha-sokhna-4",
        "label": "10% down · 10 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 10
      }
    ],
    "text": "25% down · 7 years equal installments"
  },
  "azzar-island": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "azzar-island-1",
        "label": "55% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 55,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "azzar-island-2",
        "label": "60% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "azzar-island-3",
        "label": "10% down · 7 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 7
      }
    ]
  },
  "badya": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "badya-1",
        "label": "12.5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 12.5,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "badya-2",
        "label": "15% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "badya-3",
        "label": "20% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "badya-4",
        "label": "25% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "badya-5",
        "label": "40% down · 7 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "badya-6",
        "label": "45% down · 7 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "beit-al-bahr": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "beit-al-bahr-1",
        "label": "25% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "beit-al-bahr-2",
        "label": "30% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "beit-al-bahr-3",
        "label": "40% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "beit-al-bahr-4",
        "label": "10% down · 8 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 8
      }
    ],
    "text": "25% down · 7 years equal installments | 30% down · 7 years equal installments"
  },
  "belle-vie": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "belle-vie-1",
        "label": "35% down · 4 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "belle-vie-2",
        "label": "40% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "belle-vie-3",
        "label": "55% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 55,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "belle-vie-4",
        "label": "5% down · 8 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8
      }
    ],
    "text": "35% down · 4 years equal installments"
  },
  "belle-vie-new-zayed": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "belle-vie-new-zayed-1",
        "label": "35% down · 4 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "belle-vie-new-zayed-2",
        "label": "40% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "belle-vie-new-zayed-3",
        "label": "55% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 55,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "belle-vie-new-zayed-4",
        "label": "10% down · 9 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 9
      }
    ],
    "text": "35% down · 4 years equal installments"
  },
  "beta-greens": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "beta-greens-1",
        "label": "10% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "beta-greens-2",
        "label": "10% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "10% down · 7 years equal installments | 10% down · 6 years equal installments"
  },
  "bianchi-ilios": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "bianchi-ilios-1",
        "label": "10% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "bianchi-ilios-2",
        "label": "85% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 85,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "bianchi-ilios-3",
        "label": "90% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "bloom-island-ogami": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "bloom-island-ogami-1",
        "label": "5% down · 2% after 6 months · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "month6Pct": 2,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "bloomfields": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "bloomfields-1",
        "label": "5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "bloomfields-2",
        "label": "20% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "bloomfields-3",
        "label": "30% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "bloomfields-4",
        "label": "35% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "bloomfields-5",
        "label": "80% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 80,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "bloomfields-6",
        "label": "85% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 85,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "caesar-extension-2": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "caesar-extension-2-1",
        "label": "5% down · 2% after 6 months · 8 years (Front Loaded)",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "month6Pct": 2,
        "installmentType": "Front Loaded",
        "approximate": true
      },
      {
        "id": "caesar-extension-2-2",
        "label": "5% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "caesar-extension-2-3",
        "label": "5% down · 5% after 6 months · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 7,
        "month6Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "cairo-business-park": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "cairo-business-park-1",
        "label": "90% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "cairo-gate": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "cairo-gate-1",
        "label": "35% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "cairo-gate-2",
        "label": "45% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "cairo-gate-3",
        "label": "85% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 85,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "cairo-gate-4",
        "label": "10% down · 8 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 8
      }
    ],
    "text": "35% down · 5 years equal installments"
  },
  "cala-residences-katameya-coast": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "cala-residences-katameya-coast-1",
        "label": "5% down · 5% after 3 months · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "month3Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "cali-coast-ras-el-hekma": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "cali-coast-ras-el-hekma-1",
        "label": "30% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "cali-coast-ras-el-hekma-2",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "cali-coast-ras-el-hekma-3",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "cali-coast-ras-el-hekma-4",
        "label": "35% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "cali-coast-ras-el-hekma-5",
        "label": "45% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "cali-coast-ras-el-hekma-6",
        "label": "90% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "30% down · 7 years equal installments | 30% down · 6 years equal installments | 35% down · 6 years equal installments"
  },
  "carnelia": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "carnelia-1",
        "label": "5% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "carnelia-2",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "carnelia-3",
        "label": "60% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "carnelia-4",
        "label": "85% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 85,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 8 years equal installments | 35% down · 6 years equal installments"
  },
  "central-water-residences": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "central-water-residences-1",
        "label": "5% down · 5% after 3 months · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "month3Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "city-gate": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "city-gate-1",
        "label": "25% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "city-gate-2",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "city-gate-3",
        "label": "35% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "city-gate-4",
        "label": "40% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "city-gate-5",
        "label": "40% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "city-gate-6",
        "label": "10% down · 8 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 8
      }
    ],
    "text": "25% down · 8 years equal installments | 30% down · 6 years equal installments | 35% down · 5 years equal installments"
  },
  "citystars-park-street": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "citystars-park-street-1",
        "label": "5% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "citystars-park-street-2",
        "label": "5% down · 5% after 3 months · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "month3Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "club-hill-solare": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "club-hill-solare-1",
        "label": "5% down · 5% after 3 months · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "month3Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 5% after 3 months · 10 years equal installments"
  },
  "commonhaus": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "commonhaus-1",
        "label": "5% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "coral-coves": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "coral-coves-1",
        "label": "5% down · 5% after 3 months · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "month3Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "covaya": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "covaya-1",
        "label": "5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "covaya-2",
        "label": "5% down · 4% after 3 months · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "month3Pct": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 10 years equal installments | 5% down · 4% after 3 months · 10 years equal installments"
  },
  "creekview": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "creekview-1",
        "label": "5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "creekview-2",
        "label": "5% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "creekview-3",
        "label": "7.5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 7.5,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "creekview-4",
        "label": "10% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 10 years equal installments | 5% down · 6 years equal installments | 7.5% down · 10 years equal installments"
  },
  "crescent-walk": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "crescent-walk-1",
        "label": "20% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "crescent-walk-2",
        "label": "25% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "crescent-walk-3",
        "label": "35% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "crescent-walk-4",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "crescent-walk-5",
        "label": "40% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "crescent-walk-6",
        "label": "45% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "20% down · 7 years equal installments | 25% down · 8 years equal installments | 35% down · 7 years equal installments"
  },
  "d-bay": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "d-bay-1",
        "label": "25% down · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 9,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "d-bay-2",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "d-bay-3",
        "label": "50% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "d-bay-4",
        "label": "90% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "25% down · 9 years equal installments | 35% down · 6 years equal installments"
  },
  "d-o-s-e": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "d-o-s-e-1",
        "label": "20% down · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 9,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "d-o-s-e-2",
        "label": "35% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "d-o-s-e-3",
        "label": "45% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "d-o-s-e-4",
        "label": "80% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 80,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "20% down · 9 years equal installments | 35% down · 5 years equal installments"
  },
  "dayz": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "dayz-1",
        "label": "20% down · 4 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "dayz-2",
        "label": "30% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "20% down · 4 years equal installments | 30% down · 5 years equal installments"
  },
  "direction-white": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "direction-white-1",
        "label": "30% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "direction-white-2",
        "label": "35% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "direction-white-3",
        "label": "60% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "direction-white-4",
        "label": "70% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 70,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "direction-white-5",
        "label": "10% down · 8 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 8
      }
    ],
    "text": "30% down · 7 years equal installments | 35% down · 7 years equal installments"
  },
  "district-5": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "district-5-1",
        "label": "10% down · 8% after 6 months · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 7,
        "month6Pct": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "district-5-2",
        "label": "65% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 65,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "district-5-3",
        "label": "75% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 75,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "downtown-new-alamein": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "downtown-new-alamein-1",
        "label": "20% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "downtown-new-alamein-2",
        "label": "30% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "downtown-new-alamein-3",
        "label": "40% down · 8 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "downtown-new-alamein-4",
        "label": "70% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 70,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "20% down · 10 years equal installments | 30% down · 10 years equal installments"
  },
  "el-patio-riva": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "el-patio-riva-1",
        "label": "5% down · 2% after 3 months · 2% after 6 months · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "month3Pct": 2,
        "month6Pct": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "el-patio-riva-2",
        "label": "20% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "el-patio-riva-3",
        "label": "25% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "el-patio-riva-4",
        "label": "30% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 2% after 3 months · 2% after 6 months · 8 years equal installments | 20% down · 7 years equal installments | 25% down · 7 years equal installments"
  },
  "el-patio-sola": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "el-patio-sola-1",
        "label": "5% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "el-patio-sola-2",
        "label": "15% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15.0,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "el-patio-town": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "el-patio-town-1",
        "label": "5% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "el-patio-town-2",
        "label": "25% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "el-patio-town-3",
        "label": "45% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "el-patio-town-4",
        "label": "50% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "el-patio-vera": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "el-patio-vera-1",
        "label": "5% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "elea-azha-north": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "elea-azha-north-1",
        "label": "5% down · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 9,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 9 years equal installments"
  },
  "esse-residence": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "esse-residence-1",
        "label": "2.5% down · 12 years (Back Loaded)",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 2.5,
        "years": 12,
        "installmentType": "Back Loaded",
        "approximate": true
      },
      {
        "id": "esse-residence-2",
        "label": "5% down · 12 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 12,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "2.5% down · 12 years (Back Loaded) | 5% down · 12 years equal installments"
  },
  "ever-new-cairo": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "ever-new-cairo-1",
        "label": "5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "ever-new-cairo-2",
        "label": "15% down · 15% on delivery · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15,
        "years": 6,
        "deliveryPct": 15,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "ever-new-cairo-3",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "ever-new-cairo-4",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "ever-new-cairo-5",
        "label": "35% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "ever-new-cairo-6",
        "label": "40% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "gaia": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "gaia-1",
        "label": "25% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "gaia-2",
        "label": "90% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "gaia-3",
        "label": "95% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 95,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "gaia-4",
        "label": "10% down · 9 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 9
      }
    ],
    "text": "25% down · 6 years equal installments"
  },
  "garden-lakes": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "garden-lakes-1",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "garden-lakes-2",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "garden-lakes-3",
        "label": "50% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "garden-lakes-4",
        "label": "60% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "30% down · 6 years equal installments | 35% down · 6 years equal installments"
  },
  "glen": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "glen-1",
        "label": "7.5% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 7.5,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "glen-2",
        "label": "15% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15.0,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "glen-3",
        "label": "30% down · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 9,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "7.5% down · 8 years equal installments | 15% down · 7 years equal installments | 30% down · 9 years equal installments"
  },
  "green-square": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "green-square-1",
        "label": "30% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "green-square-2",
        "label": "60% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "30% down · 5 years equal installments"
  },
  "grova-east-hills": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "grova-east-hills-hassan-allam-1",
        "label": "0% down · 10 years · 40 quarterly installments (6% / 8% / 10% / 10% / 11% by year)",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 0,
        "years": 10,
        "installmentType": "Escalating quarterly"
      },
      {
        "id": "grova-east-hills-1",
        "label": "5% down · 5% after 3 months · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "month3Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "hacienda-bay": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "hacienda-bay-1",
        "label": "65% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 65,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hacienda-bay-2",
        "label": "90% down · 1 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 1,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "hacienda-blue": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "hacienda-blue-1",
        "label": "12.5% down · 11 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 12.5,
        "years": 11,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hacienda-blue-2",
        "label": "100% down · 8 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 100,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "12.5% down · 11 years equal installments | 0% down · 10 years · 40 quarterly installments, 6% year 1, 8% year 2, 10% years 3-4, 11% years 5-10. Applies to all Hassan Allam projects except Gouna, AM:PM, Xchange and early delivery units; early delivery units are not included."
  },
  "hacienda-heneish": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "hacienda-heneish-1",
        "label": "15% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hacienda-heneish-2",
        "label": "20% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hacienda-heneish-3",
        "label": "60% down · 8 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hacienda-heneish-4",
        "label": "65% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 65,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "15% down · 7 years equal installments | 20% down · 7 years equal installments"
  },
  "hacienda-ras-el-hekma": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "hacienda-ras-el-hekma-1",
        "label": "5% down · 5% after 3 months · 10 years (Back Loaded)",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "month3Pct": 5,
        "installmentType": "Back Loaded",
        "approximate": true
      },
      {
        "id": "hacienda-ras-el-hekma-2",
        "label": "5% down · 5% after 3 months · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "month3Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hacienda-ras-el-hekma-3",
        "label": "5% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hacienda-ras-el-hekma-4",
        "label": "15% down · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15,
        "years": 9,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "hacienda-waters": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "hacienda-waters-1",
        "label": "25% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hacienda-waters-2",
        "label": "30% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hacienda-waters-3",
        "label": "30% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hacienda-waters-4",
        "label": "35% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hacienda-waters-5",
        "label": "40% down · 8 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hacienda-waters-6",
        "label": "40% down · 7 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "hacienda-west": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "hacienda-west-1",
        "label": "60% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hacienda-west-2",
        "label": "65% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 65,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hacienda-west-3",
        "label": "10% down · 8 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 8
      }
    ]
  },
  "hadaba": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "hadaba-1",
        "label": "15% down · 10% on delivery · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15,
        "years": 5,
        "deliveryPct": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hadaba-2",
        "label": "85% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 85,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "haptown": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "haptown-hassan-allam-1",
        "label": "0% down · 10 years · 40 quarterly installments (6% / 8% / 10% / 10% / 11% by year)",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 0,
        "years": 10,
        "installmentType": "Escalating quarterly"
      },
      {
        "id": "haptown-1",
        "label": "25% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "haptown-2",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "haptown-3",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "haptown-4",
        "label": "40% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "haptown-5",
        "label": "45% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "25% down · 7 years equal installments | 30% down · 6 years equal installments | 35% down · 6 years equal installments | 0% down · 10 years · 40 quarterly installments, 6% year 1, 8% year 2, 10% years 3-4, 11% years 5-10. Applies to all Hassan Allam projects except Gouna, AM:PM, Xchange and early delivery units; early delivery units are not included."
  },
  "hyde-park-central": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "hyde-park-central-1",
        "label": "15% down · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15,
        "years": 9,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hyde-park-central-2",
        "label": "20% down · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 9,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hyde-park-central-3",
        "label": "20% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hyde-park-central-4",
        "label": "25% down · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 9,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "hyde-park-new-cairo": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "hyde-park-new-cairo-1",
        "label": "25% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hyde-park-new-cairo-2",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hyde-park-new-cairo-3",
        "label": "30% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hyde-park-new-cairo-4",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hyde-park-new-cairo-5",
        "label": "45% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hyde-park-new-cairo-6",
        "label": "50% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "25% down · 10 years equal installments | 30% down · 6 years equal installments | 30% down · 5 years equal installments"
  },
  "il-bosco-city": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "il-bosco-city-1",
        "label": "15% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "il-bosco-city-2",
        "label": "15% down · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15,
        "years": 9,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "il-bosco-city-3",
        "label": "25% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "il-bosco-city-4",
        "label": "30% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "il-bosco-city-5",
        "label": "80% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 80,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "il-bosco-city-6",
        "label": "85% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 85,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "15% down · 10 years equal installments | 15% down · 9 years equal installments | 25% down · 6 years equal installments"
  },
  "il-latini-sed": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "il-latini-sed-1",
        "label": "20% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "il-latini-sed-2",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "il-latini-sed-3",
        "label": "50% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "il-latini-sed-4",
        "label": "60% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "20% down · 7 years equal installments | 35% down · 6 years equal installments"
  },
  "il-monte-galala": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "il-monte-galala-1",
        "label": "12.5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 12.5,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "il-monte-galala-2",
        "label": "15% down · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15,
        "years": 9,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "il-monte-galala-3",
        "label": "25% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "il-monte-galala-4",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "il-monte-galala-5",
        "label": "90% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "il-monte-galala-6",
        "label": "95% down · 1 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 95,
        "years": 1,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "ivoire-east": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "ivoire-east-1",
        "label": "5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "ivoire-east-2",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "ivoire-east-3",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "ivoire-east-4",
        "label": "40% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "ivoire-east-5",
        "label": "50% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "ivoire-west": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "ivoire-west-1",
        "label": "5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "ivoire-west-2",
        "label": "25% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "ivoire-west-3",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "ivoire-west-4",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "ivoire-west-5",
        "label": "40% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "ivoire-west-6",
        "label": "50% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "jadie-residence": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "jadie-residence-1",
        "label": "10% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "10% down · 7 years equal installments"
  },
  "jamila": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "jamila-1",
        "label": "0% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 0.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "jamila-2",
        "label": "5% down · 12 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 12,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "jamila-3",
        "label": "10% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "jamila-4",
        "label": "30% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "jamila-5",
        "label": "45% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "jamila-6",
        "label": "50% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "0% down · 10 years equal installments | 5% down · 12 years equal installments | 10% down · 10 years equal installments"
  },
  "jebal-sokhna": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "jebal-sokhna-1",
        "label": "5% down · 5% after 3 months · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "month3Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "jebal-sokhna-2",
        "label": "10% down · 10% after 3 months · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 6,
        "month3Pct": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "jebal-sokhna-3",
        "label": "90% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "jebal-sokhna-4",
        "label": "95% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 95,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 5% after 3 months · 8 years equal installments | 10% down · 10% after 3 months · 6 years equal installments"
  },
  "jefaira": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "jefaira-1",
        "label": "25% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "jefaira-2",
        "label": "30% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "jefaira-3",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "jefaira-4",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "jefaira-5",
        "label": "40% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "jefaira-6",
        "label": "95% down · 1 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 95,
        "years": 1,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "25% down · 8 years equal installments | 30% down · 7 years equal installments | 30% down · 6 years equal installments"
  },
  "june": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "june-1",
        "label": "30% down · 4 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "june-2",
        "label": "90% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "june-3",
        "label": "95% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 95,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "30% down · 4 years equal installments"
  },
  "kai-sokhna": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "kai-sokhna-1",
        "label": "85% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 85,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "kai-sokhna-2",
        "label": "90% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "katameya-coast": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "katameya-coast-1",
        "label": "80% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 80,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "katameya-coast-2",
        "label": "90% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "katameya-coast-3",
        "label": "10% down · 8 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 8
      }
    ]
  },
  "katameya-creeks": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "katameya-creeks-1",
        "label": "10% down · 5% after 6 months · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 5,
        "month6Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "katameya-creeks-2",
        "label": "20% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "10% down · 5% after 6 months · 5 years equal installments | 20% down · 5 years equal installments"
  },
  "kayan": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "kayan-1",
        "label": "90% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "kayan-2",
        "label": "95% down · 1 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 95,
        "years": 1,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "kayan-3",
        "label": "25% down · 4 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 25.0,
        "years": 4
      }
    ]
  },
  "keeva": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "keeva-1",
        "label": "5% down · 5% after 3 months · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "month3Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "keeva-2",
        "label": "35% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "keeva-3",
        "label": "80% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 80,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "keeva-4",
        "label": "80% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 80,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 5% after 3 months · 8 years equal installments | 35% down · 8 years equal installments"
  },
  "keeva-6th-of-october": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "keeva-6th-of-october-1",
        "label": "5% down · 5% after 3 months · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "month3Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "keeva-6th-of-october-2",
        "label": "35% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "keeva-6th-of-october-3",
        "label": "80% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 80,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "keeva-6th-of-october-4",
        "label": "80% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 80,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 5% after 3 months · 8 years equal installments | 35% down · 8 years equal installments"
  },
  "kinda-residence": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "kinda-residence-1",
        "label": "15% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "kinda-residence-2",
        "label": "65% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 65,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "kinda-residence-3",
        "label": "90% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "15% down · 7 years equal installments"
  },
  "koun": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "koun-1",
        "label": "20% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "koun-2",
        "label": "25% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "koun-3",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "koun-4",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "koun-5",
        "label": "65% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 65,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "koun-6",
        "label": "70% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 70,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "20% down · 6 years equal installments | 25% down · 8 years equal installments | 30% down · 6 years equal installments"
  },
  "la-mirada": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "la-mirada-1",
        "label": "0% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 0.0,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "la-mirada-2",
        "label": "5% down · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 9,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "la-mirada-3",
        "label": "10% down · 11 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 11,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "la-mirada-4",
        "label": "20% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "la-mirada-5",
        "label": "55% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 55,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "la-mirada-6",
        "label": "70% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 70,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "la-vista-bay-east": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "la-vista-bay-east-1",
        "label": "5% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "la-vista-bay-east-2",
        "label": "20% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "la-vista-bay-east-3",
        "label": "20% down · 4 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "la-vista-bay-east-4",
        "label": "70% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 70,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "la-vista-bay-east-5",
        "label": "80% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 80,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 7 years equal installments | 20% down · 5 years equal installments | 20% down · 4 years equal installments"
  },
  "la-vista-cascada": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "la-vista-cascada-1",
        "label": "35% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "la-vista-city": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "la-vista-city-1",
        "label": "20% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "la-vista-city-2",
        "label": "50% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "la-vista-city-3",
        "label": "90% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "20% down · 5 years equal installments"
  },
  "la-vista-gardens": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "la-vista-gardens-1",
        "label": "5% down · 2% after 3 months · 2% after 6 months · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "month3Pct": 2,
        "month6Pct": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "la-vista-gardens-2",
        "label": "5% down · 2% after 3 months · 2% after 6 months · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 7,
        "month3Pct": 2,
        "month6Pct": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "la-vista-gardens-3",
        "label": "10% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 2% after 3 months · 2% after 6 months · 8 years equal installments | 5% down · 2% after 3 months · 2% after 6 months · 7 years equal installments | 10% down · 5 years equal installments"
  },
  "la-vista-ras-el-hekma": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "la-vista-ras-el-hekma-1",
        "label": "20% down · 4 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "la-vista-ras-el-hekma-2",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "la-vista-ras-el-hekma-3",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "la-vista-ras-el-hekma-4",
        "label": "15% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 15,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "20% down · 4 years equal installments | 30% down · 6 years equal installments | 35% down · 6 years equal installments"
  },
  "la-vista-ray": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "la-vista-ray-1",
        "label": "5% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 6 years equal installments"
  },
  "la-vista-topaz": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "la-vista-topaz-1",
        "label": "5% down · 2% after 3 months · 2% after 6 months · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "month3Pct": 2,
        "month6Pct": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "la-vista-topaz-2",
        "label": "5% down · 2% after 3 months · 2% after 6 months · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 7,
        "month3Pct": 2,
        "month6Pct": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "la-vista-topaz-3",
        "label": "10% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 2% after 3 months · 2% after 6 months · 8 years equal installments | 5% down · 2% after 3 months · 2% after 6 months · 7 years equal installments | 10% down · 5 years equal installments"
  },
  "lake-view-residence": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "lake-view-residence-1",
        "label": "90% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "lake-view-residence-2",
        "label": "95% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 95,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "lavenir": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "lavenir-1",
        "label": "10% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "10% down · 10 years equal installments"
  },
  "lyv": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "lyv-1",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "lyv-2",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "lyv-3",
        "label": "40% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "lyv-4",
        "label": "45% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "30% down · 6 years equal installments | 35% down · 6 years equal installments"
  },
  "madinaty": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "madinaty-1",
        "label": "25% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "madinaty-2",
        "label": "30% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "madinaty-3",
        "label": "30% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "madinaty-4",
        "label": "35% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "madinaty-5",
        "label": "40% down · 7 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "madinaty-6",
        "label": "60% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "25% down · 8 years equal installments | 30% down · 8 years equal installments | 30% down · 7 years equal installments"
  },
  "makadi-heights": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "makadi-heights-1",
        "label": "25% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "makadi-heights-2",
        "label": "45% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "makadi-heights-3",
        "label": "70% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 70,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "25% down · 5 years equal installments"
  },
  "marassi": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "marassi-1",
        "label": "90% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "marassi-2",
        "label": "95% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 95,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "marassi-3",
        "label": "5% down · 8 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8
      }
    ]
  },
  "marassi-red-sea": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "marassi-red-sea-1",
        "label": "20% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "marassi-red-sea-2",
        "label": "25% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "marassi-red-sea-3",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "marassi-red-sea-4",
        "label": "30% down · 4 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "marassi-red-sea-5",
        "label": "25% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "20% down · 5 years equal installments | 25% down · 6 years equal installments | 30% down · 6 years equal installments"
  },
  "marsa-baghush": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "marsa-baghush-1",
        "label": "10% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "marsa-baghush-2",
        "label": "10% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "marsa-baghush-3",
        "label": "60% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "marsa-baghush-4",
        "label": "70% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 70,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "10% down · 8 years equal installments | 10% down · 7 years equal installments"
  },
  "masaya": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "masaya-1",
        "label": "10% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "masaya-2",
        "label": "80% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 80,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "masaya-3",
        "label": "85% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 85,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "10% down · 8 years equal installments"
  },
  "mazarine": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "mazarine-1",
        "label": "25% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mazarine-2",
        "label": "35% down · 11 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 11,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mazarine-3",
        "label": "45% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mazarine-4",
        "label": "90% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "25% down · 7 years equal installments | 35% down · 11 years equal installments"
  },
  "mazarine-hub-new-alamein": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "mazarine-hub-new-alamein-1",
        "label": "5% down · 5% after 3 months · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 3,
        "month3Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "mist": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "mist-1",
        "label": "5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mist-2",
        "label": "15% down · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15,
        "years": 9,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mist-3",
        "label": "25% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 10 years equal installments | 15% down · 9 years equal installments | 25% down · 6 years equal installments"
  },
  "mivida": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "mivida-1",
        "label": "30% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mivida-2",
        "label": "35% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mivida-3",
        "label": "75% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 75,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mivida-4",
        "label": "95% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 95,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mivida-5",
        "label": "5% down · 8 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8
      }
    ],
    "text": "30% down · 5 years equal installments | 35% down · 5 years equal installments"
  },
  "mountain-view-1-1": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "mountain-view-1-1-1",
        "label": "20% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mountain-view-1-1-2",
        "label": "75% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 75,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mountain-view-1-1-3",
        "label": "80% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 80,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "20% down · 5 years equal installments"
  },
  "mountain-view-chillout-park": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "mountain-view-chillout-park-1",
        "label": "10% down · 5% after 6 months · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 7,
        "month6Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mountain-view-chillout-park-2",
        "label": "85% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 85,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mountain-view-chillout-park-3",
        "label": "90% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "10% down · 5% after 6 months · 7 years equal installments"
  },
  "mountain-view-hyde-park": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "mountain-view-hyde-park-1",
        "label": "15% down · 5% after 6 months · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15,
        "years": 7,
        "month6Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "15% down · 5% after 6 months · 7 years equal installments"
  },
  "mountain-view-icity": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "mountain-view-icity-1",
        "label": "15% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15.0,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mountain-view-icity-2",
        "label": "25% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mountain-view-icity-3",
        "label": "85% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 85,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mountain-view-icity-4",
        "label": "90% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "mountain-view-icity-october": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "mountain-view-icity-october-1",
        "label": "20% down · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 9,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mountain-view-icity-october-2",
        "label": "30% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mountain-view-icity-october-3",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mountain-view-icity-october-4",
        "label": "35% down · 4 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mountain-view-icity-october-5",
        "label": "50% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mountain-view-icity-october-6",
        "label": "90% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "20% down · 9 years equal installments | 30% down · 7 years equal installments | 35% down · 6 years equal installments"
  },
  "mountain-view-ras-el-hekma": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "mountain-view-ras-el-hekma-1",
        "label": "15% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mountain-view-ras-el-hekma-2",
        "label": "20% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mountain-view-ras-el-hekma-3",
        "label": "25% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mountain-view-ras-el-hekma-4",
        "label": "30% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mountain-view-ras-el-hekma-5",
        "label": "90% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mountain-view-ras-el-hekma-6",
        "label": "95% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 95,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "15% down · 8 years equal installments | 20% down · 8 years equal installments | 25% down · 7 years equal installments"
  },
  "murano": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "murano-1",
        "label": "25% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "murano-2",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "murano-3",
        "label": "40% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 6,
        "approximate": true
      },
      {
        "id": "murano-4",
        "label": "50% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "murano-5",
        "label": "5% down · 7 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 7
      }
    ],
    "text": "25% down · 7 years equal installments | 30% down · 6 years equal installments"
  },
  "naia-bay": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "naia-bay-1",
        "label": "70% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 70,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "naia-bay-2",
        "label": "90% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "naia-bay-3",
        "label": "10% down · 10 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 10
      }
    ]
  },
  "new-garden-city-r5": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "new-garden-city-r5-1",
        "label": "15% down · 11 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15.0,
        "years": 11,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "new-garden-city-r5-2",
        "label": "40% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "new-garden-city-r5-3",
        "label": "50% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "15% down · 11 years equal installments"
  },
  "nmq": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "nmq-1",
        "label": "10% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "nmq-2",
        "label": "20% down · 5% after 3 months · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 9,
        "month3Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "nmq-3",
        "label": "25% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "nmq-4",
        "label": "55% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 55,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "10% down · 10 years equal installments | 20% down · 5% after 3 months · 9 years equal installments | 25% down · 7 years equal installments"
  },
  "nyoum-october": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "nyoum-october-1",
        "label": "15% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "nyoum-october-2",
        "label": "30% down · 4 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "nyoum-october-3",
        "label": "50% down · 7 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "nyoum-october-4",
        "label": "90% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "15% down · 8 years equal installments | 30% down · 4 years equal installments"
  },
  "one-hyde-park-new-cairo": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "one-hyde-park-new-cairo-1",
        "label": "5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "one-hyde-park-new-cairo-2",
        "label": "5% down · 5% after 3 months · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "month3Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "one-hyde-park-new-cairo-3",
        "label": "5% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "one-hyde-park-new-cairo-4",
        "label": "5% down · 5% after 3 months · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "month3Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 10 years equal installments | 5% down · 5% after 3 months · 10 years equal installments | 5% down · 8 years equal installments"
  },
  "one33": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "one33-1",
        "label": "25% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "one33-2",
        "label": "30% down · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 9,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "one33-3",
        "label": "50% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "one33-4",
        "label": "60% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "one33-5",
        "label": "10% down · 8 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 8
      }
    ],
    "text": "25% down · 8 years equal installments | 30% down · 9 years equal installments"
  },
  "origami": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "origami-1",
        "label": "5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 10 years equal installments"
  },
  "origami-golf": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "origami-golf-1",
        "label": "10% down · 8 years (Back Loaded)",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 8,
        "installmentType": "Back Loaded",
        "approximate": true
      }
    ],
    "text": "10% down · 8 years (Back Loaded)"
  },
  "palm-hills-alexandria": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "palm-hills-alexandria-1",
        "label": "5% down · 10 years (Back Loaded)",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "installmentType": "Back Loaded",
        "approximate": true
      },
      {
        "id": "palm-hills-alexandria-2",
        "label": "5% down · 5% after 3 months · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 7,
        "month3Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "palm-hills-alexandria-3",
        "label": "50% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "palm-hills-alexandria-4",
        "label": "90% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 10 years (Back Loaded) | 5% down · 5% after 3 months · 7 years equal installments"
  },
  "palm-hills-new-alamein": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "palm-hills-new-alamein-1",
        "label": "95% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 95,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "palm-hills-new-alamein-2",
        "label": "95% down · 1 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 95,
        "years": 1,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "palm-hills-new-alamein-3",
        "label": "10% down · 8 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 8
      }
    ]
  },
  "palm-hills-new-cairo": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "palm-hills-new-cairo-1",
        "label": "20% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "palm-hills-new-cairo-2",
        "label": "25% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "palm-hills-new-cairo-3",
        "label": "25% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "palm-hills-new-cairo-4",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "palm-hills-new-cairo-5",
        "label": "50% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "palm-hills-new-cairo-6",
        "label": "50% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "palm-hills-october": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "palm-hills-october-1",
        "label": "10% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "palm-hills-october-2",
        "label": "45% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "10% down · 7 years equal installments"
  },
  "palm-parks": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "palm-parks-1",
        "label": "5% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "palm-parks-2",
        "label": "35% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "palm-parks-3",
        "label": "55% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 55,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "palm-parks-4",
        "label": "60% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 8 years equal installments | 35% down · 5 years equal installments"
  },
  "palmet": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "palmet-1",
        "label": "5% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 7 years equal installments"
  },
  "park-central-mostakbal-city": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "park-central-mostakbal-city-hassan-allam-1",
        "label": "0% down · 10 years · 40 quarterly installments (6% / 8% / 10% / 10% / 11% by year)",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 0,
        "years": 10,
        "installmentType": "Escalating quarterly"
      },
      {
        "id": "park-central-mostakbal-city-1",
        "label": "30% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "park-central-mostakbal-city-2",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "park-central-mostakbal-city-3",
        "label": "35% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "park-central-mostakbal-city-4",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "park-central-mostakbal-city-5",
        "label": "40% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "park-central-mostakbal-city-6",
        "label": "45% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "park-central-mostakbal-city-7",
        "label": "5% down · 10 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10
      }
    ],
    "text": "30% down · 8 years equal installments | 30% down · 6 years equal installments | 35% down · 7 years equal installments | 0% down · 10 years · 40 quarterly installments, 6% year 1, 8% year 2, 10% years 3-4, 11% years 5-10. Applies to all Hassan Allam projects except Gouna, AM:PM, Xchange and early delivery units; early delivery units are not included."
  },
  "patio-5-east": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "patio-5-east-1",
        "label": "20% down · 4 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "patio-5-east-2",
        "label": "60% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "patio-5-east-3",
        "label": "60% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "patio-casa": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "patio-casa-1",
        "label": "20% down · 4 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "patio-hills": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "patio-hills-1",
        "label": "5% down · 2% after 3 months · 2% after 6 months · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "month3Pct": 2,
        "month6Pct": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "patio-hills-2",
        "label": "25% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "patio-hills-3",
        "label": "30% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "patio-hills-4",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "patio-jade": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "patio-jade-1",
        "label": "5% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "patio-oro": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "patio-oro-1",
        "label": "30% down · 4 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "30% down · 4 years equal installments"
  },
  "patio-prime": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "patio-prime-1",
        "label": "20% down · 4 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "patio-prime-2",
        "label": "70% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 70,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "patio-prime-3",
        "label": "90% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "patio-vida": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "patio-vida-1",
        "label": "25% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "patio-vida-2",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "patio-vida-3",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "patio-vida-4",
        "label": "45% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "patio-zahraa": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "patio-zahraa-1",
        "label": "25% down · 4 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "25% down · 4 years equal installments"
  },
  "phnc-commercial": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "phnc-commercial-1",
        "label": "5% down · 5% after 3 months · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "month3Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "phnc-commercial-2",
        "label": "40% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "phnc-commercial-3",
        "label": "60% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 5% after 3 months · 8 years equal installments"
  },
  "playa": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "playa-1",
        "label": "15% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "playa-2",
        "label": "20% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "playa-3",
        "label": "30% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "playa-4",
        "label": "60% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "playa-5",
        "label": "65% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 65,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "15% down · 6 years equal installments | 20% down · 6 years equal installments | 30% down · 5 years equal installments"
  },
  "px": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "px-1",
        "label": "25% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "px-2",
        "label": "30% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "px-3",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "px-4",
        "label": "35% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "px-5",
        "label": "40% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "px-6",
        "label": "45% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "q-bay": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "q-bay-1",
        "label": "10% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "q-bay-2",
        "label": "15% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15.0,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "10% down · 8 years equal installments | 15% down · 8 years equal installments"
  },
  "rai-valleys": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "rai-valleys-1",
        "label": "10% down · 5% after 3 months · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 8,
        "month3Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "rai-valleys-2",
        "label": "40% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "ramla": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "ramla-1",
        "label": "25% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "ramla-2",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "ramla-3",
        "label": "55% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 55,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "ramla-4",
        "label": "60% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "25% down · 7 years equal installments | 30% down · 6 years equal installments"
  },
  "riv-amwaj": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "riv-amwaj-1",
        "label": "10% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "rock-eden": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "rock-eden-1",
        "label": "7.5% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 7.5,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "rock-gold": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "rock-gold-1",
        "label": "20% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "20% down · 6 years equal installments"
  },
  "rock-vera": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "rock-vera-1",
        "label": "7.5% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 7.5,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "7.5% down · 8 years equal installments"
  },
  "sadaf": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "sadaf-1",
        "label": "5% down · 5% after 3 months · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "month3Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "sadaf-2",
        "label": "10% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 5% after 3 months · 10 years equal installments | 10% down · 10 years equal installments"
  },
  "safa-medi-plex-phase-2": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "safa-medi-plex-phase-2-1",
        "label": "10% down · 5% on delivery · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 8,
        "deliveryPct": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "salt-marina": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "salt-marina-1",
        "label": "5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "sarai": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "sarai-1",
        "label": "15% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "sarai-2",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "sarai-3",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "sarai-4",
        "label": "35% down · 4 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "sarai-5",
        "label": "45% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "sarai-6",
        "label": "55% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 55,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "15% down · 10 years equal installments | 30% down · 6 years equal installments | 35% down · 6 years equal installments"
  },
  "sealine-seashore": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "sealine-seashore-1",
        "label": "5% down · 5% after 3 months · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "month3Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 5% after 3 months · 8 years equal installments"
  },
  "seashell-ras-el-hekma": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "seashell-ras-el-hekma-1",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "seashell-ras-el-hekma-2",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "seashell-ras-el-hekma-3",
        "label": "35% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "seashell-ras-el-hekma-4",
        "label": "45% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "seashell-ras-el-hekma-5",
        "label": "50% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "seashell-ras-el-hekma-6",
        "label": "5% down · 7 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 7
      }
    ],
    "text": "30% down · 6 years equal installments | 35% down · 6 years equal installments | 35% down · 5 years equal installments"
  },
  "seazen": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "seazen-1",
        "label": "25% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "seazen-2",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "seazen-3",
        "label": "40% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "seazen-4",
        "label": "75% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 75,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "25% down · 6 years equal installments | 35% down · 6 years equal installments"
  },
  "selina-carnelia": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "selina-carnelia-1",
        "label": "5% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "sheya-residence": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "sheya-residence-1",
        "label": "2.5% down · 12 years (Back Loaded)",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 2.5,
        "years": 12,
        "installmentType": "Back Loaded",
        "approximate": true
      },
      {
        "id": "sheya-residence-2",
        "label": "5% down · 12 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 12,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "2.5% down · 12 years (Back Loaded) | 5% down · 12 years equal installments"
  },
  "silversands": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "silversands-1",
        "label": "15% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15.0,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "silversands-2",
        "label": "25% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "silversands-3",
        "label": "25% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "silversands-4",
        "label": "35% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "silversands-5",
        "label": "50% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "silversands-6",
        "label": "55% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 55,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "15% down · 6 years equal installments | 25% down · 7 years equal installments | 25% down · 6 years equal installments"
  },
  "sky-condos": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "sky-condos-1",
        "label": "5% down · 10 years (Front Loaded)",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "installmentType": "Front Loaded",
        "approximate": true
      },
      {
        "id": "sky-condos-2",
        "label": "95% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 95,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 10 years (Front Loaded)"
  },
  "sodic-east": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "sodic-east-1",
        "label": "10% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "sodic-east-2",
        "label": "25% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "sodic-east-3",
        "label": "40% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "sodic-east-4",
        "label": "85% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 85,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "10% down · 10 years equal installments | 25% down · 7 years equal installments"
  },
  "solana-east": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "solana-east-1",
        "label": "35% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "solana-east-2",
        "label": "45% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "solana-east-3",
        "label": "50% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "solare": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "solare-1",
        "label": "25% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "solare-2",
        "label": "30% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "solare-3",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "solare-4",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "solare-5",
        "label": "40% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "solare-6",
        "label": "60% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "25% down · 7 years equal installments | 30% down · 8 years equal installments | 30% down · 6 years equal installments"
  },
  "soul": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "soul-1",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "soul-2",
        "label": "85% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 85,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "soul-3",
        "label": "90% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "soul-4",
        "label": "5% down · 8 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8
      }
    ],
    "text": "30% down · 6 years equal installments"
  },
  "stella-heights": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "stella-heights-1",
        "label": "70% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 70,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "stella-heights-2",
        "label": "80% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 80,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "stella-heights-3",
        "label": "5% down · 7 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 7
      }
    ]
  },
  "stoda": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "stoda-1",
        "label": "20% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "stoda-2",
        "label": "45% down · 9 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 9,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "stoda-3",
        "label": "45% down · 8 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "20% down · 10 years equal installments"
  },
  "stone-residence": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "stone-residence-1",
        "label": "2.5% down · 2% after 3 months · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 2.5,
        "years": 10,
        "month3Pct": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "stone-residence-2",
        "label": "20% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 5,
        "approximate": true
      },
      {
        "id": "stone-residence-3",
        "label": "85% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 85,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "stone-residence-4",
        "label": "85% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 85,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "sun-capital": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "sun-capital-1",
        "label": "25% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "sun-capital-2",
        "label": "35% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "sun-capital-3",
        "label": "50% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "sun-capital-4",
        "label": "70% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 70,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "sun-capital-5",
        "label": "10% down · 8 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 8
      }
    ],
    "text": "25% down · 8 years equal installments | 35% down · 7 years equal installments"
  },
  "swanlake-residences-new-cairo": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "swanlake-residences-new-cairo-hassan-allam-1",
        "label": "0% down · 10 years · 40 quarterly installments (6% / 8% / 10% / 10% / 11% by year)",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 0,
        "years": 10,
        "installmentType": "Escalating quarterly"
      },
      {
        "id": "swanlake-residences-new-cairo-1",
        "label": "25% down · 4 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "swanlake-residences-new-cairo-2",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "swanlake-residences-new-cairo-3",
        "label": "45% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "swanlake-residences-new-cairo-4",
        "label": "90% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "swanlake-residences-new-cairo-5",
        "label": "5% down · 10 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10
      }
    ],
    "text": "25% down · 4 years equal installments | 35% down · 6 years equal installments | 0% down · 10 years · 40 quarterly installments, 6% year 1, 8% year 2, 10% years 3-4, 11% years 5-10. Applies to all Hassan Allam projects except Gouna, AM:PM, Xchange and early delivery units; early delivery units are not included."
  },
  "taj-city": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "taj-city-1",
        "label": "20% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "taj-city-2",
        "label": "30% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "taj-city-3",
        "label": "35% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "taj-city-4",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "taj-city-5",
        "label": "45% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "taj-city-6",
        "label": "50% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "20% down · 10 years equal installments | 30% down · 7 years equal installments | 35% down · 7 years equal installments"
  },
  "talala": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "talala-1",
        "label": "5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "talala-2",
        "label": "15% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "talala-3",
        "label": "20% down · 11 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 11,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "talala-4",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "talala-5",
        "label": "50% down · 8 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "talala-6",
        "label": "50% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "telal-east": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "telal-east-1",
        "label": "25% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "telal-east-2",
        "label": "25% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "telal-east-3",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "telal-east-4",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "telal-east-5",
        "label": "40% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "telal-east-6",
        "label": "65% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 65,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "telal-shores": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "telal-shores-1",
        "label": "5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "telal-shores-2",
        "label": "45% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "telal-shores-3",
        "label": "50% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "telal-sokhna": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "telal-sokhna-1",
        "label": "25% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "telal-sokhna-2",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "telal-sokhna-3",
        "label": "70% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 70,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "telal-sokhna-4",
        "label": "80% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 80,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "25% down · 6 years equal installments | 35% down · 6 years equal installments"
  },
  "telal-soul": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "telal-soul-1",
        "label": "5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "telal-soul-2",
        "label": "5% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "approximate": true
      }
    ]
  },
  "the-brooks": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "the-brooks-1",
        "label": "5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "the-brooks-2",
        "label": "20% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "the-brooks-3",
        "label": "70% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 70,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "the-brooks-4",
        "label": "75% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 75,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "the-butterfly": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "the-butterfly-1",
        "label": "2.5% down · 12 years (Back Loaded)",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 2.5,
        "years": 12,
        "installmentType": "Back Loaded",
        "approximate": true
      },
      {
        "id": "the-butterfly-2",
        "label": "25% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "the-butterfly-3",
        "label": "40% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "the-butterfly-4",
        "label": "65% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 65,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "the-gate-new-alamein": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "the-gate-new-alamein-1",
        "label": "90% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "the-gate-new-alamein-2",
        "label": "95% down · 1 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 95,
        "years": 1,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "the-gate-new-alamein-3",
        "label": "5% down · 7 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 7
      }
    ]
  },
  "the-gray-laguna-the-boulevard": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "the-gray-laguna-the-boulevard-1",
        "label": "5% down · 5% after 3 months · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "month3Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "the-gray-laguna-the-boulevard-2",
        "label": "5% down · 5% after 3 months · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "month3Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "the-hillage": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "the-hillage-1",
        "label": "5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "the-hillage-2",
        "label": "5% down · 5% after 6 months · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "month6Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 10 years equal installments | 5% down · 5% after 6 months · 10 years equal installments"
  },
  "the-islands": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "the-islands-1",
        "label": "25% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "the-islands-2",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "the-islands-3",
        "label": "35% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "the-islands-4",
        "label": "50% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "25% down · 7 years equal installments | 30% down · 6 years equal installments | 35% down · 5 years equal installments"
  },
  "the-lynks": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "the-lynks-1",
        "label": "5% down · 5% after 3 months · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "month3Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 5% after 3 months · 10 years equal installments"
  },
  "the-med": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "the-med-1",
        "label": "7.5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 7.5,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "the-med-2",
        "label": "30% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "the-med-3",
        "label": "45% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "the-med-4",
        "label": "50% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "7.5% down · 10 years equal installments | 30% down · 7 years equal installments"
  },
  "the-mornings": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "the-mornings-1",
        "label": "25% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "the-mornings-2",
        "label": "30% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "the-mornings-3",
        "label": "40% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "25% down · 6 years equal installments"
  },
  "the-valleys-mostakbal-city": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "the-valleys-mostakbal-city-hassan-allam-1",
        "label": "0% down · 10 years · 40 quarterly installments (6% / 8% / 10% / 10% / 11% by year)",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 0,
        "years": 10,
        "installmentType": "Escalating quarterly"
      },
      {
        "id": "the-valleys-mostakbal-city-1",
        "label": "35% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "the-valleys-mostakbal-city-2",
        "label": "45% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "the-valleys-mostakbal-city-3",
        "label": "50% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "35% down · 5 years equal installments | 0% down · 10 years · 40 quarterly installments, 6% year 1, 8% year 2, 10% years 3-4, 11% years 5-10. Applies to all Hassan Allam projects except Gouna, AM:PM, Xchange and early delivery units; early delivery units are not included."
  },
  "the-waterway-new-cairo": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "the-waterway-new-cairo-1",
        "label": "30% down · 4 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "the-waterway-new-cairo-2",
        "label": "75% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 75,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "the-waterway-new-cairo-3",
        "label": "10% down · 8 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 8
      }
    ],
    "text": "30% down · 4 years equal installments"
  },
  "trio": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "trio-1",
        "label": "5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "trio-2",
        "label": "10% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "trio-3",
        "label": "50% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "trio-4",
        "label": "70% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 70,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "uptown-cairo": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "uptown-cairo-1",
        "label": "45% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "uptown-cairo-2",
        "label": "55% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 55,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "uptown-cairo-3",
        "label": "5% down · 8 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8
      }
    ]
  },
  "v-levels": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "v-levels-1",
        "label": "50% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "v-levels-2",
        "label": "80% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 80,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "v-levels-3",
        "label": "10% down · 6 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 6
      }
    ]
  },
  "v40-district": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "v40-district-1",
        "label": "2.5% down · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 2.5,
        "years": 9,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "v40-district-2",
        "label": "5% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "2.5% down · 9 years equal installments | 5% down · 5 years equal installments"
  },
  "vea-new-cairo": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "vea-new-cairo-1",
        "label": "2.5% down · 2% after 3 months · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 2.5,
        "years": 10,
        "month3Pct": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "vea-new-cairo-2",
        "label": "2.5% down · 2% after 3 months · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 2.5,
        "years": 8,
        "month3Pct": 2,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "2.5% down · 2% after 3 months · 10 years equal installments | 2.5% down · 2% after 3 months · 8 years equal installments"
  },
  "vie-collective": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "vie-collective-1",
        "label": "10% down · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 9,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "vie-collective-2",
        "label": "10% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "vie-collective-3",
        "label": "10% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "vie-halo": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "vie-halo-1",
        "label": "10% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "village-de-la-capitale": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "village-de-la-capitale-1",
        "label": "2.5% down · 12 years (Back Loaded)",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 2.5,
        "years": 12,
        "installmentType": "Back Loaded",
        "approximate": true
      },
      {
        "id": "village-de-la-capitale-2",
        "label": "15% down · 11 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15.0,
        "years": 11,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "2.5% down · 12 years (Back Loaded) | 15% down · 11 years equal installments"
  },
  "village-west": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "village-west-1",
        "label": "15% down · 4 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "village-west-2",
        "label": "60% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "village-west-3",
        "label": "75% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 75,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "villette": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "villette-1",
        "label": "75% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 75,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "villette-2",
        "label": "95% down · 1 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 95,
        "years": 1,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "vinci": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "vinci-1",
        "label": "0% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 0.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "vinci-2",
        "label": "5% down · 10% after 3 months · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 9,
        "month3Pct": 10,
        "approximate": true
      },
      {
        "id": "vinci-3",
        "label": "50% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "vinci-4",
        "label": "60% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "0% down · 10 years equal installments | 5% down · 10% after 3 months · 9 years equal installments"
  },
  "vye-sodic": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "vye-sodic-1",
        "label": "35% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "vye-sodic-2",
        "label": "55% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 55,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "vye-sodic-3",
        "label": "60% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "w-signature": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "w-signature-1",
        "label": "10% down · 10% on delivery · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 7,
        "deliveryPct": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "w-signature-2",
        "label": "50% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "w-signature-3",
        "label": "70% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 70,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "w55": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "w55-1",
        "label": "10% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "youd": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "youd-1",
        "label": "20% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "youd-2",
        "label": "25% down · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 9,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "youd-3",
        "label": "25% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "youd-4",
        "label": "55% down · 8 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 55,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "youd-5",
        "label": "90% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "20% down · 8 years equal installments | 25% down · 9 years equal installments | 25% down · 8 years equal installments"
  },
  "zed-east": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "zed-east-1",
        "label": "20% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "zed-east-2",
        "label": "25% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "zed-east-3",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "zed-east-4",
        "label": "35% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "zed-east-5",
        "label": "45% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "zed-east-6",
        "label": "70% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 70,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "20% down · 7 years equal installments | 25% down · 7 years equal installments | 35% down · 6 years equal installments"
  },
  "zomra-east": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "zomra-east-1",
        "label": "5% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "zomra-east-2",
        "label": "20% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "zomra-east-3",
        "label": "25% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 8 years equal installments | 20% down · 10 years equal installments | 25% down · 7 years equal installments"
  },
  "alburouj": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "alburouj-1",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "alburouj-2",
        "label": "30% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "alburouj-3",
        "label": "40% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "alburouj-4",
        "label": "55% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 55,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "30% down · 6 years equal installments | 30% down · 5 years equal installments"
  },
  "azzar-islands": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "azzar-islands-1",
        "label": "55% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 55,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "azzar-islands-2",
        "label": "60% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "azzar-islands-3",
        "label": "5% down · 8 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8
      }
    ]
  },
  "beachfront-towers": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "beachfront-towers-1",
        "label": "40% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "beachfront-towers-2",
        "label": "60% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "beachfront-towers-new-alamein": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "beachfront-towers-new-alamein-1",
        "label": "40% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "beachfront-towers-new-alamein-2",
        "label": "60% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "chapters-residence": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "chapters-residence-1",
        "label": "5% down · 5% after 3 months · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "month3Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "chapters-residence-2",
        "label": "20% down · 12 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 12,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 5% after 3 months · 10 years equal installments | 20% down · 12 years equal installments"
  },
  "club-views": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "club-views-1",
        "label": "0% down · 12 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 0.0,
        "years": 12,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "club-views-2",
        "label": "2.5% down · 12 years (Back Loaded)",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 2.5,
        "years": 12,
        "installmentType": "Back Loaded",
        "approximate": true
      },
      {
        "id": "club-views-3",
        "label": "5% down · 12 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 12,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "0% down · 12 years equal installments | 2.5% down · 12 years (Back Loaded) | 5% down · 12 years equal installments"
  },
  "creek-town": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "creek-town-1",
        "label": "10% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "creek-town-2",
        "label": "15% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "creek-town-3",
        "label": "65% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 65,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "creek-town-4",
        "label": "90% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "el-patio-townside": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "el-patio-townside-1",
        "label": "5% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "el-patio-townside-2",
        "label": "12.5% down · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 12.5,
        "years": 9,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "elm-tree-park": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "elm-tree-park-1",
        "label": "2.5% down · 12 years (Back Loaded)",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 2.5,
        "years": 12,
        "installmentType": "Back Loaded",
        "approximate": true
      },
      {
        "id": "elm-tree-park-2",
        "label": "12.5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 12.5,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "2.5% down · 12 years (Back Loaded) | 12.5% down · 10 years equal installments"
  },
  "marbay-ras-el-hekma": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "marbay-ras-el-hekma-1",
        "label": "25% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "marbay-ras-el-hekma-2",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "marbay-ras-el-hekma-3",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "marbay-ras-el-hekma-4",
        "label": "35% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "marbay-ras-el-hekma-5",
        "label": "40% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "marbay-ras-el-hekma-6",
        "label": "45% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "marresidence": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "marresidence-1",
        "label": "7.5% down · 8% on delivery · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 7.5,
        "years": 8,
        "deliveryPct": 8,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "7.5% down · 8% on delivery · 8 years equal installments"
  },
  "marville": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "marville-1",
        "label": "30% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "marville-2",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "marville-3",
        "label": "45% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "marville-4",
        "label": "50% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "30% down · 7 years equal installments | 35% down · 6 years equal installments"
  },
  "monte-napoleone": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "monte-napoleone-1",
        "label": "30% down · 4 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "monte-napoleone-2",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "monte-napoleone-3",
        "label": "75% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 75,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "monte-napoleone-4",
        "label": "85% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 85,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "30% down · 4 years equal installments | 35% down · 6 years equal installments"
  },
  "mountain-view-chillout": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "mountain-view-chillout-1",
        "label": "10% down · 5% after 6 months · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 7,
        "month6Pct": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mountain-view-chillout-2",
        "label": "85% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 85,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mountain-view-chillout-3",
        "label": "90% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "mountain-view-mv4": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "mountain-view-mv4-1",
        "label": "10% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mountain-view-mv4-2",
        "label": "60% down · 7 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "mountain-view-mv4-3",
        "label": "75% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 75,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "10% down · 6 years equal installments"
  },
  "sodic-the-estates": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "sodic-the-estates-1",
        "label": "10% down · 5% after 6 months · 10 years (Front Loaded)",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 10,
        "month6Pct": 5,
        "installmentType": "Front Loaded",
        "approximate": true
      },
      {
        "id": "sodic-the-estates-2",
        "label": "80% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 80,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "sodic-the-estates-3",
        "label": "95% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 95,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "10% down · 5% after 6 months · 10 years (Front Loaded)"
  },
  "south-med": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "south-med-1",
        "label": "20% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "south-med-2",
        "label": "25% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "south-med-3",
        "label": "30% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "south-med-4",
        "label": "35% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "south-med-5",
        "label": "40% down · 10 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "south-med-6",
        "label": "40% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "20% down · 10 years equal installments | 25% down · 10 years equal installments | 30% down · 10 years equal installments"
  },
  "swanlake-west": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "swanlake-west-hassan-allam-1",
        "label": "0% down · 10 years · 40 quarterly installments (6% / 8% / 10% / 10% / 11% by year)",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 0,
        "years": 10,
        "installmentType": "Escalating quarterly"
      },
      {
        "id": "swanlake-west-1",
        "label": "12.5% down · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 12.5,
        "years": 9,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "swanlake-west-2",
        "label": "45% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "swanlake-west-3",
        "label": "50% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "12.5% down · 9 years equal installments | 0% down · 10 years · 40 quarterly installments, 6% year 1, 8% year 2, 10% years 3-4, 11% years 5-10. Applies to all Hassan Allam projects except Gouna, AM:PM, Xchange and early delivery units; early delivery units are not included."
  },
  "zed-towers": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "zed-towers-1",
        "label": "35% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "zed-towers-2",
        "label": "45% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "zed-towers-3",
        "label": "55% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 55,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "zed-towers-4",
        "label": "10% down · 8 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 8
      }
    ],
    "text": "35% down · 8 years equal installments"
  },
  "aliva": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "aliva-1",
        "label": "25% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "aliva-2",
        "label": "30% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "aliva-3",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "aliva-4",
        "label": "35% down · 5 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "aliva-5",
        "label": "45% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "aliva-6",
        "label": "50% down · 5 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 5,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "25% down · 8 years equal installments | 30% down · 7 years equal installments | 35% down · 6 years equal installments"
  },
  "hyde-park-north-seashore": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "hyde-park-north-seashore-1",
        "label": "20% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hyde-park-north-seashore-2",
        "label": "25% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hyde-park-north-seashore-3",
        "label": "30% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hyde-park-north-seashore-4",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hyde-park-north-seashore-5",
        "label": "40% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "hyde-park-north-seashore-6",
        "label": "45% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 45,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "20% down · 7 years equal installments | 25% down · 8 years equal installments | 30% down · 6 years equal installments"
  },
  "palm-hills-jirian": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "palm-hills-jirian-1",
        "label": "12.5% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 12.5,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "palm-hills-jirian-2",
        "label": "20% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "palm-hills-jirian-3",
        "label": "20% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "palm-hills-jirian-4",
        "label": "25% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "12.5% down · 8 years equal installments | 20% down · 8 years equal installments | 20% down · 7 years equal installments"
  },
  "zoya": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "zoya-1",
        "label": "5% down · 5% after 3 months · 10% on delivery · 8 years (Back Loaded)",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 8,
        "month3Pct": 5,
        "deliveryPct": 10,
        "installmentType": "Back Loaded",
        "approximate": true
      },
      {
        "id": "zoya-2",
        "label": "10% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "zoya-3",
        "label": "10% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "zoya-4",
        "label": "30% down · 4 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "zoya-5",
        "label": "55% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 55,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "zoya-6",
        "label": "75% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 75,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "5% down · 5% after 3 months · 10% on delivery · 8 years (Back Loaded) | 10% down · 7 years equal installments | 10% down · 6 years equal installments"
  },
  "101-premium-compound": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "101-premium-compound-1",
        "label": "20% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "101-premium-compound-2",
        "label": "20% down · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 9,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "101-premium-compound-3",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "101-premium-compound-4",
        "label": "40% down · 8 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "101-premium-compound-5",
        "label": "40% down · 6 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 40,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "bamboo-iii": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "bamboo-iii-1",
        "label": "5% down · 10 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 10,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "bamboo-iii-2",
        "label": "15% down · 9 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 15.0,
        "years": 9,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "bamboo-iii-3",
        "label": "25% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 25,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "bamboo-iii-4",
        "label": "30% down · 8 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 30,
        "years": 8,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "bamboo-iii-5",
        "label": "95% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 95,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "caesar-sodic": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "caesar-sodic-1",
        "label": "60% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "caesar-sodic-2",
        "label": "10% down · 8 years equal installments",
        "kind": "launch",
        "type": "installment",
        "downPaymentPct": 10.0,
        "years": 8
      }
    ]
  },
  "elan": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "elan-1",
        "label": "2.5% down · 12 years (Back Loaded)",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 2.5,
        "years": 12,
        "installmentType": "Back Loaded",
        "approximate": true
      },
      {
        "id": "elan-2",
        "label": "5% down · 12 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 5.0,
        "years": 12,
        "installmentType": "Equal",
        "approximate": true
      }
    ],
    "text": "2.5% down · 12 years (Back Loaded) | 5% down · 12 years equal installments"
  },
  "il-latini-city-edge": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "il-latini-city-edge-1",
        "label": "20% down · 7 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 20,
        "years": 7,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "il-latini-city-edge-2",
        "label": "35% down · 6 years equal installments",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 35,
        "years": 6,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "il-latini-city-edge-3",
        "label": "50% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "il-latini-city-edge-4",
        "label": "60% down · 4 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 60,
        "years": 4,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "north-edge-towers": {
    "verifiedAt": "2026-11-25",
    "plans": [
      {
        "id": "north-edge-towers-1",
        "label": "50% down · 3 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 50,
        "years": 3,
        "installmentType": "Equal",
        "approximate": true
      },
      {
        "id": "north-edge-towers-2",
        "label": "90% down · 2 years equal installments",
        "kind": "resale",
        "type": "installment",
        "downPaymentPct": 90,
        "years": 2,
        "installmentType": "Equal",
        "approximate": true
      }
    ]
  },
  "swan-lake": {
    "verifiedAt": "2026-12-06",
    "plans": [
      {
        "id": "swan-lake-hassan-allam-1",
        "label": "0% down · 10 years · 40 quarterly installments (6% / 8% / 10% / 10% / 11% by year)",
        "kind": "developer",
        "type": "installment",
        "downPaymentPct": 0,
        "years": 10,
        "installmentType": "Escalating quarterly"
      }
    ],
    "text": "0% down · 10 years · 40 quarterly installments, 6% year 1, 8% year 2, 10% years 3-4, 11% years 5-10. Applies to all Hassan Allam projects except Gouna, AM:PM, Xchange and early delivery units; early delivery units are not included."
  }
};
