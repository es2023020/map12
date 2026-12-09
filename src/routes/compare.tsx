import { toast } from "sonner";
import { formatExactPrice } from "@/lib/currency";
import { BASE_SITE_URL } from "@/lib/seo";
import { compoundCount } from "@/lib/atlas-counts";
import {
  buildCompareUrl,
  compareChatSummary,
  compareHeadline,
  compareShareSummary,
  decodeSelection,
  encodeSelection,
} from "@/lib/compare-selection";
import { downloadComparePdf } from "@/lib/compare-pdf";
import { copyText } from "@/lib/copy-text";
import { SoldOutBadge } from "@/components/PriceGuideSection";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo, useEffect } from "react";
import { Shell } from "@/components/layout/Shell";
import { compounds, compoundBySlug } from "@/data/compounds";
import {
  availabilityBySlug,
  type ProjectAvailability,
  type UnitBreakdown,
} from "@/data/availability";
import { buyableUnits, cheapestBuyableUnitWithArea } from "@/data/starting-price";
import { pricePerSqmCard, scopeOptions, unitsInScope } from "@/lib/compare-scope";
import { comparePlanFor } from "@/lib/compare-plan";
import { perSqmCardLines, planBasisNote, planCardLines, scopeNote } from "@/lib/compare-report";
import { useStore } from "@/lib/store";
import { formatDeliveryStatus } from "@/lib/delivery";
import { Button } from "@/components/ui/button";
import {
  GitCompareArrows,
  Search,
  ChevronDown,
  Check,
  MapPin,
  Calendar,
  Building2,
  Wallet,
  ShieldCheck,
  ArrowUpDown,
  Sliders,
  Plus,
  X,
  Layers,
  Sparkles,
  Share2,
  Copy,
  Printer,
  ExternalLink,
  ArrowRight,
  Filter,
  MessageCircle,
} from "lucide-react";

const CURRENCY_CODES = ["EGP", "USD", "SAR", "AED"] as const;

export const Route = createFileRoute("/compare")({
  validateSearch: (search: Record<string, unknown>): { c?: string; cur?: string } => {
    const out: { c?: string; cur?: string } = {};
    if (typeof search.c === "string" && search.c) out.c = search.c;
    if (typeof search.cur === "string" && search.cur) out.cur = search.cur;
    return out;
  },
  loaderDeps: ({ search }) => ({ c: search.c ?? "", cur: search.cur ?? "" }),
  loader: ({ deps }) => deps,
  // A shared link has to read as a comparison before it is opened: the title and
  // description come from the selection itself, rendered with the page.
  head: ({ loaderData }) => {
    const { slots } = decodeSelection(loaderData?.c, (slug) => !!compoundBySlug(slug));
    const names = slots
      .map((slot) => compoundBySlug(slot.slug)?.name ?? "")
      .filter(Boolean);
    const { title, description } = compareHeadline(names);
    const hero = slots.length ? compoundBySlug(slots[0].slug)?.hero : undefined;
    const image = hero
      ? hero.startsWith("http")
        ? hero
        : `${BASE_SITE_URL}${hero}`
      : `${BASE_SITE_URL}/logo.png`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:image", content: image },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: image },
      ],
    };
  },
  component: ComparePage,
});

/** A phase or a single unit, summarised into the shape a sheet row has, so the matrix,
 *  the plan card and the price card all read it the same way. Null when it covers
 *  nothing, which is how a stale link falls back instead of widening. */
function scopeRowFor(slug: string, token: string): UnitBreakdown | null {
  const choice = token.startsWith("u:")
    ? { kind: "unit" as const, key: token.slice(2) }
    : { kind: "cluster" as const, key: token.slice(2) };
  const units = unitsInScope(slug, choice);
  if (!units.length) {
    // A phase that is priced by unit type has no individual units; its own rows still
    // describe the phase, so they are summarised instead of the link being dropped.
    if (choice.kind !== "cluster") return null;
    const rows = (availabilityBySlug(slug)?.breakdown ?? []).filter((b) => b.cluster === choice.key);
    const priced = rows.filter((b) => b.minPriceM > 0);
    if (!priced.length) return null;
    const areas = rows.flatMap((b) => [b.minSqm, b.maxSqm]).filter((a) => a > 0);
    const types = [...new Set(rows.map((b) => b.type).filter(Boolean))];
    return {
      type: types.slice(0, 3).join(", ") + (types.length > 3 ? ` +${types.length - 3} more` : ""),
      available: 0,
      minSqm: areas.length ? Math.min(...areas) : 0,
      maxSqm: areas.length ? Math.max(...areas) : 0,
      minPriceM: Math.min(...priced.map((b) => b.minPriceM)),
      maxPriceM: Math.max(...priced.map((b) => b.maxPriceM)),
      cluster: choice.key,
      deliveryNote: rows.find((b) => b.deliveryNote)?.deliveryNote,
      paymentPlan: rows.find((b) => b.paymentPlan)?.paymentPlan,
      typeLevel: true,
      units: [],
    };
  }
  const prices = units.map((u) => u.priceEGP);
  const areas = units.map((u) => u.areaSqm).filter((a) => a > 0);
  const cheapest = [...units].sort((a, b) => a.priceEGP - b.priceEGP)[0];
  const types = [...new Set(units.map((u) => u.type).filter(Boolean))];
  return {
    type:
      choice.kind === "unit"
        ? `${cheapest.type}${cheapest.areaSqm ? ` ${Math.round(cheapest.areaSqm)} m²` : ""}`
        : types.slice(0, 3).join(", ") + (types.length > 3 ? ` +${types.length - 3} more` : ""),
    beds: choice.kind === "unit" ? cheapest.beds || undefined : undefined,
    available: units.length,
    minSqm: areas.length ? Math.min(...areas) : 0,
    maxSqm: areas.length ? Math.max(...areas) : 0,
    minPriceM: Math.min(...prices) / 1_000_000,
    maxPriceM: Math.max(...prices) / 1_000_000,
    cluster: choice.kind === "cluster" ? choice.key : cheapest.cluster,
    deliveryNote: cheapest.deliveryNote || undefined,
    paymentPlan: cheapest.paymentPlan || undefined,
    units: units as never,
  };
}

/** Min to max built-up area across the real unit rows in scope, or null when the data has none. */
function buaRange(bd: UnitBreakdown | null, avail?: ProjectAvailability): string | null {
  const sizes: number[] = [];
  const push = (n: unknown) => {
    const v = Number(n);
    if (Number.isFinite(v) && v > 0) sizes.push(v);
  };
  if (bd) {
    (bd.units ?? []).forEach((u) => push(u.areaSqm));
    if (!sizes.length) {
      push(bd.minSqm);
      push(bd.maxSqm);
    }
  } else if (avail) {
    avail.breakdown.forEach((b) => {
      if (!b.typeLevel) (b.units ?? []).forEach((u) => push(u.areaSqm));
    });
    if (!sizes.length) {
      avail.breakdown.forEach((b) => {
        push(b.minSqm);
        push(b.maxSqm);
      });
    }
  }
  if (!sizes.length) return null;
  const lo = Math.round(Math.min(...sizes));
  const hi = Math.round(Math.max(...sizes));
  return lo === hi ? `${lo} m²` : `${lo}–${hi} m²`;
}

