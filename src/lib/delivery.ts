export interface DeliveryInfo {
  label: string; // "Delivered" | "RTM (Immediate)" | "Off-Plan (In 2 Years / 2028)" | etc.
  category: "delivered" | "rtm" | "offplan" | "mixed";
  shortLabel: string; // "Delivered" | "RTM (Immediate)" | "Off-Plan (2028)"
  yearsRemaining?: number;
}

const CURRENT_YEAR = 2026;

/**
 * The year a note states, when it states one: "2028", "1.5 Years", "4 Years".
 *
 * Only a delivery statement is read this way. A range ("1 to 4.5 years") names several
 * dates, and a long sentence is prose rather than a date, so neither is read as one.
 */
function statedDelivery(note: string): { year: number; statedYears?: number } | null {
  const trimmed = note.trim();
  if (!trimmed || trimmed.length > 40 || /\bto\b|&/i.test(trimmed)) return null;
  const yearMatch = trimmed.match(/\b(202[6-9]|203[0-5])\b/);
  if (yearMatch) return { year: parseInt(yearMatch[1], 10) };
  const countMatch = trimmed.match(/(\d+(\.\d+)?)\s*year/i);
  if (countMatch) {
    const statedYears = parseFloat(countMatch[1]);
    return { year: CURRENT_YEAR + Math.ceil(statedYears), statedYears };
  }
  return null;
}

export function isReadyToMove(
  deliveryYear?: number,
  deliveryNote?: string,
  compoundStatus?: string
): boolean {
  // A row that states its own later date is not ready, whatever the project is marked as.
  const stated = statedDelivery(deliveryNote || "");
  if (stated && stated.year > CURRENT_YEAR) return false;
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
  const status = compound?.status?.toLowerCase();
  if (status === "off-plan") return true;
  // A project the developer marks ready is not made off-plan by an older year on its
  // record; only a phase that states its own later date is.
  if (status !== "rtm" && compound?.deliveryYear && compound.deliveryYear > CURRENT_YEAR) return true;
  if (!availability?.breakdown) return false;
  return availability.breakdown.some((b) =>
    (b.units || []).some((u) => !isReadyToMove(compound?.deliveryYear, u.deliveryNote, compound?.status))
  );
}

const DELIVERED: DeliveryInfo = {
  label: "Delivered (Handed Over)",
  category: "delivered",
  shortLabel: "Delivered",
  yearsRemaining: 0,
};

const RTM: DeliveryInfo = {
  label: "RTM (Immediate Delivery)",
  category: "rtm",
  shortLabel: "RTM (Immediate)",
  yearsRemaining: 0,
};

/**
 * What a reader is told about delivery, from the most specific fact available: the row's
 * own words first, then the project's record, and only then "unknown".
 *
 * The row wins because a phase can differ from its project: a phase inside a ready
 * project can still deliver later, and a ready phase can sit inside an off-plan project.
 * The project's record is used when the row says nothing about delivery, so a ready
 * project never reads as off-plan just because a sheet left a note like "Upon contract".
 */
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

  const note = (deliveryNote || "").trim();
  const noteLower = note.toLowerCase();
  const statusLower = (compoundStatus || "").toLowerCase().trim();

  // 1. Handed over.
  if (noteLower.includes("delivered") || statusLower.includes("delivered")) {
    return DELIVERED;
  }

  // 2. The row's own stated year or build time.
  const stated = statedDelivery(note);
  if (stated) {
    if (stated.year > CURRENT_YEAR) {
      const yearsRemaining = stated.year - CURRENT_YEAR;
      const yearText =
        stated.statedYears !== undefined
          ? `${stated.statedYears} ${stated.statedYears === 1 ? "Year" : "Years"}`
          : yearsRemaining === 1
            ? "1 Year"
            : `${yearsRemaining} Years`;
      return {
        label: `Off-Plan (In ${yearText} / ${stated.year})`,
        category: "offplan",
        shortLabel: `Off-Plan (${stated.year})`,
        yearsRemaining,
      };
    }
    return RTM;
  }

  // 3. The row's own ready words.
  if (
    noteLower.includes("rtm") ||
    noteLower.includes("ready to move") ||
    noteLower.includes("immediate") ||
    noteLower.includes("ready")
  ) {
    const monthMatch = noteLower.match(/(\d+)\s*month/);
    if (monthMatch) {
      return {
        label: `RTM (In ${monthMatch[1]} Months)`,
        category: "rtm",
        shortLabel: `RTM (${monthMatch[1]} Mo)`,
        yearsRemaining: 0,
      };
    }
    return RTM;
  }

  // 4. The project's own record, when the row says nothing about delivery.
  if (deliveryYear && deliveryYear <= 2025) return DELIVERED;
  if (statusLower === "rtm") return RTM;
  if (deliveryYear) {
    if (deliveryYear > CURRENT_YEAR) {
      const yearsRemaining = deliveryYear - CURRENT_YEAR;
      return {
        label: `Off-Plan (In ${yearsRemaining === 1 ? "1 Year" : `${yearsRemaining} Years`} / ${deliveryYear})`,
        category: "offplan",
        shortLabel: `Off-Plan (${deliveryYear})`,
        yearsRemaining,
      };
    }
    return RTM;
  }

  // 5. Nothing published.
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
