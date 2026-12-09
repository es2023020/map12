// One description of a comparison, shared by the URL, the copied text, the page title
// and the PDF, so a shared link, a chat message and an export cannot disagree.
import { MAX_COMPARE_SLOTS } from "./compare-constants";

/** "all" is the whole project; "t2" a unit-type row by index; "c:Name" a phase;
 *  "u:<id>" a single unit. */
export type CompareScope = string;

export interface SelectionSlot {
  slug: string;
  scope: CompareScope;
}

export interface DecodedSelection {
  slots: SelectionSlot[];
  missing: string[];
}

/** "ogami~-1,marassi~2": one token per slot, -1 meaning the whole project. */
export function encodeSelection(slots: SelectionSlot[]): string {
  return slots
    .filter((s) => s.slug)
    .slice(0, MAX_COMPARE_SLOTS)
    .map((s) => `${encodeURIComponent(s.slug)}~${s.scope || "all"}`)
    .join(",");
}

/** Read a selection back, keeping the order, dropping and naming slugs the site no longer has. */
export function decodeSelection(
  raw: string | undefined,
  isKnown: (slug: string) => boolean,
): DecodedSelection {
  if (!raw) return { slots: [], missing: [] };
  const slots: SelectionSlot[] = [];
  const missing: string[] = [];
  for (const token of raw.split(",")) {
    const [rawSlug, rawScope] = token.split("~");
    let slug = "";
    try {
      slug = decodeURIComponent((rawSlug ?? "").trim());
    } catch {
      slug = (rawSlug ?? "").trim();
    }
    if (!slug) continue;
    if (!isKnown(slug)) {
      if (!missing.includes(slug)) missing.push(slug);
      continue;
    }
    if (slots.some((s) => s.slug === slug)) continue;
    let scope = "all";
    try {
      scope = decodeURIComponent((rawScope ?? "").trim()) || "all";
    } catch {
      scope = "all";
    }
    // Links shared before the scope had levels carry a bare row index.
    if (/^\d+$/.test(scope)) scope = `t${scope}`;
    const known =
      scope === "all" || /^t\d+$/.test(scope) || scope.startsWith("c:") || scope.startsWith("u:");
    if (!known) scope = "all";
    slots.push({ slug, scope });
    if (slots.length >= MAX_COMPARE_SLOTS) break;
  }
  return { slots, missing };
}

/** The link a visitor copies: the whole selection, in a URL short enough to read. */
export function buildCompareUrl(
  origin: string,
  slots: SelectionSlot[],
  opts: { lang?: "en" | "ar"; currency?: string } = {},
): string {
  const path = opts.lang === "ar" ? "/ar/compare" : "/compare";
  const params = new URLSearchParams();
  const encoded = encodeSelection(slots);
  if (encoded) params.set("c", encoded);
  if (opts.currency) params.set("cur", opts.currency);
  const query = params.toString();
  return `${origin.replace(/\/$/, "")}${path}${query ? `?${query}` : ""}`;
}

export interface SummaryEntry {
  name: string;
  priceText: string;
  delivery: string;
}

/** One line a broker can paste above the link, so the message reads as a comparison. */
export function compareShareSummary(entries: SummaryEntry[]): string {
  if (!entries.length) return "";
  const names = entries.map((e) => e.name).join(" vs ");
  const facts = entries
    .map((e) => `${e.name}: ${e.priceText}${e.delivery ? `, ${e.delivery}` : ""}`)
    .join(" | ");
  return `${names}: ${facts}`;
}

/** The page title and description for a shared comparison, used for the preview card. */
export function compareHeadline(names: string[]): { title: string; description: string } {
  const clean = names.filter(Boolean);
  if (clean.length === 0) {
    return {
      title: "Multi-Project Side-by-Side Comparison | Property Atlas",
      description:
        "Compare Egyptian compounds side by side: unit sizes, starting prices, delivery dates and payment plans.",
    };
  }
  if (clean.length === 1) {
    return {
      title: `${clean[0]}: prices, units and payment plans | Property Atlas`,
      description: `Unit sizes, starting prices, delivery dates and payment plans for ${clean[0]}.`,
    };
  }
  const listed = clean.length <= 3 ? clean.join(" vs ") : `${clean.slice(0, 2).join(" vs ")} and ${clean.length - 2} more`;
  return {
    title: `${listed}: side-by-side comparison | Property Atlas`,
    description: `${clean.join(", ")} compared side by side: unit sizes, starting prices, delivery dates and payment plans.`,
  };
}

export interface ChatSummaryEntry {
  name: string;
  developer: string;
  destination: string;
  priceText: string;
  bua: string;
  delivery: string;
  payment: string;
  perSqm: string;
  /** The plan's own monthly figure, when the project's plan states one. */
  monthly?: string;
  /** What this side compares when it is not the whole project ("Phase: Nobu Parcel"). */
  scope?: string;
}

/**
 * A short summary a broker can paste into a WhatsApp chat: one block per project with
 * the same figures the matrix and the PDF show, and the link that reproduces it.
 */
export function compareChatSummary(entries: ChatSummaryEntry[], url: string): string {
  if (!entries.length) return url;
  const lines = entries.map((e, i) => {
    const where = [e.developer, e.destination].filter(Boolean).join(" · ");
    const facts = [e.priceText, e.bua, e.delivery, e.payment, e.monthly, e.perSqm]
      .filter((f) => f && f !== "—" && f !== "Not published")
      .join(" · ");
    const what = e.scope ? `${e.name} — ${e.scope}` : e.name;
    return `${i + 1}. ${what}${where ? ` (${where})` : ""}\n${facts}`;
  });
  return ["Property Atlas comparison", ...lines, url].join("\n\n");
}