/** One cell of the matrix: the value, its badges, and what it says when there is no data. */
function MatrixValue({
  row,
  value,
}: {
  row: { emptyText?: string };
  value: { text: string; badge?: string; lines?: string[]; isHighlight?: boolean };
}) {
  if (!value.text.trim()) {
    return <div className="text-muted-foreground">{row.emptyText ?? "Not available"}</div>;
  }
  return (
    <div className="space-y-1 break-words">
      {value.lines && value.lines.length > 1 ? (
        <ul className="space-y-1 leading-snug">
          {value.lines.map((line, lIdx) => (
            <li key={lIdx}>{line}</li>
          ))}
        </ul>
      ) : (
        <div>{value.text}</div>
      )}
      {value.badge && (
        <span className="inline-block rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-bold text-accent border border-accent/25">
          {value.badge}
        </span>
      )}
    </div>
  );
}

interface SelectedSlot {
  id: string;
  slug: string;
  /** "all" the whole project, "t2" a unit-type row, "c:Name" a phase, "u:<id>" one unit. */
  selectedTypeIdx: string;
}

export function ComparePage() {
  const compareList = useStore((s) => s.compareList);
  const currency = useStore((s) => s.currency);
  const setCurrency = useStore((s) => s.setCurrency);
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  // Availability is a heavy file loaded on demand. The matrix cannot say anything about
  // unit sizes or unit-level prices until it has landed.
  const [availabilityReady, setAvailabilityReady] = useState(false);
  useEffect(() => {
    let cancelled = false;
    import("@/data/availability")
      .then((mod) => mod.loadAvailabilityAsync())
      .then(() => {
        if (!cancelled) setAvailabilityReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // A shared link wins over the store: it is what the visitor was sent to see.
  const [slots, setSlots] = useState<SelectedSlot[]>(() => {
    const fromUrl = decodeSelection(search.c, (slug) => !!compoundBySlug(slug));
    if (fromUrl.slots.length) {
      const list: SelectedSlot[] = fromUrl.slots.map((slot, idx) => ({
        id: `url-${idx}-${slot.slug}`,
        slug: slot.slug,
        selectedTypeIdx: slot.scope,
      }));
      while (list.length < 2) {
        list.push({ id: `url-fill-${list.length}`, slug: "", selectedTypeIdx: "all" });
      }
      return list;
    }
    if (compareList.length >= 2) {
      return compareList.map((slug, idx) => ({
        id: `slot-${idx}-${Date.now()}`,
        slug,
        selectedTypeIdx: "all",
      }));
    }
    if (compareList.length === 1) {
      return [
        { id: `slot-0-${Date.now()}`, slug: compareList[0], selectedTypeIdx: "all" },
        { id: `slot-1-${Date.now()}`, slug: "", selectedTypeIdx: "all" },
      ];
    }
    // The page opens empty: nothing is compared that the visitor did not choose.
    return [
      { id: `slot-0-${Date.now()}`, slug: "", selectedTypeIdx: "all" },
      { id: `slot-1-${Date.now()}`, slug: "", selectedTypeIdx: "all" },
    ];
  });

  // Projects a shared link asked for that the site no longer has. Read once, from the
  // link the visitor arrived on: the address bar is rewritten to the surviving
  // selection, and the notice has to keep naming what was dropped.
  const [missingFromLink] = useState(
    () => decodeSelection(search.c, (slug) => !!compoundBySlug(slug)).missing,
  );

  // The currency travels with the link too, so a shared comparison opens in the
  // currency the sender was looking at. Until it is applied the address bar is left
  // alone, otherwise this page would rewrite the link's currency before reading it.
  const linkedCurrency =
    search.cur && (CURRENCY_CODES as readonly string[]).includes(search.cur)
      ? (search.cur as (typeof CURRENCY_CODES)[number])
      : undefined;
  useEffect(() => {
    if (linkedCurrency && linkedCurrency !== currency) setCurrency(linkedCurrency);
  }, [linkedCurrency, currency, setCurrency]);

  // Keep the address bar on the current selection, so copying from the bar works too.
  useEffect(() => {
    if (linkedCurrency && linkedCurrency !== currency) return;
    const encoded = encodeSelection(
      slots.map((s) => ({ slug: s.slug, scope: s.selectedTypeIdx })),
    );
    if ((search.c ?? "") === encoded && (search.cur ?? currency) === currency) return;
    navigate({
      to: "/compare",
      search: { c: encoded || undefined, cur: currency },
      replace: true,
    });
  }, [slots, currency]); // eslint-disable-line react-hooks/exhaustive-deps

  const [activeSearchSlotId, setActiveSearchSlotId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [highlightDiffs, setHighlightDiffs] = useState(true);
  const [showDiffsOnly, setShowDiffsOnly] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Slot management (2 up to 10 slots)
  const handleAddSlot = () => {
    if (slots.length >= 10) return;
    setSlots((prev) => [
      ...prev,
      {
        id: `slot-${prev.length}-${Date.now()}`,
        slug: "",
        selectedTypeIdx: "all",
      },
    ]);
  };

  const handleRemoveSlot = (slotId: string) => {
    if (slots.length <= 2) return;
    setSlots((prev) => prev.filter((s) => s.id !== slotId));
  };

  const handleSelectCompound = (slotId: string, slug: string) => {
    setSlots((prev) =>
      prev.map((s) => (s.id === slotId ? { ...s, slug, selectedTypeIdx: "all" } : s))
    );
    setActiveSearchSlotId(null);
    setSearchQuery("");
  };

  const handleSelectUnitType = (slotId: string, value: string) => {
    setSlots((prev) => prev.map((s) => (s.id === slotId ? { ...s, selectedTypeIdx: value } : s)));
  };

  // Curated presets tailored to Egyptian luxury markets
  const QUICK_PRESETS = [
    {
      label: "Saada vs Ever New Cairo",
      slugs: ["horizon-by-saada", "ever-new-cairo"],
    },
    {
      label: "New Cairo: Saada vs Badya vs Solana",
      slugs: ["horizon-by-saada", "badya", "solana"],
    },
    {
      label: "West Cairo: Nyoum October vs Creekview vs Direction White",
      slugs: ["nyoum-october", "creekview", "direction-white"],
    },
    {
      label: "North Coast: Marassi vs Solare vs Ogami",
      slugs: ["marassi", "solare", "ogami"],
    },
  ];

  const handleApplyPreset = (slugs: string[]) => {
    setSlots(
      slugs.map((slug, idx) => ({
        id: `preset-${idx}-${Date.now()}`,
        slug,
        selectedTypeIdx: "all",
      }))
    );
    toast.success("Applied comparison preset");
  };

  // Resolved Slots Data & Dynamic Specs Scope Engine
  const resolvedSlots = useMemo(() => {
    return slots.map((slot) => {
      const comp = compoundBySlug(slot.slug);
      const avail = availabilityBySlug(slot.slug);
      const scopeToken = slot.selectedTypeIdx;
      const isAll = scopeToken === "all";
      const typeIdx = /^t\d+$/.test(scopeToken) ? parseInt(scopeToken.slice(1), 10) : -1;
      // A unit-type row is a row of the sheet; a phase or a single unit is the units the
      // scope covers, summarised into the same shape so the rest of the page is unchanged.
      const bd = isAll
        ? null
        : typeIdx >= 0
          ? (avail?.breakdown[typeIdx] ?? null)
          : scopeRowFor(slot.slug, scopeToken);

      // A row that states its own delivery decides readiness too: The Lakes delivers in
      // 2030 even though the project record it sits inside is marked ready.
      const rowYear = bd?.deliveryNote?.match(/\b(202[6-9]|203[0-5])\b/)?.[1];
      const isRtm = rowYear
        ? Number(rowYear) <= 2026
        : comp?.status === "RTM" ||
          comp?.deliveryYear === 2026 ||
          bd?.deliveryNote?.toLowerCase().includes("ready");

      // The unit's own price when a unit row is selected, the project's entry price otherwise.
      const priceEgpM = bd ? bd.minPriceM : comp?.priceFrom ?? 0;
      const priceEgpExact = priceEgpM * 1_000_000;

      // Price per m² needs a real area: the unit row's own, or the area the cheapest
      // buyable unit is sold at. With neither there is no honest figure, so the row is
      // dropped rather than filled with a default size.
      const cheapestUnit = availabilityReady ? cheapestBuyableUnitWithArea(slot.slug) : null;

      // Price per m² for this scope: the cheapest buyable unit's own figure, with the
      // range across every priced unit in scope beside it.
      const scopeUnits = (() => {
        if (!availabilityReady) return [];
        const all = buyableUnits(slot.slug);
        if (!bd) return all;
        const prices = new Set((bd.units ?? []).map((u) => Number(u.priceEGP)));
        return all.filter((u) => prices.has(u.priceEGP));
      })();
      // One computation for the matrix row, the page card, the chat summary and the PDF.
      const sqmCard = pricePerSqmCard(scopeUnits);
      const sqmHeadline = sqmCard
        ? {
            cheapest: sqmCard.figure,
            lo: sqmCard.lo,
            hi: sqmCard.hi,
            area: sqmCard.cheapestArea,
            price: sqmCard.cheapestPrice,
            units: sqmCard.units,
          }
        : null;

      // Maintenance and service charge, only when the project's own plan text states a
      // percentage. Nothing is inferred from a similar project or a typical figure.
      const planText = `${bd?.paymentPlan ?? ""} ${comp?.paymentPlan ?? ""}`;
      const maintenancePct = planText.match(/(\d+(?:\.\d+)?)\s*%\s*(?:annual\s+)?maintenance/i);
      const servicePct = planText.match(/(\d+(?:\.\d+)?)\s*%\s*service charge/i);
      const maintenanceText = maintenancePct ? `${maintenancePct[1]}% of unit price` : null;

      // The project's own plan, turned into money on the price this scope compares.
      const planBasisEgp = bd ? bd.minPriceM * 1_000_000 : priceEgpExact;
      const planBasisArea = bd ? bd.minSqm || 0 : cheapestUnit?.areaSqm ?? 0;
      const planSummary = comp
        ? comparePlanFor(comp, {
            basisEgp: planBasisEgp,
            basisArea: planBasisArea,
            basisLabel: bd ? `${bd.type} from the sheet` : "the project's starting price",
            unitPlanText: bd?.paymentPlan,
          })
        : null;
      const serviceChargeText = servicePct ? `${servicePct[1]}% of unit price` : null;
      const areaSqmVal = bd ? bd.minSqm || 0 : cheapestUnit?.areaSqm ?? 0;
      const pricePerSqmFromScope =
        areaSqmVal > 0 && priceEgpExact > 0 ? Math.round(priceEgpExact / areaSqmVal) : 0;

      // A row that states its own delivery wins over the project's year: The Lakes inside
      // SODIC East delivers in 2030 while the project record still carries an older year.
      // The row's own words come first and the project's record fills in when the row
      // says nothing: a ready project must not read as off-plan because a sheet left a
      // note like "Upon contract".
      const delivery = formatDeliveryStatus(bd?.deliveryNote, comp?.deliveryYear, comp?.status).label;

      // Built-up area is the size of a home. The project's land size is a different
      // fact and used to be shown in this row ("128 Feddans" is not a BUA), so it now
      // has its own row.
      const areaDisplay = availabilityReady ? buaRange(bd, avail) : null;
      const landDisplay = comp?.areaSize || null;

      const unitTypeDisplay = isAll
        ? comp?.types?.join(", ") || "Standalone Villa, Townhouse, Twin House"
        : bd
        ? `${bd.type}${bd.beds ? ` (${bd.beds} Beds)` : ""}`
        : "";

      // The unit's own plan wins; otherwise the project's. Never a made-up default.
      const paymentPlanDisplay = bd?.paymentPlan || comp?.paymentPlan || "Not published";

      const scopeLabel = isAll
        ? "Whole Project Masterplan"
        : scopeToken.startsWith("c:")
          ? `Phase: ${scopeToken.slice(2)}`
          : scopeToken.startsWith("u:")
            ? `One unit: ${bd?.type ?? "selected unit"}${bd?.cluster ? ` · ${bd.cluster}` : ""}`
            : `Unit Layout: ${bd?.type || "Specific Unit"}`;

      // A scope whose every type the sheet marks sold out still shows its numbers, with a
      // badge: what it sold for is the useful part.
      const soldOutScope = (() => {
        // A phase scope is summarised into a row that carries no sold-out flag, so the
        // phase's own rows answer for it. A single type or unit answers for itself.
        const rows = (avail?.breakdown ?? []).filter((r) =>
          scopeToken.startsWith("c:") ? r.cluster === scopeToken.slice(2) : true,
        );
        if (bd && !scopeToken.startsWith("c:")) return bd.soldOut === true;
        return rows.length > 0 && rows.every((r) => r.soldOut);
      })();

      return {
        slot,
        comp,
        avail,
        specs: {
          soldOutScope,
          priceEgpM,
          priceEgpExact,
          // One figure for price per m² on the whole page: the headline's, so the card
          // and the matrix row cannot print two different numbers for the same thing.
          pricePerSqmEgp: sqmHeadline?.cheapest ?? pricePerSqmFromScope,
          delivery,
          areaDisplay,
          landDisplay,
          unitTypeDisplay,
          paymentPlanDisplay,
          sqmHeadline,
          sqmCard,
          planSummary,
          maintenanceText,
          serviceChargeText,
          finishing: bd?.finishing || "Project Standard",
          cluster: bd?.cluster || "All Phases",
          scopeLabel,
          isSpecificUnit: scopeToken.startsWith("u:"),
          bedsLabel: (() => {
            if (scopeToken.startsWith("c:")) {
              const beds = unitsInScope(slot.slug, { kind: "cluster", key: scopeToken.slice(2) })
                .map((u) => u.beds)
                .filter((b) => b > 0);
              if (!beds.length) return "";
              const lo = Math.min(...beds);
              const hi = Math.max(...beds);
              return lo === hi ? String(lo) : `${lo}–${hi}`;
            }
            return bd?.beds ? String(bd.beds) : "";
          })(),
          isRtm,
        },
      };
    });
  }, [slots, availabilityReady]);

  // A link can name a unit row that the sheet has since lost; fall back to the whole
  // project rather than showing a select with a value that is not in the list.
  useEffect(() => {
    if (!availabilityReady) return;
    const needsFix = slots.some((s) => {
      if (s.selectedTypeIdx === "all") return false;
      const avail = availabilityBySlug(s.slug);
      if (/^t\d+$/.test(s.selectedTypeIdx)) {
        return !avail || !avail.breakdown[parseInt(s.selectedTypeIdx.slice(1), 10)];
      }
      return !scopeRowFor(s.slug, s.selectedTypeIdx);
    });
    if (!needsFix) return;
    setSlots((prev) =>
      prev.map((s) => {
        if (s.selectedTypeIdx === "all") return s;
        const avail = availabilityBySlug(s.slug);
        if (/^t\d+$/.test(s.selectedTypeIdx)) {
          if (avail && avail.breakdown[parseInt(s.selectedTypeIdx.slice(1), 10)]) return s;
          return { ...s, selectedTypeIdx: "all" };
        }
        if (scopeRowFor(s.slug, s.selectedTypeIdx)) return s;
        return { ...s, selectedTypeIdx: "all" };
      }),
    );
  }, [availabilityReady, slots]);

  const validSlots = useMemo(() => resolvedSlots.filter((rs) => rs.comp), [resolvedSlots]);

  // Competitive Highlighting Engine
  const minPriceVal = useMemo(() => {
    if (validSlots.length === 0) return null;
    const prices = validSlots.map((s) => s.specs.priceEgpM).filter((p) => p > 0);
    return prices.length > 0 ? Math.min(...prices) : null;
  }, [validSlots]);

  const earliestYearVal = useMemo(() => {
    if (validSlots.length === 0) return null;
    const extractYear = (str: string) => {
      const match = str.match(/\d+/);
      if (!match) return 9999;
      const y = parseInt(match[0], 10);
      return y < 100 ? 2000 + y : y;
    };
    const years = validSlots.map((s) => extractYear(s.specs.delivery));
    const validYears = years.filter((y) => y < 9999);
    return validYears.length > 0 ? Math.min(...validYears) : null;
  }, [validSlots]);

  const filteredCompounds = useMemo(() => {
    if (!searchQuery) return compounds.slice(0, 15);
    return compounds
      .filter(
        (c) =>
          c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.developer.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.destination.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .slice(0, 15);
  }, [searchQuery]);

  // Table rows with clean attribute mapping
  const tableRows = useMemo(() => {
    if (validSlots.length === 0) return [];

    const getRowIsDifferent = (values: string[]) => {
      if (values.length <= 1) return false;
      return new Set(values).size > 1;
    };

    interface TableValue {
      text: string;
      badge?: string;
      isHighlight?: boolean;
      /** One plan per line, when the value reads better as a list than a paragraph. */
      lines?: string[];
    }

    interface TableRowItem {
      category: string;
      label: string;
      icon: any;
      isDifferent: boolean;
      values: TableValue[];
      /** What a project with no data for this row says, when other projects do have it. */
      emptyText?: string;
    }

    const scopeVals = validSlots.map((s) => s.specs.scopeLabel);
    const developerVals = validSlots.map((s) => s.comp?.developer || "—");
    const destVals = validSlots.map((s) => (s.comp?.destination || "").replace(/-/g, " ").toUpperCase() || "—");
    const statusVals = validSlots.map((s) => s.comp?.status || "—");
    const typeVals = validSlots.map((s) => s.specs.unitTypeDisplay);
    const clusterVals = validSlots.map((s) => s.specs.cluster);
    const finishingVals = validSlots.map((s) => s.specs.finishing);
    const areaVals = validSlots.map((s) => s.specs.areaDisplay ?? "");
    const priceVals = validSlots.map((s) => `${s.specs.priceEgpM}M`);
    const deliveryVals = validSlots.map((s) => s.specs.delivery);
    const payVals = validSlots.map((s) => s.specs.paymentPlanDisplay);

    const rows: TableRowItem[] = [
      {
        category: "Scope & Status",
        label: "Comparison Scope",
        icon: Layers,
        isDifferent: getRowIsDifferent(scopeVals),
        values: validSlots.map((s) => ({
          text: s.specs.scopeLabel,
          badge: s.specs.isSpecificUnit ? "Unit Layout" : "Masterplan",
          isHighlight: s.specs.isSpecificUnit,
        })),
      },
      {
        category: "Identity",
        label: "Developer",
        icon: Building2,
        isDifferent: getRowIsDifferent(developerVals),
        values: validSlots.map((s) => ({ text: s.comp?.developer || "—", isHighlight: false })),
      },
      {
        category: "Identity",
        label: "Destination",
        icon: MapPin,
        isDifferent: getRowIsDifferent(destVals),
        values: validSlots.map((s) => ({
          text: (s.comp?.destination || "").replace(/-/g, " ").toUpperCase() || "—",
          isHighlight: false,
        })),
      },
      {
        category: "Identity",
        label: "Location Details",
        icon: MapPin,
        isDifferent: true,
        values: validSlots.map((s) => ({
          text: (s.avail as any)?.city || s.comp?.city || `${(s.comp?.destination || "").replace(/-/g, " ")} Region, Egypt`,
          isHighlight: false,
        })),
      },
      {
        category: "Scope & Status",
        label: "Development Status",
        icon: ShieldCheck,
        isDifferent: getRowIsDifferent(statusVals),
        values: validSlots.map((s) => ({
          text: s.specs.isRtm ? "Ready to Move (RTM)" : s.comp?.status || "Under Construction",
          badge: s.specs.isRtm ? "Ready to Move" : undefined,
          isHighlight: s.specs.isRtm,
        })),
      },
      {
        category: "Layout & Specs",
        label: "Unit Types / Layout",
        icon: Sliders,
        isDifferent: getRowIsDifferent(typeVals),
        values: validSlots.map((s) => ({ text: s.specs.unitTypeDisplay, isHighlight: false })),
      },
      {
        category: "Layout & Specs",
        label: "Bedrooms",
        icon: Sliders,
        emptyText: "Not stated",
        isDifferent: getRowIsDifferent(validSlots.map((s) => s.specs.bedsLabel ?? "")),
        values: validSlots.map((s) => ({
          text: s.specs.bedsLabel ?? "",
          isHighlight: false,
        })),
      },
      {
        category: "Layout & Specs",
        label: "Phase / Cluster",
        icon: Layers,
        isDifferent: getRowIsDifferent(clusterVals),
        values: validSlots.map((s) => ({ text: s.specs.cluster, isHighlight: false })),
      },
      {
        category: "Layout & Specs",
        label: "Finishing Standard",
        icon: ShieldCheck,
        isDifferent: getRowIsDifferent(finishingVals),
        values: validSlots.map((s) => ({ text: s.specs.finishing, isHighlight: false })),
      },
      {
        category: "Layout & Specs",
        label: "Built-Up Area (BUA)",
        icon: ArrowUpDown,
        emptyText: "No unit data",
        isDifferent: getRowIsDifferent(areaVals),
        values: validSlots.map((s) => ({ text: s.specs.areaDisplay ?? "", isHighlight: false })),
      },
      {
        category: "Layout & Specs",
        label: "Land / Project Size",
        icon: Layers,
        isDifferent: getRowIsDifferent(validSlots.map((s) => s.specs.landDisplay ?? "")),
        values: validSlots.map((s) => ({ text: s.specs.landDisplay ?? "", isHighlight: false })),
      },
      {
        category: "Financials",
        label: "Starting Price",
        icon: Wallet,
        isDifferent: getRowIsDifferent(priceVals),
        values: validSlots.map((s) => {
          const isLowest = minPriceVal !== null && s.specs.priceEgpM === minPriceVal;
          return {
            text: formatExactPrice(s.specs.priceEgpExact, currency),
            badge: isLowest && validSlots.length > 1 ? "★ Lowest Price" : undefined,
            isHighlight: isLowest,
          };
        }),
      },
      {
        category: "Financials",
        label: "Est. Price per m²",
        icon: Wallet,
        emptyText: "No unit data",
        isDifferent: true,
        values: validSlots.map((s) => ({
          text:
            s.specs.pricePerSqmEgp > 0
              ? `${formatExactPrice(s.specs.pricePerSqmEgp, currency)} / m²`
              : "",
          isHighlight: false,
        })),
      },
      {
        category: "Timeline",
        label: "Delivery Timeline",
        icon: Calendar,
        isDifferent: getRowIsDifferent(deliveryVals),
        values: validSlots.map((s) => {
          const extractYr = (str: string) => {
            const match = str.match(/\d+/);
            if (!match) return 9999;
            const y = parseInt(match[0], 10);
            return y < 100 ? 2000 + y : y;
          };
          const yr = extractYr(s.specs.delivery);
          const isEarliest = earliestYearVal !== null && yr === earliestYearVal;
          return {
            text: s.specs.delivery,
            badge: isEarliest && validSlots.length > 1 ? "★ Earliest Delivery" : undefined,
            isHighlight: isEarliest,
          };
        }),
      },
      {
        category: "Financials",
        label: "Payment Terms",
        icon: Calendar,
        isDifferent: getRowIsDifferent(payVals),
        values: validSlots.map((s) => ({
          text: s.specs.paymentPlanDisplay,
          lines:
            s.specs.paymentPlanDisplay === "Not published"
              ? undefined
              : s.specs.paymentPlanDisplay
                  .split(/\s*\|\s*/)
                  .map((part) => part.trim())
                  .filter(Boolean),
          badge: s.specs.paymentPlanDisplay.includes("0%") ? "0% Down Payment" : undefined,
          isHighlight: false,
        })),
      },
      {
        category: "Financials",
        label: "Maintenance Deposit",
        icon: ShieldCheck,
        emptyText: "Not stated",
        isDifferent: getRowIsDifferent(
          validSlots.map((s) => s.specs.maintenanceText ?? ""),
        ),
        values: validSlots.map((s) => ({
          text: s.specs.maintenanceText ?? "",
          isHighlight: false,
        })),
      },
      {
        category: "Financials",
        label: "Service Charge",
        icon: ShieldCheck,
        emptyText: "Not stated",
        isDifferent: getRowIsDifferent(
          validSlots.map((s) => s.specs.serviceChargeText ?? ""),
        ),
        values: validSlots.map((s) => ({
          text: s.specs.serviceChargeText ?? "",
          isHighlight: false,
        })),
      },
    ];
    // A row nobody has data for is dropped rather than printed as a column of dashes.
    return rows.filter((r) => r.values.some((v) => v.text.trim() !== "" && v.text.trim() !== "—"));
  }, [validSlots, minPriceVal, earliestYearVal, currency, availabilityReady]);

  const visibleRows = useMemo(() => {
    if (showDiffsOnly) {
      return tableRows.filter((r) => r.isDifferent);
    }
    return tableRows;
  }, [tableRows, showDiffsOnly]);

  // The copied text carries the selection in the URL and a one-line summary, so it
  // reads as a comparison in a chat instead of a bare link.
  const handleShareLink = async () => {
    if (typeof window === "undefined") return;
    if (validSlots.length === 0) {
      // A share with nothing in it copies a link that opens an empty comparison.
      toast.error("Pick at least one project, then share");
      return;
    }
    const selection = validSlots.map((s) => ({
      slug: s.comp?.slug ?? "",
      scope: s.slot.selectedTypeIdx,
    }));
    const url = buildCompareUrl(window.location.origin, selection, { currency });
    const summary = compareShareSummary(
      validSlots.map((s) => ({
        name: s.comp?.name ?? "",
        priceText: formatExactPrice(s.specs.priceEgpExact, currency),
        delivery: s.specs.delivery,
      })),
    );
    const payload = summary ? `${summary}\n${url}` : url;
    const outcome = await copyText(payload, {
      clipboard: typeof navigator !== "undefined" ? navigator.clipboard : null,
      execCommandCopy,
    });
    if (outcome === "manual") {
      setManualCopy({ title: "Copy the comparison link", text: payload });
      return;
    }
    setCopiedLink(true);
    toast.success("Comparison link copied to clipboard!");
    setTimeout(() => setCopiedLink(false), 2500);
  };

  // A short summary a broker can paste into a chat. Built from the same figures the
  // matrix and the PDF show, and ending in the link that reproduces the comparison.
  const handleChatSummary = async () => {
    if (typeof window === "undefined") return;
    if (validSlots.length === 0) {
      toast.error("Pick at least one project, then build a summary");
      return;
    }
    const selection = validSlots.map((s) => ({
      slug: s.comp?.slug ?? "",
      scope: s.slot.selectedTypeIdx,
    }));
    const url = buildCompareUrl(window.location.origin, selection, { currency });
    const text = compareChatSummary(
      validSlots.map((s) => ({
        name: s.comp?.name ?? "",
        developer: s.comp?.developer ?? "",
        destination: (s.comp?.destination ?? "")
          .replace(/-/g, " ")
          .replace(/\b[a-z]/g, (ch) => ch.toUpperCase()),
        priceText: `from ${formatExactPrice(s.specs.priceEgpExact, currency)}`,
        bua: s.specs.areaDisplay ?? "",
        delivery: s.specs.delivery,
        payment: s.specs.paymentPlanDisplay,
        perSqm: perSqmCardLines(s.specs.sqmCard, (v) => formatExactPrice(v, currency))?.figure ?? "",
        monthly:
          s.specs.planSummary && !s.specs.planSummary.cash
            ? `${formatExactPrice(s.specs.planSummary.monthly, currency)}/month${
                s.specs.planSummary.monthlyRisingPct
                  ? ` then +${s.specs.planSummary.monthlyRisingPct}% a year`
                  : ""
              }`
            : "",
        // A broker who pastes "Ogami" while meaning one parcel of it is the failure this
        // line prevents: a narrowed side says what it is.
        scope: scopeNote(s.specs.scopeLabel),
      })),
      url,
    );
    const outcome = await copyText(text, {
      clipboard: typeof navigator !== "undefined" ? navigator.clipboard : null,
      execCommandCopy,
    });
    if (outcome === "manual") {
      setManualCopy({ title: "Copy the chat summary", text });
      return;
    }
    toast.success("Chat summary copied, ready to paste");
  };

  const [pdfBusy, setPdfBusy] = useState(false);
  // Shown when the browser refuses both copy paths, so the link is still obtainable.
  const [manualCopy, setManualCopy] = useState<{ title: string; text: string } | null>(null);

  const execCommandCopy = (text: string) => {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "0";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  };

  const handleDownloadPdf = async () => {
    if (typeof window === "undefined" || validSlots.length === 0 || pdfBusy) return;
    setPdfBusy(true);
    try {
      const money = (v: number) => formatExactPrice(v, currency);
      const projects = validSlots.map((s) => ({
        name: s.comp?.name ?? "Project",
        developer: s.comp?.developer ?? "",
        destination: (s.comp?.destination ?? "").replace(/-/g, " "),
        priceEgpM: s.specs.priceEgpM,
        delivery: s.specs.delivery,
        scope: scopeNote(s.specs.scopeLabel),
        perSqm: perSqmCardLines(s.specs.sqmCard, money),
        plan: planCardLines(s.specs.planSummary, money, s.specs.soldOutScope),
      }));
      const rows = tableRows.map((r) => ({
        category: r.category,
        label: r.label,
        isDifferent: r.isDifferent,
        values: r.values.map((v) => ({ text: v.text, badge: v.badge, isHighlight: v.isHighlight })),
      }));
      const planNote = planBasisNote(validSlots.map((s) => s.specs.planSummary?.basisArea ?? 0));
      const fileName = await downloadComparePdf({ projects, rows, currency, planNote });
      toast.success(`Comparison PDF saved as ${fileName}`);
    } catch (err) {
      console.error(err);
      toast.error("Could not build the comparison PDF");
    } finally {
      setPdfBusy(false);
    }
  };

  return (
    <Shell>
      {/* ─── BRAND HERO SECTION ─────────────────────────────────── */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground py-10 sm:py-14 print:py-4">
        {/* Ambient Gradient Mesh Background */}
        <div
          className="absolute inset-0 opacity-40 mix-blend-screen pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 20% 0%, oklch(0.72 0.12 195 / .45), transparent 50%), radial-gradient(ellipse at 80% 100%, oklch(0.7 0.18 40 / .3), transparent 60%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/15 px-3.5 py-1 text-xs font-semibold text-accent shadow-soft backdrop-blur-md">
                <GitCompareArrows className="h-3.5 w-3.5" />
                <span>Side-by-Side Property Matrix</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                Technical Property Comparison
              </h1>
              <p className="text-sm sm:text-base text-primary-foreground/80 max-w-2xl leading-relaxed">
                Compare <strong className="text-accent font-bold">2 up to 10 Egyptian compounds</strong> side-by-side. 
                Evaluate masterplan feddan footprint, floor plan BUA, starting prices, delivery schedules, and payment structures.
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex items-center gap-2.5 flex-wrap print:hidden">
              <Button
                variant="outline"
                size="sm"
                onClick={handleShareLink}
                className="rounded-full border-white/20 bg-white/5 text-white hover:bg-white/15 hover:text-white backdrop-blur-md text-xs font-semibold h-9.5 px-4 cursor-pointer transition-all"
              >
                {copiedLink ? <Check className="h-3.5 w-3.5 text-accent mr-1.5" /> : <Share2 className="h-3.5 w-3.5 mr-1.5 text-accent" />}
                {copiedLink ? "Link Copied" : "Share Comparison"}
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={handleChatSummary}
                className="rounded-full border-white/20 bg-white/5 text-white hover:bg-white/15 hover:text-white backdrop-blur-md text-xs font-semibold h-9.5 px-4 cursor-pointer transition-all"
              >
                <MessageCircle className="h-3.5 w-3.5 mr-1.5 text-accent" />
                Chat Summary
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={handleDownloadPdf}
                disabled={pdfBusy}
                className="rounded-full border-white/20 bg-white/5 text-white hover:bg-white/15 hover:text-white backdrop-blur-md text-xs font-semibold h-9.5 px-4 cursor-pointer transition-all"
              >
                <Printer className="h-3.5 w-3.5 mr-1.5 text-accent" />
                {pdfBusy ? "Building PDF…" : "Download PDF"}
              </Button>
            </div>
          </div>

          {/* Quick Preset Chips */}
          <div className="mt-8 border-t border-white/10 pt-4 flex items-center gap-2 flex-wrap text-xs print:hidden">
            <span className="font-semibold text-primary-foreground/60 uppercase tracking-wider text-[11px] mr-1">
              Popular Comparisons:
            </span>
            {QUICK_PRESETS.map((p, i) => (
              <button
                key={i}
                onClick={() => handleApplyPreset(p.slugs)}
                className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-medium text-white/90 hover:border-accent hover:text-accent hover:bg-accent/10 transition-all cursor-pointer backdrop-blur-sm"
              >
                ⚡ {p.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MAIN CONTENT AREA ──────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">

        {missingFromLink.length > 0 && (
          <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs leading-relaxed text-foreground print:hidden">
            <span className="font-bold">
              {missingFromLink.length === 1
                ? "One project in this link is"
                : `${missingFromLink.length} projects in this link are`}{" "}
              no longer on the site
            </span>
            : {missingFromLink.join(", ")}.{" "}
            {validSlots.length > 0
              ? "The rest of the comparison is below."
              : "Nothing is left to compare."}
          </div>
        )}

        {/* ─── CONTROLS BAR ─────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-5 print:hidden">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1 text-xs font-bold text-accent border border-accent/25">
              {validSlots.length === 0
                ? "No projects selected yet"
                : validSlots.length === 1
                  ? "1 project selected — add one more to compare"
                  : `Comparing ${validSlots.length} of ${slots.length} projects`}
            </span>
            <span className="text-xs text-muted-foreground hidden sm:inline">
              (Add up to 10 compounds simultaneously)
            </span>
          </div>

          <div className="flex items-center gap-4 flex-wrap">
            <label className="flex items-center gap-2 text-xs font-semibold text-foreground cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showDiffsOnly}
                onChange={(e) => setShowDiffsOnly(e.target.checked)}
                className="rounded border-border text-accent focus:ring-accent"
              />
              <Filter className="h-3.5 w-3.5 text-muted-foreground" />
              Show Differences Only
            </label>

            {slots.length < 10 && (
              <Button
                size="sm"
                onClick={handleAddSlot}
                className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold h-8.5 px-3.5 cursor-pointer shadow-soft"
              >
                <Plus className="h-3.5 w-3.5 mr-1 text-accent" />
                Add Project Slot
              </Button>
            )}
          </div>
        </div>

        {/* What is being compared, in one line, before any figure is read. */}
        {validSlots.length > 0 && (
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            <span className="font-bold text-foreground">Comparing:</span>{" "}
            {validSlots.map((s, idx) => (
              <span key={s.slot.id}>
                {idx > 0 ? " · " : ""}
                <span className="font-semibold text-foreground">{s.comp?.name}</span> —{" "}
                {s.specs.scopeLabel}
              </span>
            ))}
          </p>
        )}

        {/* ─── SECTION 1: PROJECT SLOTS OVERVIEW ─────────────────── */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="text-xs font-extrabold uppercase tracking-widest text-primary flex items-center gap-2">
              <Building2 className="h-4 w-4 text-accent" />
              <span>Compared Projects ({validSlots.length})</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {slots.map((slot, idx) => {
              const comp = compoundBySlug(slot.slug);
              const avail = availabilityBySlug(slot.slug);
              const opts = availabilityReady ? scopeOptions(slot.slug) : { clusters: [], types: [], units: [] };
              // Phases can be priced by unit type only (The Lakes inside SODIC East), so the
              // phase list comes from every breakdown row, not just from real units.
              const slotAvail = availabilityBySlug(slot.slug);
              const clusterNames = [
                ...new Set([
                  ...opts.clusters,
                  ...((slotAvail?.breakdown ?? [])
                    .map((b) => b.cluster)
                    .filter((c): c is string => !!c)),
                ]),
              ].sort();
              const isSearchOpen = activeSearchSlotId === slot.id;

              return (
                <div
                  key={slot.id}
                  className="rounded-2xl border border-border bg-card shadow-soft p-4 flex flex-col space-y-3 relative transition-all duration-200 hover:border-accent/40"
                >
                  {/* Slot Header */}
                  <div className="flex items-center justify-between border-b border-border/60 pb-2">
                    <span className="text-[10px] font-black uppercase tracking-wider text-accent">
                      Slot #{idx + 1}
                    </span>
                    {slots.length > 2 && (
                      <button
                        onClick={() => handleRemoveSlot(slot.id)}
                        className="rounded-full p-1 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors cursor-pointer"
                        title="Remove this slot"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Project Selector Trigger */}
                  <div className="relative">
                    <button
                      onClick={() => setActiveSearchSlotId(isSearchOpen ? null : slot.id)}
                      className="w-full rounded-xl border border-border bg-background px-3 py-2 text-left text-xs font-bold text-foreground flex items-center justify-between hover:border-accent transition-colors shadow-2xs"
                    >
                      <span className="truncate">{comp ? comp.name : "Select Compound..."}</span>
                      <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    </button>

                    {/* Dropdown Popup */}
                    {isSearchOpen && (
                      <div className="absolute top-full left-0 right-0 z-50 mt-1 rounded-xl border border-border bg-popover p-2 shadow-xl space-y-2">
                        <div className="relative">
                          <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                          <input
                            type="text"
                            placeholder="Type compound or developer..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            autoFocus
                            className="w-full rounded-lg border border-border bg-background pl-8 pr-3 py-1.5 text-xs text-foreground focus:outline-none focus:border-accent"
                          />
                        </div>
                        <div className="max-h-52 overflow-y-auto space-y-1 divide-y divide-border/30">
                          {filteredCompounds.map((c) => (
                            <button
                              key={c.slug}
                              onClick={() => handleSelectCompound(slot.id, c.slug)}
                              className="w-full text-left px-2.5 py-1.5 text-xs rounded-md hover:bg-accent/10 hover:text-accent font-medium text-foreground transition-colors flex flex-col"
                            >
                              <span className="font-bold">{c.name}</span>
                              <span className="text-[10px] text-muted-foreground">{c.developer} • {(c.destination || "").replace(/-/g, " ")}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Visual Project Thumbnail */}
                  {comp ? (
                    <div className="aspect-16/10 w-full rounded-xl overflow-hidden bg-muted relative group">
                      <img
                        src={comp.hero}
                        alt={comp.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-white text-[10px] pointer-events-none">
                        <span className="font-semibold truncate text-white/90">{comp.developer}</span>
                        <span className="font-bold text-accent capitalize">{(comp.destination || "").replace(/-/g, " ")}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="aspect-16/10 w-full rounded-xl border border-dashed border-border bg-muted/30 flex flex-col items-center justify-center p-4 text-center text-muted-foreground">
                      <Building2 className="h-6 w-6 mb-1 opacity-40 text-primary" />
                      <span className="text-[11px] font-medium">Select a compound above</span>
                    </div>
                  )}

                  {/* Comparison Granularity Selector */}
                  {avail && avail.breakdown.length > 0 && (
                    <div className="space-y-1 pt-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        Granularity:
                      </label>
                      <select
                        value={slot.selectedTypeIdx}
                        onChange={(e) => handleSelectUnitType(slot.id, e.target.value)}
                        className="w-full rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs font-semibold text-foreground focus:outline-none focus:border-accent cursor-pointer"
                      >
                        <option value="all">Whole project</option>
                        {clusterNames.length > 0 && (
                          <optgroup label="Phase / cluster">
                            {clusterNames.map((cluster) => {
                              const real = opts.units.filter((u) => u.cluster === cluster).length;
                              const rows = (slotAvail?.breakdown ?? []).filter((b) => b.cluster === cluster).length;
                              return (
                                <option key={cluster} value={`c:${cluster}`}>
                                  {cluster} ({real > 0 ? `${real} units` : `${rows} unit types`})
                                </option>
                              );
                            })}
                          </optgroup>
                        )}
                        {avail.breakdown.length > 0 && (
                          <optgroup label="Unit type">
                            {avail.breakdown.map((b, bIdx) => (
                              <option key={bIdx} value={`t${bIdx}`}>
                                {b.type}
                                {b.beds ? ` (${b.beds} beds)` : ""} ({Math.round(b.minSqm)}m²)
                              </option>
                            ))}
                          </optgroup>
                        )}
                        {opts.units.length > 0 && (
                          <optgroup label="One unit">
                            {opts.units.slice(0, 200).map((u) => (
                              <option key={u.id} value={`u:${u.id}`}>
                                {u.beds ? `${u.beds} bed ` : ""}
                                {u.type} {Math.round(u.areaSqm)}m² · {u.cluster || "no cluster"} ·{" "}
                                {formatExactPrice(u.priceEGP, currency)}
                              </option>
                            ))}
                          </optgroup>
                        )}
                      </select>
                    </div>
                  )}

                  {comp && (
                    <div className="pt-1">
                      <Link
                        to="/projects/$slug"
                        params={{ slug: comp.slug }}
                        target="_blank"
                        className="text-[11px] font-bold text-accent hover:underline inline-flex items-center gap-1"
                      >
                        View full project details <ExternalLink className="h-3 w-3" />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ─── PRICE PER M² HEADLINE ──────────────────────────────── */}
        {validSlots.some((s) => s.specs.sqmHeadline) && (
          <div className="space-y-4">
            <div className="text-xs font-extrabold uppercase tracking-widest text-primary flex items-center gap-2">
              <Wallet className="h-4 w-4 text-accent" />
              <span>Price per m²</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {validSlots.map((s) => {
                const h = s.specs.sqmHeadline;
                if (!h) return null;
                return (
                  <div
                    key={s.slot.id}
                    className="rounded-2xl border border-border bg-card p-4 shadow-soft space-y-1"
                  >
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-wider text-accent">
                      <span>{s.comp?.name}</span>
                      {s.specs.soldOutScope && <SoldOutBadge />}
                    </div>
                    <div className="font-display text-2xl font-extrabold text-foreground">
                      {formatExactPrice(h.cheapest, currency)}
                      <span className="text-xs font-semibold text-muted-foreground"> / m²</span>
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      Cheapest unit: {Math.round(h.area)} m² at{" "}
                      {formatExactPrice(Math.round(h.price / 1e4) * 1e4, currency)}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      Range {formatExactPrice(h.lo, currency)} – {formatExactPrice(h.hi, currency)} / m²
                      {" · "}
                      {h.units} priced {h.units === 1 ? "unit" : "units"}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ─── PAYMENT PLANS SIDE BY SIDE ─────────────────────────── */}
        {validSlots.some((s) => s.specs.planSummary) && (
          <div className="space-y-4">
            <div className="text-xs font-extrabold uppercase tracking-widest text-primary flex items-center gap-2">
              <Calendar className="h-4 w-4 text-accent" />
              <span>Payment plans</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {validSlots.map((s) => {
                const plan = s.specs.planSummary;
                if (!plan) return null;
                return (
                  <div
                    key={s.slot.id}
                    className="rounded-2xl border border-border bg-card p-4 shadow-soft space-y-2"
                  >
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-wider text-accent">
                      <span>{s.comp?.name}</span>
                      {s.specs.soldOutScope && <SoldOutBadge />}
                    </div>
                    <div className="text-xs font-bold text-foreground">{plan.label}</div>
                    <dl className="space-y-1 text-[11px]">
                      <div className="flex justify-between gap-3">
                        <dt className="text-muted-foreground">Down payment</dt>
                        <dd className="font-semibold text-foreground">
                          {formatExactPrice(plan.downPayment, currency)}
                          {typeof plan.downPaymentPct === "number" ? ` (${plan.downPaymentPct}%)` : ""}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-muted-foreground">Years</dt>
                        <dd className="font-semibold text-foreground">
                          {plan.cash ? "Cash" : plan.years || "Not stated"}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-muted-foreground">
                          {plan.cash
                            ? "Total"
                            : plan.monthlyRisingPct
                              ? `Monthly instalment (+${plan.monthlyRisingPct}% a year)`
                              : "Monthly instalment"}
                        </dt>
                        <dd className="font-semibold text-foreground">
                          {plan.cash
                            ? formatExactPrice(plan.total, currency)
                            : formatExactPrice(plan.monthly, currency)}
                        </dd>
                      </div>
                      {!plan.cash && (
                        <div className="flex justify-between gap-3">
                          <dt className="text-muted-foreground">Total paid</dt>
                          <dd className="font-semibold text-foreground">
                            {formatExactPrice(plan.total, currency)}
                          </dd>
                        </div>
                      )}
                    </dl>
                    <div className="text-[10px] text-muted-foreground">
                      Computed on {formatExactPrice(plan.basis, currency)} · {plan.basisLabel}
                    </div>
                  </div>
                );
              })}
            </div>
            {planBasisNote(validSlots.map((s) => s.specs.planSummary?.basisArea ?? 0)) && (
              <p className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-[11px] text-foreground">
                {planBasisNote(validSlots.map((s) => s.specs.planSummary?.basisArea ?? 0))}
              </p>
            )}
          </div>
        )}

        {/* ─── SECTION 2: SPECIFICATION MATRIX TABLE ──────────────── */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="text-xs font-extrabold uppercase tracking-widest text-primary flex items-center gap-2">
              <Sliders className="h-4 w-4 text-accent" />
              <span>Technical Specification Matrix</span>
            </div>
            {showDiffsOnly && (
              <span className="text-xs text-accent font-semibold">
                Filtering: Showing differences only ({visibleRows.length} attributes)
              </span>
            )}
          </div>

          {validSlots.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center shadow-soft">
              <Building2 className="mx-auto h-7 w-7 text-accent/60" />
              <div className="mt-2 font-display text-lg font-bold text-foreground">
                Nothing to compare yet
              </div>
              <p className="mx-auto mt-1 max-w-md text-xs text-muted-foreground">
                Pick a compound in two of the slots above. The matrix fills in as soon as two
                projects are selected.
              </p>
            </div>
          ) : (
          <>
          {/* Phones: one card per project, so both projects read without pinching or
              scrolling sideways. Ten projects stack the same way. */}
          <div className="space-y-4 sm:hidden">
            {validSlots.map((s, idx) => (
              <div
                key={s.slot.id}
                className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden"
              >
                <div className="bg-primary px-4 py-3 text-primary-foreground">
                  <div className="text-[10px] font-black uppercase tracking-wider text-accent">
                    Project #{idx + 1}
                  </div>
                  <div className="font-display text-base font-bold text-white">{s.comp?.name}</div>
                  <div className="text-[11px] text-primary-foreground/75">{s.comp?.developer}</div>
                </div>
                <dl className="divide-y divide-border">
                  {visibleRows.map((row, rIdx) => (
                    <div key={rIdx} className="flex gap-3 px-4 py-2.5">
                      <dt className="w-24 shrink-0 text-[11px] font-semibold text-muted-foreground">
                        {row.label}
                      </dt>
                      <dd className="min-w-0 flex-1 text-xs text-foreground">
                        <MatrixValue row={row} value={row.values[idx]} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <div className="hidden sm:block rounded-2xl border border-border bg-card overflow-hidden shadow-soft">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[700px]">
                {/* Header Row */}
                <thead>
                  <tr className="border-b border-border bg-primary text-primary-foreground">
                    <th className="p-4 text-xs font-extrabold uppercase tracking-wider text-accent w-56 shrink-0">
                      Specification
                    </th>
                    {validSlots.map((s, idx) => (
                      <th key={s.slot.id} className="p-4 text-xs font-bold text-white min-w-[200px]">
                        <div className="text-[10px] text-accent font-black uppercase tracking-wider">
                          Project #{idx + 1}
                        </div>
                        <div className="font-display text-base font-bold mt-0.5 text-white">
                          {s.comp?.name}
                        </div>
                        <div className="text-[11px] text-primary-foreground/75 font-normal">
                          {s.comp?.developer}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                {/* Table Body */}
                <tbody className="divide-y divide-border text-xs">
                  {visibleRows.map((row, rIdx) => {
                    const RowIcon = row.icon;
                    return (
                      <tr
                        key={rIdx}
                        className="hover:bg-muted/40 transition-colors"
                      >
                        <td className="p-4 font-semibold text-foreground flex items-center gap-2.5 bg-muted/20">
                          <RowIcon className="h-4 w-4 text-accent shrink-0" />
                          <span>{row.label}</span>
                        </td>
                        {row.values.map((valObj, vIdx) => (
                          <td
                            key={vIdx}
                            className={`p-4 font-medium transition-colors ${
                              valObj.isHighlight
                                ? "bg-accent/10 font-bold text-foreground"
                                : "text-foreground"
                            }`}
                          >
                            <MatrixValue row={row} value={valObj} />
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          </>
          )}
        </div>

        {/* ─── FOOTER BRANDING CARD ─────────────────────────────── */}
        <div className="rounded-2xl border border-border bg-card p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-soft">
          <div className="space-y-1 text-center sm:text-left">
            <div className="text-[11px] font-bold uppercase tracking-wider text-accent">
              Property Atlas Comparison Engine
            </div>
            <div className="font-display text-lg font-bold text-foreground">
              Egypt's Most Comprehensive Compound Atlas
            </div>
            <p className="text-xs text-muted-foreground">
              Data verified across {compoundCount}+ residential and coastal masterplans.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/map" search={{ destination: "", dev: "", q: "" }}>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full border-border text-xs font-bold cursor-pointer"
              >
                Open Map View
              </Button>
            </Link>
            <Link to="/projects" search={{ destination: "", dev: "", q: "" }}>
              <Button
                size="sm"
                className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold cursor-pointer"
              >
                Browse All Compounds
              </Button>
            </Link>
          </div>
        </div>

      </div>

      {manualCopy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-5 shadow-xl">
            <div className="font-display text-lg font-bold text-foreground">{manualCopy.title}</div>
            <p className="mt-1 text-xs text-muted-foreground">
              This browser would not copy for us. The text below is selected: copy it with
              Ctrl+C (Cmd+C on a Mac).
            </p>
            <textarea
              readOnly
              autoFocus
              onFocus={(e) => e.currentTarget.select()}
              value={manualCopy.text}
              rows={6}
              className="mt-3 w-full resize-none rounded-xl border border-border bg-secondary/40 p-3 text-xs text-foreground"
            />
            <div className="mt-3 flex justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                className="rounded-full text-xs font-bold cursor-pointer"
                onClick={() => setManualCopy(null)}
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </Shell>
  );
}
