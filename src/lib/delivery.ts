export interface DeliveryInfo {
  label: string; // "Delivered" | "RTM (Immediate)" | "Off-Plan (In 2 Years / 2028)" | etc.
  category: "delivered" | "rtm" | "offplan" | "mixed";
  shortLabel: string; // "Delivered" | "RTM (Immediate)" | "Off-Plan (2028)"
  yearsRemaining?: number;
}

const CURRENT_YEAR = 2026;

export function isReadyToMove(
  deliveryYear?: number,
  deliveryNote?: string,
  compoundStatus?: string
): boolean {
  if (compoundStatus?.toLowerCase() === "rtm") return true;
  const note = (deliveryNote || "").toLowerCase();
  if (note.includes("rtm") || note.includes("ready to move") || note.includes("immediate") || note.includes("ready")) {
    return true;
  }
  if (deliveryYear && deliveryYear <= CURRENT_YEAR) return true;
  return false;
}

export function hasRTMUnits(
  compound?: { deliveryYear?: number; status?: string },
  availability?: { breakdown?: { deliveryNote?: string; units?: { deliveryNote?: string }[] }[] }
): boolean {
  if (compound?.status?.toLowerCase() === "rtm") return true;
  if (compound?.deliveryYear && compound.deliveryYear <= CURRENT_YEAR) return true;
  if (!availability?.breakdown) return false;
  return availability.breakdown.some((b) =>
    (b.units || []).some((u) => isReadyToMove(compound?.deliveryYear, u.deliveryNote, compound?.status))
  );
}

export function hasOffPlanUnits(
  compound?: { deliveryYear?: number; status?: string },
  availability?: { breakdown?: { deliveryNote?: string; units?: { deliveryNote?: string }[] }[] }
): boolean {
  if (compound?.status?.toLowerCase() === "off-plan") return true;
  if (compound?.deliveryYear && compound.deliveryYear > CURRENT_YEAR) return true;
  if (!availability?.breakdown) return false;
  return availability.breakdown.some((b) =>
    (b.units || []).some((u) => !isReadyToMove(compound?.deliveryYear, u.deliveryNote, compound?.status))
  );
}

export function formatDeliveryStatus(
  deliveryNote?: string,
  deliveryYear?: number,
  compoundStatus?: string,
  hasMixedAvailability?: boolean
): DeliveryInfo {
  if (hasMixedAvailability) {
    return {
      label: "RTM & Off-Plan Available",
      category: "mixed",
      shortLabel: "RTM & Off-Plan",
    };
  }

  const noteLower = (deliveryNote || "").toLowerCase().trim();
  const statusLower = (compoundStatus || "").toLowerCase().trim();

  // Check Delivered status
  if (
    noteLower.includes("delivered") ||
    statusLower.includes("delivered") ||
    (deliveryYear && deliveryYear <= 2025)
  ) {
    return {
      label: "Delivered (Handed Over)",
      category: "delivered",
      shortLabel: "Delivered",
      yearsRemaining: 0,
    };
  }

  // Check Ready to Move (RTM)
  if (
    statusLower === "rtm" ||
    noteLower.includes("rtm") ||
    noteLower.includes("ready to move") ||
    noteLower.includes("immediate") ||
    noteLower.includes("ready") ||
    (deliveryYear && deliveryYear === CURRENT_YEAR)
  ) {
    if (noteLower.includes("month")) {
      const match = noteLower.match(/(\d+)\s*month/);
      if (match) {
        const months = match[1];
        return {
          label: `RTM (In ${months} Months)`,
          category: "rtm",
          shortLabel: `RTM (${months} Mo)`,
          yearsRemaining: 0,
        };
      }
    }
    return {
      label: "RTM (Immediate Delivery)",
      category: "rtm",
      shortLabel: "RTM (Immediate)",
      yearsRemaining: 0,
    };
  }

  // Check Off-Plan delivery year / note. A row's own note wins over the project's year:
  // a phase that says "1.5 Years" must not be printed as the project's 2028, and a build
  // time stated in half years is kept as stated, not rounded to 2.
  let targetYear = deliveryYear;
  let statedYears: number | undefined;

  // Only a note is read this way. Some callers pass a project's whole blurb, and a
  // sentence that mentions "installments up to 8 years" is not a delivery date.
  const note = (deliveryNote || "").trim();
  // A note that names one build time ("1.5 Years", "4 Years") is the row's own answer.
  // A range ("1 to 4.5 years", "2 & 3 years") names several, so the project's year stands.
  const noteIsDelivery =
    note.length > 0 && note.length <= 40 && !/\bto\b|&/i.test(note);
  if (noteIsDelivery) {
    const yearMatch = note.match(/\b(202[6-9]|203[0-5])\b/);
    const yearCountMatch = note.match(/(\d+(\.\d+)?)\s*year/i);
    if (yearMatch) {
      targetYear = parseInt(yearMatch[1], 10);
    } else if (yearCountMatch) {
      statedYears = parseFloat(yearCountMatch[1]);
      targetYear = CURRENT_YEAR + Math.ceil(statedYears);
    }
  }

  if (targetYear && targetYear > CURRENT_YEAR) {
    const yearsRemaining = targetYear - CURRENT_YEAR;
    const yearText =
      statedYears !== undefined
        ? `${statedYears} ${statedYears === 1 ? "Year" : "Years"}`
        : yearsRemaining === 1
          ? "1 Year"
          : `${yearsRemaining} Years`;
    return {
      label: `Off-Plan (In ${yearText} / ${targetYear})`,
      category: "offplan",
      shortLabel: `Off-Plan (${targetYear})`,
      yearsRemaining,
    };
  }

  if (targetYear && targetYear <= CURRENT_YEAR) {
    return {
      label: "RTM (Immediate Delivery)",
      category: "rtm",
      shortLabel: "RTM (Immediate)",
      yearsRemaining: 0,
    };
  }

  // Default fallback if unknown
  return {
    label: "Off-Plan (Schedule Pending)",
    category: "offplan",
    shortLabel: "Off-Plan",
  };
}

/**
 * Delivery shown on cards and launch rows: the year, marked as an estimate when it was
 * worked out from the stated build time rather than printed by the developer, and TBC when
 * nothing is published. Never invents a year.
 */
export function deliveryYearLabel(deliveryYear?: number, derived?: boolean): string {
  if (!deliveryYear) return "TBC";
  return derived ? `${deliveryYear} est.` : String(deliveryYear);
}
