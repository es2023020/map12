import {
  encodeOffer,
  offerTerms,
  readOfferSnapshot,
  type OfferSnapshot,
} from "@/lib/property-offer";
import { downloadOfferPdf } from "@/lib/offer-pdf";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo, useEffect, useRef } from "react";
import { Shell } from "@/components/layout/Shell";
import { useStore } from "@/lib/store";
import {
  formatCurrency,
  formatExactPrice,
  toCurrency,
  toEgp,
  type CurrencyCode,
} from "@/lib/currency";
import { useCurrency } from "@/lib/use-currency";
import { planNumbers, type PlanInput } from "@/lib/plan-math";
import { growingMonthlyFor, type GrowingMonthly } from "@/lib/budget-monthly";
import {
  Calculator,
  ChevronDown,
  Phone,
  Wallet,
  Calendar,
  TrendingDown,
  Building2,
  CheckCircle2,
  Info,
  Search,
  Sliders,
  MapPin,
  Tag,
} from "lucide-react";
import { destinations } from "@/data/destinations";
import { compounds as staticCompounds, compoundBySlug } from "@/data/compounds";
import { formatDeliveryStatus, isReadyToMove, hasRTMUnits, hasOffPlanUnits } from "@/lib/delivery";
import { plansForProject, defaultPlan, isVerified, type PaymentPlan } from "@/data/payment-plans";
import { telLink } from "@/lib/contact";
import { placeName } from "@/lib/place-name";
import { formatArea } from "@/lib/format-area";

export const Route = createFileRoute("/calculator")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { project?: string; unitId?: string; unitType?: string; price?: string | number } => ({
    project: typeof search.project === "string" ? search.project : "",
    unitId: typeof search.unitId === "string" ? search.unitId : "",
    unitType: typeof search.unitType === "string" ? search.unitType : "",
    // A number in the URL (price=21000000) stringifies cleanly; an older quoted
    // string is still accepted so existing links keep working.
    price:
      typeof search.price === "number"
        ? search.price
        : typeof search.price === "string"
          ? search.price
          : undefined,
  }),
  loader: async () => {
    const { loadAvailabilityAsync } = await import("@/data/availability");
    await loadAvailabilityAsync();
  },
  head: () => ({
    meta: [
      { title: "Payment Calculator — Property Atlas" },
      {
        name: "description",
        content:
          "Calculate down payment, monthly, quarterly and annual installments for any Egyptian real-estate project.",
      },
    ],
  }),
  component: CalculatorPage,
});

const DURATIONS = [5, 7, 8, 10, 12, 15];
const OFFERABLE_UNIT_STATUSES = new Set(["available", "last unit", "last units"]);
/** The importer only lists buyable rows, but a row without a status still means buyable. */
const isOfferableUnit = (status: unknown) => {
  const s = String(status ?? "")
    .trim()
    .toLowerCase();
  return s === "" || OFFERABLE_UNIT_STATUSES.has(s);
};
const DP_OPTIONS = [2.5, 5, 10, 15, 20, 25, 30, 40, 50];

function fmt(n: number, decimals = 2) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(decimals) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(0) + "K";
  return n.toFixed(0);
}

// Full amounts, in whichever currency the visitor is browsing in.
function fmtMoneyIn(n: number, code: CurrencyCode) {
  return formatExactPrice(n, code);
}

// The visitor types an amount in the currency they are browsing in: 20000 means
// twenty thousand, not twenty million. "200K" and "15M" say millions explicitly.
function parseBudgetInput(input: string): number {
  const cleaned = input.toLowerCase().replace(/[^0-9.mk]/g, "");
  const match = cleaned.match(/^([0-9]*\.?[0-9]+)([mk]?)$/);
  if (!match) return 0;
  const n = parseFloat(match[1]);
  if (!Number.isFinite(n) || n <= 0) return 0;
  if (match[2] === "m") return n * 1_000_000;
  if (match[2] === "k") return n * 1_000;
  return n;
}

function matchDestination(compDest: string, filterVal: string | string[]): boolean {
  if (!filterVal || (Array.isArray(filterVal) && filterVal.length === 0)) return true;
  const filters = Array.isArray(filterVal) ? filterVal : [filterVal];

  return filters.some((f) => {
    if (!f) return true;
    if (f === "macro-new-cairo") {
      const eastCairoSlugs = [
        "new-cairo",
        "mostakbal-city",
        "shorouk",
        "heliopolis",
        "obour",
        "sarai",
        "6th-settlement",
        "eastern-expansion",
        "new-administrative-capital",
      ];
      return eastCairoSlugs.includes(compDest);
    }
    if (f === "macro-west-cairo") {
      const westCairoSlugs = ["sheikh-zayed", "new-zayed", "6th-october", "northern-expansion"];
      return westCairoSlugs.includes(compDest);
    }
    if (f === "macro-north-coast") {
      const sahelSlugs = [
        "sidi-heneish",
        "ras-el-hekma",
        "al-dabaa",
        "ghazala-bay",
        "sidi-abdelrahman",
        "new-alamein",
      ];
      return sahelSlugs.includes(compDest);
    }
    return compDest === f;
  });
}

function matchPropertyType(typeStr: string | string[] | undefined, filterVal: string): boolean {
  if (!filterVal) return true;
  if (!typeStr) return false;

  const checkSingle = (t: string) => {
    const lowerT = t.toLowerCase();
    switch (filterVal) {
      case "Apartment":
        return (
          lowerT.includes("apartment") ||
          lowerT.includes("studio") ||
          lowerT.includes("condo") ||
          lowerT.includes("br")
        );
      case "Duplex":
        return (
          lowerT.includes("duplex") ||
          lowerT.includes("i-villa") ||
          lowerT.includes("ivilla") ||
          lowerT.includes("sky villa") ||
          lowerT.includes("park villa") ||
          lowerT.includes("family house")
        );
      case "Penthouse":
        return lowerT.includes("penthouse") || lowerT.includes("loft");
      case "Town House":
        return (
          lowerT.includes("town") ||
          lowerT.includes("quad") ||
          lowerT.includes("fourplex") ||
          lowerT.includes("court")
        );
      case "Twin House":
        return lowerT.includes("twin");
      case "Villa":
        return (
          lowerT.includes("villa") ||
          lowerT.includes("stand alone") ||
          lowerT.includes("standalone") ||
          lowerT.includes("mansion") ||
          lowerT.includes("palace")
        );
      case "Chalet":
        return (
          lowerT.includes("chalet") ||
          lowerT.includes("cabana") ||
          lowerT.includes("cabin") ||
          lowerT.includes("beach house")
        );
      case "Commercial":
        return (
          lowerT.includes("office") ||
          lowerT.includes("retail") ||
          lowerT.includes("clinic") ||
          lowerT.includes("commercial")
        );
      default:
        return lowerT.includes(filterVal.toLowerCase());
    }
  };

  if (Array.isArray(typeStr)) {
    return typeStr.some(checkSingle);
  }
  return checkSingle(typeStr);
}

function CalculatorPage() {
  const { currency, moneyM } = useCurrency();
  // Every figure on this page formats through the visitor's currency.
  const fmtEGP = (n: number) => fmtMoneyIn(n, currency);
  const compoundsList = useStore((s) => s.compoundsList) || [];
  const availabilityList = useStore((s) => s.availabilityList) || [];

  const allCompounds = useMemo(() => {
    if (compoundsList && compoundsList.length > 0) return compoundsList;
    return staticCompounds;
  }, [compoundsList]);

  const mainCompounds = useMemo(() => {
    return allCompounds.filter((c) => {
      if (c.parentSlug) return false;
      const avail = availabilityList.find((a) => a.slug === c.slug);
      if (!avail) return false;
      const hasRealUnits = typeof avail.totalAvailable === "number" && avail.totalAvailable > 0;
      const hasTypeLevel = typeof avail.typeLevelTotal === "number" && avail.typeLevelTotal > 0;
      if (!hasRealUnits && !hasTypeLevel) return false;
      if (!Array.isArray(avail.breakdown) || avail.breakdown.length === 0) return false;
      const hasPricing = avail.breakdown.some(
        (b: any) =>
          (typeof b.minPriceM === "number" && b.minPriceM > 0) ||
          (Array.isArray(b.units) && b.units.length > 0),
      );
      if (!hasPricing) return false;
      return true;
    });
  }, [allCompounds, availabilityList]);

  const {
    project: projectParam,
    unitId: unitIdParam,
    unitType: unitTypeParam,
    price: priceParam,
  } = Route.useSearch();
  const [mode, setMode] = useState<"project" | "budget">(
    projectParam || unitTypeParam || unitIdParam ? "project" : "budget",
  );

  const initialProjectSlug = useMemo(() => {
    if (projectParam) return projectParam;
    return mainCompounds[0]?.slug ?? allCompounds[0]?.slug ?? "";
  }, [projectParam, mainCompounds, allCompounds]);

  const [projectSlug, setProjectSlug] = useState(projectParam || initialProjectSlug);

  // Directly sync projectParam from URL query to projectSlug and force mode="project"
  useEffect(() => {
    if (projectParam) {
      setProjectSlug(projectParam);
      setMode("project");
    }
  }, [projectParam]);

  const [projectSearchQuery, setProjectSearchQuery] = useState("");

  const selectedProject = useMemo(() => {
    if (!projectSlug) return null;
    const match = allCompounds.find((c) => c.slug === projectSlug);
    if (match) return match;
    return compoundBySlug(projectSlug) ?? null;
  }, [projectSlug, allCompounds]);

  const filteredMainCompounds = useMemo(() => {
    let list = allCompounds.length > 0 ? allCompounds : mainCompounds;
    if (projectSearchQuery.trim()) {
      const q = projectSearchQuery.toLowerCase().trim();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.developer.toLowerCase().includes(q) ||
          c.destination.toLowerCase().includes(q),
      );
    }
    if (selectedProject && !list.some((c) => c.slug === selectedProject.slug)) {
      list = [selectedProject, ...list];
    }
    return list;
  }, [allCompounds, mainCompounds, projectSearchQuery, selectedProject]);

  useEffect(() => {
    if (projectSearchQuery.trim() && filteredMainCompounds.length > 0) {
      if (!filteredMainCompounds.some((c) => c.slug === projectSlug)) {
        setProjectSlug(filteredMainCompounds[0].slug);
      }
    }
  }, [filteredMainCompounds, projectSearchQuery, projectSlug]);

  // 15M EGP in whatever currency the visitor is browsing in, so the default is
  // always inside the slider's own range.
  const [budgetText, setBudgetText] = useState(() =>
    Math.round(toCurrency(15_000_000, useStore.getState().currency)).toLocaleString("en-US"),
  );
  const [dpPct, setDpPct] = useState(10);
  const [duration, setDuration] = useState(8);
  const [offerLink, setOfferLink] = useState("");
  const [offerStatus, setOfferStatus] = useState("");
  const [offerBusy, setOfferBusy] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const [unitType, setUnitType] = useState("");
  const [tab, setTab] = useState<"monthly" | "quarterly" | "annual">("monthly");

  // New unit selector state
  const [selectedUnitId, setSelectedUnitId] = useState("");

  // Advanced filters for "Find by Budget" mode
  const [budgetDestFilters, setBudgetDestFilters] = useState<string[]>([]);
  const [budgetTypeFilter, setBudgetTypeFilter] = useState("");
  const [budgetStatusFilter, setBudgetStatusFilter] = useState<"all" | "RTM" | "Off-Plan">("all");

  // Pagination / expansion limits for matched properties
  const [visibleUnitsLimit, setVisibleUnitsLimit] = useState(8);
  const [visibleProjectsLimit, setVisibleProjectsLimit] = useState(6);

  const projectAvail = useMemo(
    () => availabilityList.find((a) => a.slug === projectSlug),
    [projectSlug, availabilityList],
  );

  // Generate selectable unit types & specific individual units for the project
  const selectableItems = useMemo(() => {
    if (!projectAvail) return [];
    const list: Array<{
      id: string;
      label: string;
      offerUnit: string;
      offerEligible: boolean;
      offerDetails: NonNullable<OfferSnapshot["details"]>;
      priceM: number;
      paymentPlan?: string;
      planPrices?: Array<{ planId: string; priceM: number }>;
    }> = [];
    projectAvail.breakdown.forEach((b: any, bIdx: number) => {
      // Add the unit type group
      list.push({
        id: `type-${bIdx}`,
        offerUnit: `${b.type}${b.beds ? ` (${b.beds} BR)` : ""}${b.minSqm && b.maxSqm ? ` · ${b.minSqm}–${b.maxSqm} sqm` : ""}`,
        offerEligible: b.soldOut !== true && Number(b.minPriceM) > 0,
        offerDetails: {
          type: b.type,
          area:
            b.minSqm && b.maxSqm
              ? b.minSqm === b.maxSqm
                ? `${b.minSqm} sqm`
                : `${b.minSqm}–${b.maxSqm} sqm`
              : undefined,
          beds: b.beds ? `${b.beds} bedrooms` : "Not listed",
          cluster: b.cluster || undefined,
          delivery: b.deliveryNote || undefined,
        },
        label: `${b.type}${b.beds ? ` (${b.beds} BR)` : ""} · ${formatCurrency(b.minPriceM, currency)}+ (Starting)`,
        priceM: b.minPriceM,
        paymentPlan: b.paymentPlan,
        planPrices: b.planPrices,
      });
      // Add individual units inside this type group
      (b.units ?? []).forEach((u: any) => {
        list.push({
          id: `unit-${u.id}`,
          offerUnit: `${b.type}${u.beds ? ` (${u.beds} BR)` : ""}${u.areaSqm ? ` · ${u.areaSqm} sqm` : ""}${u.unitNo ? ` · Unit ${u.unitNo}` : ""}`,
          offerEligible: isOfferableUnit(u.status),
          offerDetails: {
            type: b.type,
            area: u.areaSqm ? `${u.areaSqm} sqm` : undefined,
            beds: u.beds ? `${u.beds} bedrooms` : "Not listed",
            cluster: u.cluster || b.cluster || undefined,
            delivery: u.deliveryNote || b.deliveryNote || undefined,
          },
          label: `  ↳ Unit ${u.unitNo || "U-Row"} · ${b.type} · ${u.beds} BR · ${u.areaSqm} sqm · ${formatCurrency(u.priceEGP / 1_000_000, currency)} (${u.status})`,
          priceM: u.priceEGP / 1_000_000,
          paymentPlan: u.paymentPlan || b.paymentPlan,
          planPrices: u.planPrices ?? b.planPrices,
        });
      });
    });
    return list;
  }, [projectAvail, currency]);

  // Auto-select unit or unit type when passed in URL params
  useEffect(() => {
    if (selectableItems.length === 0) return;
    if (unitIdParam) {
      const match = selectableItems.find(
        (item) => item.id === `unit-${unitIdParam}` || item.id === unitIdParam,
      );
      if (match) {
        setSelectedUnitId(match.id);
        return;
      }
    }
    if (unitTypeParam) {
      const want = unitTypeParam.toLowerCase();
      const match =
        selectableItems.find((item) => item.label.toLowerCase().startsWith(want)) ??
        selectableItems.find((item) => item.label.toLowerCase().includes(want));
      if (match) {
        setSelectedUnitId(match.id);
        return;
      }
    }
    if (priceParam) {
      // The router stores search values JSON-encoded, so a price can arrive as "21000000".
      const priceNum = parseFloat(String(priceParam).replace(/[^0-9.]/g, ""));
      if (!isNaN(priceNum) && priceNum > 0) {
        const priceM = priceNum > 1000 ? priceNum / 1_000_000 : priceNum;
        const closest = [...selectableItems].sort(
          (a, b) => Math.abs(a.priceM - priceM) - Math.abs(b.priceM - priceM),
        )[0];
        if (closest) {
          setSelectedUnitId(closest.id);
        }
      }
    }
  }, [selectableItems, unitIdParam, unitTypeParam, priceParam]);

  const activeUnitItem = useMemo(() => {
    return selectableItems.find((item) => item.id === selectedUnitId);
  }, [selectedUnitId, selectableItems]);

  // The row the calculator falls back to when no unit is picked: the cheapest unit/type,
  // which is what the "Default (minimum …)" option shows.
  const defaultUnitItem = selectableItems[0];

  // Plans in the order Sayed set on 8 Dec 2026: the plan stored with the unit first (the one
  // the availability row carries), then the project's own stated plan, then the other plans.
  // Every plan stays selectable, so he can switch at any point.
  const unitPlanText = activeUnitItem?.paymentPlan ?? defaultUnitItem?.paymentPlan;
  const projectPlans: PaymentPlan[] = useMemo(() => {
    if (mode !== "project" || !selectedProject) return [];
    return plansForProject(selectedProject, unitPlanText);
  }, [mode, selectedProject, unitPlanText]);

  useEffect(() => {
    if (projectPlans.length) {
      const d = defaultPlan(projectPlans);
      setSelectedPlanId(d.id);
      setDpPct(d.kind === "cash" ? 100 : (d.downPaymentPct ?? 10));
      setDuration(d.kind === "cash" ? 1 : Math.min(Math.max(d.years, 1), Math.max(...DURATIONS)));
    } else {
      setSelectedPlanId(null);
    }
  }, [projectPlans]);

  const selectedPlan = projectPlans.find((p) => p.id === selectedPlanId) ?? null;
  const isCashPlan = selectedPlan?.kind === "cash";
  // Lump sums only apply while dp/duration still match the plan (manual tweaks make it a custom plan)
  const planMatches =
    !!selectedPlan &&
    (isCashPlan ||
      (dpPct === selectedPlan.downPaymentPct &&
        duration === Math.min(Math.max(selectedPlan.years, 1), Math.max(...DURATIONS))));
  const lumpPct =
    planMatches && !isCashPlan
      ? (selectedPlan!.month3Pct ?? 0) +
        (selectedPlan!.month6Pct ?? 0) +
        (selectedPlan!.deliveryPct ?? 0)
      : 0;

  const pickPlan = (p: PaymentPlan) => {
    setSelectedPlanId(p.id);
    setDpPct(p.kind === "cash" ? 100 : (p.downPaymentPct ?? dpPct));
    setDuration(p.kind === "cash" ? 1 : Math.min(Math.max(p.years, 1), Math.max(...DURATIONS)));
  };

  // Reset selected unit when project changes (except on initial load with URL params)
  const [prevProjectSlug, setPrevProjectSlug] = useState(projectSlug);
  useEffect(() => {
    if (prevProjectSlug && prevProjectSlug !== projectSlug) {
      setSelectedUnitId("");
    }
    setPrevProjectSlug(projectSlug);
  }, [projectSlug, prevProjectSlug]);

  // The budget box is typed in the visitor's currency; the maths stays in EGP.
  const parsedPriceTyped = useMemo(() => parseBudgetInput(budgetText), [budgetText]);
  // parseBudgetInput returns the visitor's currency units; the maths stays in EGP millions.
  const parsedPrice = useMemo(
    () => toEgp(parsedPriceTyped, currency) / 1_000_000,
    [parsedPriceTyped, currency],
  );
  // Keep the same real budget when the currency is switched.
  const lastCurrency = useRef(currency);
  useEffect(() => {
    if (lastCurrency.current === currency) return;
    const typed = parseBudgetInput(budgetText);
    if (typed > 0) {
      const egp = toEgp(typed, lastCurrency.current);
      const shown = Math.round(toCurrency(egp, currency));
      setBudgetText(shown.toLocaleString("en-US"));
    }
    lastCurrency.current = currency;
  }, [currency, budgetText]);

  // When the sheet prices the unit under the selected plan (e.g. its 5-year price), that price
  // is the one the calculator uses. With no plan-tied price the single price stands.
  const planTiedPriceM =
    selectedPlan && planMatches
      ? activeUnitItem?.planPrices?.find((p) => p.planId === `${selectedPlan.years}y`)?.priceM
      : undefined;
  const basePrice =
    mode === "project"
      ? (planTiedPriceM ??
        (activeUnitItem ? activeUnitItem.priceM : (selectedProject?.priceFrom ?? 5)))
      : parsedPrice || 5;

  const cashDiscount = isCashPlan ? (selectedPlan!.cashDiscountPct ?? 0) : 0;

  // What the visitor reads must describe the plan being calculated. The developer's
  // stored text for the unit does not move when they change the down payment or the
  // term, so it went stale the moment they did.
  const activePlanLabel = planMatches
    ? (selectedPlan?.label ?? "")
    : isCashPlan
      ? `Cash${cashDiscount ? ` (${cashDiscount}% discount)` : ""}`
      : `${dpPct}% down · ${duration} year${duration === 1 ? "" : "s"}`;
  // One calculation, shared with the project page's plan cards: see lib/plan-math.
  const planInput: PlanInput = {
    priceEgp: basePrice * 1_000_000,
    downPaymentPct: isCashPlan ? 100 : dpPct,
    years: duration,
    month3Pct: planMatches && !isCashPlan ? selectedPlan!.month3Pct : 0,
    month6Pct: planMatches && !isCashPlan ? selectedPlan!.month6Pct : 0,
    deliveryPct: planMatches && !isCashPlan ? selectedPlan!.deliveryPct : 0,
    cash: isCashPlan,
    cashDiscountPct: isCashPlan ? selectedPlan!.cashDiscountPct : 0,
    scheduleSpec: planMatches && !isCashPlan ? selectedPlan!.scheduleSpec : undefined,
  };
  const planMath = planNumbers(planInput);
  const canOffer =
    mode === "project" && !!selectedProject && !!activeUnitItem?.offerEligible && basePrice > 0;
  useEffect(() => {
    setOfferLink("");
    setOfferStatus("");
  }, [projectSlug, selectedUnitId, selectedPlanId, dpPct, duration, basePrice]);

  const makeOffer = async (download: boolean) => {
    if (!canOffer || !selectedProject || !activeUnitItem || offerBusy) return;
    setOfferStatus("");
    const date = new Intl.DateTimeFormat("en-CA", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      timeZone: "Africa/Cairo",
    }).format(new Date());
    const snapshot: OfferSnapshot = {
      v: 1,
      project: selectedProject.name,
      developer: selectedProject.developer,
      slug: selectedProject.slug,
      unit: activeUnitItem.offerUnit,
      basis: activeUnitItem.id.startsWith("unit-") ? "listing" : "starting",
      terms: offerTerms(planInput),
      custom: !planMatches || !selectedPlan || !isVerified(selectedPlan),
      date,
      input: { ...planInput, priceEgp: Math.round(planInput.priceEgp) },
      details: activeUnitItem.offerDetails,
    };
    const encoded = encodeOffer(snapshot);
    if (!readOfferSnapshot(encoded)) {
      setOfferStatus(
        "These terms do not reconcile to the listed price. Choose another plan or check the inputs.",
      );
      return;
    }
    const share = new URL("/offer", window.location.origin);
    share.searchParams.set("estimate", encoded);
    setOfferLink(share.toString());
    if (download) {
      setOfferBusy(true);
      try {
        await downloadOfferPdf(snapshot);
        setOfferStatus("Offer PDF downloaded.");
      } catch {
        setOfferStatus("Could not build the PDF. The offer link is still available.");
      } finally {
        setOfferBusy(false);
      }
    } else {
      try {
        await navigator.clipboard.writeText(share.toString());
        setOfferStatus("Offer link copied.");
      } catch {
        setOfferStatus("Copy the offer link below.");
      }
    }
  };

  // plan-math works in EGP; the rest of this page works in millions, so convert once.
  const M = 1_000_000;
  const downPayment = planMath.downPayment / M;
  const month3Amt = planMath.month3 / M;
  const month6Amt = planMath.month6 / M;
  const deliveryAmt = planMath.delivery / M;
  const remaining = planMath.remaining / M;
  const totalMonths = planMath.months;
  const monthly = planMath.monthly / M;
  const quarterly = planMath.quarterly / M;
  const annual = planMath.annual / M;

  const schedule = useMemo(() => {
    return DURATIONS.map((yr) => {
      const rem = remaining;
      const mo = rem / (yr * 12);
      const qt = rem / (yr * 4);
      const an = rem / yr;
      return { yr, mo, qt, an };
    });
  }, [basePrice, remaining]);

  const suitableUnits = useMemo(() => {
    const list: Array<{
      projectSlug: string;
      projectName: string;
      developer: string;
      type: string;
      beds: number;
      finishing: string;
      areaSqm: number;
      priceEGP: number;
      paymentPlan: string;
      deliveryNote: string;
      unitId: string;
      /** Set when the unit's plan grows, so the list shows the plan's first-year instalment. */
      growingMonthly: GrowingMonthly | null;
    }> = [];

    availabilityList.forEach((p) => {
      const comp = compoundsList.find((c) => c.slug === p.slug);
      if (!comp) return;
      const hasRealUnits = typeof p.totalAvailable === "number" && p.totalAvailable > 0;
      const hasTypeLevel = typeof p.typeLevelTotal === "number" && p.typeLevelTotal > 0;
      if (
        (!hasRealUnits && !hasTypeLevel) ||
        !Array.isArray(p.breakdown) ||
        p.breakdown.length === 0
      )
        return;

      // Filter by destination
      if (!matchDestination(comp.destination, budgetDestFilters)) return;

      p.breakdown.forEach((b: any) => {
        // Filter by unit type
        if (budgetTypeFilter && !matchPropertyType(b.type, budgetTypeFilter)) return;

        const units = b.units ?? [];
        units.forEach((u: any) => {
          const deliveryNote = u.deliveryNote || b.deliveryNote || "";
          const isRTM = isReadyToMove(comp.deliveryYear, deliveryNote, comp.status);

          if (budgetStatusFilter === "RTM" && !isRTM) return;
          if (budgetStatusFilter === "Off-Plan" && isRTM) return;

          const budgetLimit = basePrice * 1_000_000;
          if (u.priceEGP > 0 && u.priceEGP <= budgetLimit) {
            list.push({
              projectSlug: p.slug,
              projectName: comp.name,
              developer: p.developer || comp.developer,
              type: b.type || "Unit",
              beds: u.beds || b.beds || 0,
              finishing: u.finishing || b.finishing || "Finished",
              areaSqm: u.areaSqm || 0,
              priceEGP: u.priceEGP,
              paymentPlan: u.paymentPlan || b.paymentPlan || comp.paymentPlan,
              deliveryNote: deliveryNote,
              unitId: u.id,
              growingMonthly: growingMonthlyFor(
                comp,
                u.paymentPlan || b.paymentPlan || comp.paymentPlan,
                u.priceEGP,
              ),
            });
          }
        });
      });
    });

    // A unit can appear under more than one type row; the buyer should see it once.
    const seen = new Set<string>();
    return list
      .filter((u) => {
        // The same home can be listed under more than one type row, and type-level
        // rows carry no unit id, so the key describes the unit itself.
        const key = `${u.projectSlug}|${u.type}|${u.beds}|${u.areaSqm}|${u.priceEGP}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .sort((a, b) => b.priceEGP - a.priceEGP);
  }, [
    basePrice,
    budgetDestFilters,
    budgetTypeFilter,
    budgetStatusFilter,
    compoundsList,
    availabilityList,
  ]);

  const suitableProjects = useMemo(() => {
    const budgetLimit = basePrice;
    const availMap = new Map(availabilityList.map((a) => [a.slug, a]));

    return mainCompounds
      .filter((c) => {
        const matchPrice = c.priceFrom <= budgetLimit;
        const matchDest = matchDestination(c.destination, budgetDestFilters);
        const matchType = !budgetTypeFilter || matchPropertyType(c.types, budgetTypeFilter);
        const avail = availMap.get(c.slug);
        const rtm = hasRTMUnits(c, avail);
        const offPlan = hasOffPlanUnits(c, avail);

        const matchStatus =
          budgetStatusFilter === "all" || (budgetStatusFilter === "RTM" ? rtm : offPlan);
        return matchPrice && matchDest && matchType && matchStatus;
      })
      .sort((a, b) => b.priceFrom - a.priceFrom);
  }, [
    basePrice,
    budgetDestFilters,
    budgetTypeFilter,
    budgetStatusFilter,
    mainCompounds,
    availabilityList,
  ]);

  const projectTypes = selectedProject?.types ?? [];

  // Render helper for suitable properties
  const renderSuitableProperties = () => (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-soft space-y-6">
      <div className="flex justify-between items-start flex-wrap gap-3">
        <div>
          <h3 className="font-display text-base font-semibold text-primary flex items-center gap-2">
            <TrendingDown className="h-5 w-5 text-accent" /> Properties matching {moneyM(basePrice)}{" "}
            Budget
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            Live units and starting compounds priced at or under your budget, in the currency you
            are browsing.
          </p>
        </div>

        {/* Dynamic Insight Banner */}
        <div className="rounded-lg bg-emerald-500/10 px-3 py-1.5 border border-emerald-500/20 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
          💡 Found {suitableProjects.length} Projects &amp; {suitableUnits.length} Live Units
        </div>
      </div>

      {/* Advanced Budget Filters */}
      <div className="grid gap-3 sm:grid-cols-3 bg-secondary/20 p-4 rounded-xl border border-border/40">
        <div>
          <label className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" /> Region Filter
            </span>
            {budgetDestFilters.length > 0 && (
              <span className="text-[10px] text-accent font-bold">
                {budgetDestFilters.length} selected
              </span>
            )}
          </label>
          <div className="relative">
            <select
              value=""
              onChange={(e) => {
                const val = e.target.value;
                if (!val) {
                  setBudgetDestFilters([]);
                } else if (!budgetDestFilters.includes(val)) {
                  setBudgetDestFilters([...budgetDestFilters, val]);
                }
              }}
              className="w-full appearance-none rounded-xl border border-border bg-card px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer"
            >
              <option value="">
                {budgetDestFilters.length === 0
                  ? "All Regions (Choose 1 or more)"
                  : "+ Add another region..."}
              </option>
              <optgroup label="Macro Regions">
                <option value="macro-new-cairo">New Cairo (All East)</option>
                <option value="macro-west-cairo">West Cairo (Zayed &amp; October)</option>
                <option value="macro-north-coast">North Coast (All Sahel)</option>
              </optgroup>
              <optgroup label="Specific Destinations">
                {destinations.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name} {budgetDestFilters.includes(d.slug) ? "✓" : ""}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>
          {budgetDestFilters.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-1.5">
              {budgetDestFilters.map((slug) => {
                const dName =
                  slug === "macro-new-cairo"
                    ? "New Cairo (All East)"
                    : slug === "macro-west-cairo"
                      ? "West Cairo (Zayed & October)"
                      : slug === "macro-north-coast"
                        ? "North Coast (All Sahel)"
                        : destinations.find((d) => d.slug === slug)?.name || slug;
                return (
                  <span
                    key={slug}
                    className="inline-flex items-center gap-1 rounded-full bg-accent/15 border border-accent/30 px-2 py-0.5 text-[10px] font-bold text-accent"
                  >
                    {dName}
                    <button
                      type="button"
                      onClick={() =>
                        setBudgetDestFilters(budgetDestFilters.filter((s) => s !== slug))
                      }
                      className="hover:text-destructive text-accent/80 font-bold"
                    >
                      ×
                    </button>
                  </span>
                );
              })}
              <button
                type="button"
                onClick={() => setBudgetDestFilters([])}
                className="text-[9px] font-semibold text-muted-foreground hover:text-primary underline px-1"
              >
                Clear
              </button>
            </div>
          )}
        </div>
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5 flex items-center gap-1">
            <Tag className="h-3 w-3" /> Property Type
          </label>
          <select
            value={budgetTypeFilter}
            onChange={(e) => setBudgetTypeFilter(e.target.value)}
            className="w-full appearance-none rounded-xl border border-border bg-card px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-accent"
          >
            <option value="">All Property Types</option>
            <option value="Apartment">Apartment &amp; Studio</option>
            <option value="Duplex">Duplex &amp; I-Villa</option>
            <option value="Penthouse">Penthouse &amp; Loft</option>
            <option value="Town House">Town House</option>
            <option value="Twin House">Twin House</option>
            <option value="Villa">Standalone Villa</option>
            <option value="Chalet">Chalet &amp; Cabana</option>
            <option value="Commercial">Commercial, Office &amp; Clinic</option>
          </select>
        </div>
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5 flex items-center gap-1">
            <Calendar className="h-3 w-3" /> Delivery Status
          </label>
          <select
            value={budgetStatusFilter}
            onChange={(e) => setBudgetStatusFilter(e.target.value as any)}
            className="w-full appearance-none rounded-xl border border-border bg-card px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-accent"
          >
            <option value="all">All (RTM &amp; Off-Plan)</option>
            <option value="RTM">RTM (Ready to Move)</option>
            <option value="Off-Plan">Off-Plan</option>
          </select>
        </div>
      </div>

      {suitableUnits.length > 0 ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-[10px] font-semibold uppercase tracking-wider text-accent flex items-center gap-1.5">
              <Search className="h-3 w-3" /> Matching Live Units ({suitableUnits.length} total)
            </h4>
            {suitableUnits.length > 8 && (
              <span className="text-[10px] text-muted-foreground font-medium">
                Showing {Math.min(visibleUnitsLimit, suitableUnits.length)} of{" "}
                {suitableUnits.length}
              </span>
            )}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {suitableUnits.slice(0, visibleUnitsLimit).map((u, i) => {
              const gm = u.growingMonthly;
              const uDp = gm ? gm.downPaymentEgp : u.priceEGP * (dpPct / 100);
              const uRem = isCashPlan ? 0 : u.priceEGP * (1 - dpPct / 100 - lumpPct / 100);
              // A growing plan has no flat monthly, so the list shows the first-year instalment
              // rather than an average the buyer would never pay.
              const uMonthly = gm ? gm.amountEgp : uRem / (duration * 12);
              return (
                <div
                  key={i}
                  className="group relative rounded-xl border border-border bg-secondary/30 p-3.5 hover:bg-card hover:border-accent/60 hover:shadow-lg transition-all duration-200 flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-start justify-between gap-1.5">
                      <span className="font-semibold text-primary text-xs truncate group-hover:text-accent transition-colors">
                        {u.projectName}
                      </span>
                      <span className="text-xs font-bold text-accent shrink-0">
                        {fmtEGP(u.priceEGP)}
                      </span>
                    </div>
                    <div className="text-[10px] text-muted-foreground">{u.developer}</div>
                    <div className="text-xs text-primary mt-2 font-medium">
                      {[
                        u.type,
                        u.beds > 0 ? `${u.beds} ${u.beds === 1 ? "Bed" : "Beds"}` : "",
                        u.areaSqm > 0 ? `${formatArea(u.areaSqm)} sqm` : "",
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </div>
                    <div className="text-[10px] text-muted-foreground mt-1 line-clamp-1">
                      {u.finishing} · {u.deliveryNote || "Contact for delivery"}
                    </div>
                  </div>

                  {/* Light Hover Popups for Down Payment & Monthly Payment */}
                  <div className="mt-3 opacity-95 transition-all">
                    <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-border/40 text-[10px]">
                      <div className="rounded-lg bg-accent/10 border border-accent/25 p-1.5 text-center">
                        <div className="text-[8px] uppercase tracking-wider text-muted-foreground font-bold">
                          💡{" "}
                          {gm
                            ? gm.downPaymentEgp > 0
                              ? Math.round((gm.downPaymentEgp / u.priceEGP) * 100)
                              : 0
                            : dpPct}
                          % Down Payment
                        </div>
                        <div className="font-bold text-accent truncate">{fmtEGP(uDp)}</div>
                      </div>
                      <div className="rounded-lg bg-primary/10 border border-primary/20 p-1.5 text-center">
                        <div className="text-[8px] uppercase tracking-wider text-muted-foreground font-bold">
                          📅 {gm ? `Monthly · year 1 of ${gm.years}` : `Monthly (${duration}Y)`}
                        </div>
                        <div className="font-bold text-primary truncate">{fmtEGP(uMonthly)}/mo</div>
                        {gm && (
                          <div className="text-[8px] text-muted-foreground">
                            then +{gm.growthPct}% a year
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between">
                    <span className="text-[9px] text-muted-foreground truncate max-w-[120px]">
                      {u.paymentPlan}
                    </span>
                    <Link
                      to="/projects/$slug"
                      params={{ slug: u.projectSlug }}
                      className="text-[10px] font-bold text-accent hover:underline shrink-0 flex items-center gap-0.5"
                    >
                      View Project →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* See More Live Units Button */}
          {suitableUnits.length > visibleUnitsLimit ? (
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => setVisibleUnitsLimit((prev) => prev + 8)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-accent/40 bg-accent/10 px-4 py-2 text-xs font-bold text-accent hover:bg-accent hover:text-white transition-all shadow-sm"
              >
                See More Live Units ({suitableUnits.length - visibleUnitsLimit} remaining) ↓
              </button>
            </div>
          ) : visibleUnitsLimit > 8 ? (
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => setVisibleUnitsLimit(8)}
                className="text-[11px] font-semibold text-muted-foreground hover:text-primary underline"
              >
                Show Less Units ↑
              </button>
            </div>
          ) : null}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-border p-5 text-center text-xs text-muted-foreground">
          No live inventory units listed under {moneyM(basePrice)} yet matching your filter. See
          starting projects below or adjust filters.
        </div>
      )}

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-[10px] font-semibold uppercase tracking-wider text-accent">
            Projects Starting Within Budget ({suitableProjects.length} total)
          </h4>
          {suitableProjects.length > 6 && (
            <span className="text-[10px] text-muted-foreground font-medium">
              Showing {Math.min(visibleProjectsLimit, suitableProjects.length)} of{" "}
              {suitableProjects.length}
            </span>
          )}
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {suitableProjects.slice(0, visibleProjectsLimit).map((p) => (
            <Link
              key={p.slug}
              to="/projects/$slug"
              params={{ slug: p.slug }}
              className="group rounded-xl border border-border/60 bg-card p-3 hover:border-accent/40 shadow-soft hover:-translate-y-0.5 transition-all"
            >
              <div className="font-semibold text-primary text-[11px] group-hover:text-accent transition-colors truncate">
                {p.name}
              </div>
              <div className="text-[9px] text-muted-foreground truncate">{p.developer}</div>
              <div className="mt-2 flex items-center justify-between text-[9px]">
                <span className="text-muted-foreground font-semibold truncate max-w-[100px]">
                  {formatDeliveryStatus(p.blurb, p.deliveryYear, p.status).shortLabel}
                </span>
                <span className="text-[10px] font-bold text-primary">
                  From {moneyM(p.priceFrom)}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* See More Projects Button */}
        {suitableProjects.length > visibleProjectsLimit ? (
          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={() => setVisibleProjectsLimit((prev) => prev + 6)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-accent/40 bg-accent/10 px-4 py-2 text-xs font-bold text-accent hover:bg-accent hover:text-white transition-all shadow-sm"
            >
              See More Projects ({suitableProjects.length - visibleProjectsLimit} remaining) ↓
            </button>
          </div>
        ) : visibleProjectsLimit > 6 ? (
          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={() => setVisibleProjectsLimit(6)}
              className="text-[11px] font-semibold text-muted-foreground hover:text-primary underline"
            >
              Show Less Projects ↑
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );

  return (
    <Shell>
      <div className="border-b border-border/60 bg-gradient-to-br from-primary/8 via-transparent to-accent/5">
        <div className="mx-auto max-w-7xl px-4 py-10 lg:py-12 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-white shadow-md">
              <Calculator className="h-6 w-6" />
            </span>
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Property Atlas Tools
              </div>
              <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-primary flex items-center gap-2">
                Payment Calculator &amp; Budget Finder
              </h1>
            </div>
          </div>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Select a project, calculate down payment/installments, or search for live properties
            matching your custom budget.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-10">
        <div className="grid gap-8 lg:grid-cols-[400px_1fr]">
          {/* ── Left: Inputs ── */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <h2 className="mb-4 font-display text-lg font-semibold text-primary flex items-center gap-2">
                <Building2 className="h-5 w-5 text-accent" /> Mode &amp; Price
              </h2>

              {/* Mode toggle */}
              <div className="mb-5 flex rounded-xl border border-border overflow-hidden">
                {(["project", "budget"] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    className="flex-1 py-2 text-xs font-semibold transition-colors first:rounded-l-lg last:rounded-r-lg"
                    style={{
                      background: mode === m ? "var(--accent)" : "transparent",
                      color: mode === m ? "#fff" : "var(--muted-foreground)",
                    }}
                  >
                    {m === "project" ? "By Project" : "Find by Budget"}
                  </button>
                ))}
              </div>

              {mode === "project" && (
                <div className="space-y-3">
                  {/* Search Bar for Project */}
                  <div className="space-y-1.5">
                    <label className="flex items-center justify-between text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      <span>Search Project</span>
                      {projectSearchQuery && (
                        <span className="text-[10px] text-accent font-semibold">
                          {filteredMainCompounds.length} matches
                        </span>
                      )}
                    </label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                      <input
                        type="text"
                        placeholder="Type to search project, developer, region..."
                        value={projectSearchQuery}
                        onChange={(e) => setProjectSearchQuery(e.target.value)}
                        className="w-full rounded-xl border border-border bg-background pl-9 pr-8 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                      {projectSearchQuery && (
                        <button
                          onClick={() => setProjectSearchQuery("")}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary text-xs font-bold"
                          title="Clear search"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Selected Project ({filteredMainCompounds.length} available)
                    </label>
                    <div className="relative">
                      <select
                        value={projectSlug}
                        onChange={(e) => setProjectSlug(e.target.value)}
                        className="w-full appearance-none rounded-xl border border-border bg-background px-4 py-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      >
                        {filteredMainCompounds.map((c) => (
                          <option key={c.slug} value={c.slug}>
                            {c.name} ({c.developer}) — {moneyM(c.priceFrom)}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    </div>
                  </div>

                  {/* Unit Selector */}
                  {selectableItems.length > 0 && (
                    <div className="space-y-1.5 mt-2">
                      <label className="block text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Specific Unit or Type
                      </label>
                      <div className="relative">
                        <select
                          value={selectedUnitId}
                          onChange={(e) => setSelectedUnitId(e.target.value)}
                          className="w-full appearance-none rounded-xl border border-border bg-background px-3 py-2.5 pr-10 text-xs focus:outline-none focus:ring-2 focus:ring-accent font-mono text-[11px]"
                        >
                          <option value="">
                            Default (Minimum {moneyM(selectedProject?.priceFrom)} starting)
                          </option>
                          {selectableItems.map((item) => (
                            <option key={item.id} value={item.id}>
                              {item.label}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      </div>
                    </div>
                  )}
                  {projectTypes.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {projectTypes.map((t: string) => (
                        <button
                          key={t}
                          onClick={() => setUnitType(unitType === t ? "" : t)}
                          className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                            unitType === t
                              ? "border-accent bg-accent/10 text-accent"
                              : "border-border text-muted-foreground hover:border-accent"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  )}
                  {selectedProject?.soldOut && (
                    <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-700">
                      This project is shown as sold out. Prices here are indicative only.
                    </div>
                  )}
                  {selectedProject && (
                    <div className="rounded-xl border border-border/60 bg-secondary/40 px-4 py-3 text-sm space-y-1">
                      {activeUnitItem && (
                        <div className="flex justify-between border-b border-dashed border-border/60 pb-1 mb-1.5 text-xs">
                          <span className="text-muted-foreground font-semibold">
                            Active Selection
                          </span>
                          <span
                            className="font-bold text-accent truncate max-w-[200px]"
                            title={activeUnitItem.label}
                          >
                            {activeUnitItem.label.trim()}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Developer</span>
                        <span className="font-medium text-primary">
                          {selectedProject.developer}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Destination</span>
                        <span className="font-medium text-primary">
                          {placeName(selectedProject.destination)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Delivery</span>
                        <span className="font-medium text-primary text-xs text-right">
                          {
                            formatDeliveryStatus(
                              selectedProject.blurb,
                              selectedProject.deliveryYear,
                              selectedProject.status,
                            ).label
                          }
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Calculated Plan</span>
                        <span className="font-medium text-accent">{activePlanLabel}</span>
                      </div>
                      <div className="pt-2 border-t border-border/40 mt-2 flex justify-end">
                        <Link
                          to="/projects/$slug"
                          params={{ slug: selectedProject.slug }}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                        >
                          View project page →
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {mode === "budget" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1.5">
                      Target Budget ({currency})
                    </label>
                    <div className="relative rounded-xl border border-border bg-background px-4 py-3 shadow-sm focus-within:ring-2 focus-within:ring-accent">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted-foreground">
                        {currency}
                      </span>
                      <input
                        type="text"
                        value={budgetText}
                        onChange={(e) => setBudgetText(e.target.value)}
                        placeholder="e.g. 15,000,000 or 15M"
                        className="w-full bg-transparent pl-8 pr-12 text-base font-semibold focus:outline-none"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-accent uppercase">
                        {parsedPrice > 0 ? moneyM(parsedPrice) : "—"}
                      </span>
                    </div>
                  </div>

                  {/* Budget Quick Select Pills */}
                  <div className="space-y-1.5">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      Quick Select Budgets
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {[5, 10, 15, 20, 30, 50, 80].map((val) => (
                        <button
                          key={val}
                          onClick={() =>
                            setBudgetText(
                              Math.round(toCurrency(val * 1_000_000, currency)).toLocaleString(
                                "en-US",
                              ),
                            )
                          }
                          className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-all hover:bg-accent/5 hover:border-accent ${
                            parsedPrice === val
                              ? "bg-accent text-white border-accent hover:bg-accent hover:text-white"
                              : "border-border text-muted-foreground"
                          }`}
                        >
                          {moneyM(val)}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <label className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">
                      Quick Adjust Slider
                    </label>
                    <input
                      type="range"
                      min={1}
                      max={150}
                      step={0.5}
                      value={parsedPrice || 15}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setBudgetText(
                          Math.round(toCurrency(val * 1_000_000, currency)).toLocaleString("en-US"),
                        );
                      }}
                      className="w-full accent-accent"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>{moneyM(1)}</span>
                      <span>{moneyM(150)}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Payment plan selector */}
            {mode === "project" && projectPlans.length > 0 && (
              <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <h2 className="mb-1 font-display text-lg font-semibold text-primary flex items-center gap-2">
                  <Wallet className="h-5 w-5 text-accent" /> Payment Plan
                </h2>
                <p className="mb-4 text-xs text-muted-foreground">
                  {projectPlans.length} plan{projectPlans.length > 1 ? "s" : ""} for this project.
                  {selectedPlan?.source === "unit"
                    ? " The plan stored with the unit is selected first; pick any other below."
                    : selectedPlan?.source === "project"
                      ? " The project's own plan is selected first; pick any other below."
                      : selectedPlan && isVerified(selectedPlan)
                        ? ""
                        : " Indicative only."}
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {projectPlans.map((p) => {
                    const extras = [
                      p.month3Pct ? `${p.month3Pct}% at 3 mo` : "",
                      p.month6Pct ? `${p.month6Pct}% at 6 mo` : "",
                      p.deliveryPct ? `${p.deliveryPct}% on delivery` : "",
                      p.cashDiscountPct ? `${p.cashDiscountPct}% cash discount` : "",
                    ].filter(Boolean);
                    const active = p.id === selectedPlanId;
                    return (
                      <button
                        key={p.id}
                        onClick={() => pickPlan(p)}
                        className={`rounded-xl border p-3 text-left transition-all ${
                          active
                            ? "border-accent bg-accent/10 shadow-sm"
                            : "border-border hover:border-accent"
                        }`}
                      >
                        <div className="text-sm font-semibold text-primary">
                          {p.source === "unit" || p.source === "project"
                            ? p.label
                            : p.kind === "cash"
                              ? "Cash"
                              : `${p.approximate ? "~" : ""}${typeof p.downPaymentPct === "number" ? `${p.downPaymentPct}% down · ` : ""}${p.years} yrs`}
                        </div>
                        <div className="mt-0.5 text-[11px] text-muted-foreground">
                          {p.source === "unit" && "The plan stored with the unit"}
                          {p.source === "project" && "The project's own plan"}
                          {!p.source && p.kind === "developer" && "Developer plan"}
                          {!p.source && p.kind === "resale" && "Resale-style plan"}
                          {!p.source && p.kind === "launch" && "Launch plan"}
                          {!p.source && p.kind === "legacy" && "Indicative"}
                          {!p.source && p.kind === "cash" && "Pay in full"}
                          {extras.length ? ` · ${extras.join(" · ")}` : ""}
                        </div>
                      </button>
                    );
                  })}
                </div>
                {selectedPlan && !planMatches && (
                  <p className="mt-3 text-xs text-amber-600">
                    Custom terms: you changed the down payment or duration, so the plan's extra
                    payments are not applied.
                  </p>
                )}
              </div>
            )}

            {/* Down payment */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <h2 className="mb-4 font-display text-lg font-semibold text-primary flex items-center gap-2">
                <Wallet className="h-5 w-5 text-accent" /> Down Payment
              </h2>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {DP_OPTIONS.map((p) => (
                  <button
                    key={p}
                    onClick={() => setDpPct(p)}
                    className={`rounded-xl py-2.5 text-sm font-semibold transition-all border ${
                      dpPct === p
                        ? "border-accent bg-accent text-white shadow-sm"
                        : "border-border text-muted-foreground hover:border-accent hover:text-accent"
                    }`}
                  >
                    {p}%
                  </button>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between rounded-xl border border-accent/30 bg-accent/5 px-4 py-3">
                <span className="text-sm text-muted-foreground">Down payment amount</span>
                <span className="font-display text-xl font-bold text-accent">
                  {fmtEGP(downPayment * 1_000_000)}
                </span>
              </div>
            </div>

            {/* Duration */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <h2 className="mb-4 font-display text-lg font-semibold text-primary flex items-center gap-2">
                <Calendar className="h-5 w-5 text-accent" /> Payment Duration
              </h2>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {DURATIONS.map((yr) => (
                  <button
                    key={yr}
                    onClick={() => setDuration(yr)}
                    className={`rounded-xl py-2.5 text-sm font-semibold transition-all border ${
                      duration === yr
                        ? "border-accent bg-accent text-white shadow-sm"
                        : "border-border text-muted-foreground hover:border-accent hover:text-accent"
                    }`}
                  >
                    {yr}yr
                  </button>
                ))}
              </div>
            </div>

            <a
              href={telLink()}
              className="flex items-center justify-center gap-2 w-full rounded-2xl bg-primary py-4 text-sm font-semibold text-primary-foreground shadow hover:bg-primary/90 transition-colors"
            >
              <Phone className="h-4 w-4" /> Call Advisor
            </a>
          </div>

          {/* ── Right: Results ── */}
          <div className="space-y-6">
            {/* In Budget Mode, display Suitable Properties on TOP */}
            {mode === "budget" && renderSuitableProperties()}

            {mode === "project" && (
              <section className="space-y-3 rounded-2xl border border-accent/30 bg-card p-5">
                <h2 className="font-display text-lg font-bold text-primary">Client offer</h2>
                <p className="text-sm text-muted-foreground">
                  Choose a unit type or a listed unit, then pick the terms. The PDF and link show
                  the same dated estimate in EGP.
                </p>
                {!canOffer && (
                  <p className="text-sm font-medium text-foreground/80">
                    {selectableItems.length === 0
                      ? "This project has no listed units, so an offer cannot be built from a listed price."
                      : !activeUnitItem
                        ? "Pick a unit type or a listed unit above to build an offer."
                        : "The selected row is not available, so no offer can be built from it."}
                  </p>
                )}
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={!canOffer || offerBusy}
                    onClick={() => void makeOffer(true)}
                    className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
                  >
                    {offerBusy ? "Building PDF…" : "Download offer PDF"}
                  </button>
                  <button
                    type="button"
                    disabled={!canOffer || offerBusy}
                    onClick={() => void makeOffer(false)}
                    className="rounded-xl border border-border px-4 py-2 text-sm font-medium disabled:opacity-50"
                  >
                    Copy offer link
                  </button>
                </div>
                {offerStatus && (
                  <p role="status" className="text-sm">
                    {offerStatus}
                  </p>
                )}
                {offerLink && (
                  <a
                    href={offerLink}
                    target="_blank"
                    rel="noopener"
                    className="inline-block text-sm text-primary underline"
                  >
                    Open client offer
                  </a>
                )}
              </section>
            )}

            {/* Summary cards */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {[
                {
                  label: "Unit Price",
                  value: fmtEGP(basePrice * 1_000_000),
                  color: "text-primary",
                  bg: "bg-secondary/50",
                },
                {
                  label: "Down Payment",
                  value: fmtEGP(downPayment * 1_000_000),
                  color: "text-accent",
                  bg: "bg-accent/8",
                },
                {
                  label: "Remaining",
                  value: fmtEGP(remaining * 1_000_000),
                  color: "text-primary",
                  bg: "bg-secondary/50",
                },
              ].map((s) => (
                <div key={s.label} className={`rounded-2xl border border-border ${s.bg} p-4`}>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {s.label}
                  </div>
                  <div className={`mt-1.5 font-display text-lg font-bold ${s.color} leading-tight`}>
                    {s.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Active plan highlight */}
            <div className="rounded-2xl border-2 border-accent bg-gradient-to-br from-accent/10 to-transparent p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-accent">
                    Selected plan · {dpPct}% DP · {duration} years
                  </div>
                  {(selectedPlan?.source === "unit" || selectedPlan?.source === "project") && (
                    <div className="mt-1 max-w-md text-[11px] text-muted-foreground">
                      {selectedPlan.label}
                    </div>
                  )}
                  <div className="mt-2 font-display text-4xl font-bold text-primary">
                    {fmtEGP(monthly * 1_000_000)}
                    <span className="ml-2 text-lg font-normal text-muted-foreground">/month</span>
                  </div>
                </div>
                <div className="space-y-1 text-right">
                  <div className="text-sm text-muted-foreground">Quarterly</div>
                  <div className="font-display text-2xl font-semibold text-primary">
                    {fmtEGP(quarterly * 1_000_000)}
                  </div>
                  <div className="text-xs text-muted-foreground mt-2">Annual</div>
                  <div className="font-display text-xl font-semibold text-primary">
                    {fmtEGP(annual * 1_000_000)}
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                Based on developer installment plan — 0% interest (typical for Egyptian developers).
              </div>
            </div>

            {/* Instalment frequency tabs */}
            <div className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden">
              <div className="flex border-b border-border">
                {(["monthly", "quarterly", "annual"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`flex-1 py-3 text-sm font-medium capitalize transition-colors ${
                      tab === t
                        ? "border-b-2 border-accent text-accent bg-accent/5"
                        : "text-muted-foreground hover:text-primary"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="p-4">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="pb-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Duration
                      </th>
                      <th className="pb-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {tab === "monthly"
                          ? "Monthly"
                          : tab === "quarterly"
                            ? "Quarterly"
                            : "Annual"}{" "}
                        Payment
                      </th>
                      <th className="pb-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Total Paid
                      </th>
                      <th className="pb-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Payments
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {schedule.map(({ yr, mo, qt, an }) => {
                      const payment = tab === "monthly" ? mo : tab === "quarterly" ? qt : an;
                      const count = tab === "monthly" ? yr * 12 : tab === "quarterly" ? yr * 4 : yr;
                      const total = remaining;
                      const isActive = yr === duration;
                      return (
                        <tr
                          key={yr}
                          onClick={() => setDuration(yr)}
                          className={`cursor-pointer transition-colors ${
                            isActive ? "bg-accent/8 font-semibold" : "hover:bg-secondary/50"
                          }`}
                        >
                          <td className={`py-3 pl-2 ${isActive ? "text-accent" : "text-primary"}`}>
                            {yr} years
                            {isActive && (
                              <span className="ml-2 rounded-full bg-accent/20 px-2 py-0.5 text-[10px] font-bold text-accent uppercase">
                                selected
                              </span>
                            )}
                          </td>
                          <td
                            className={`py-3 pr-2 text-right font-display text-base ${isActive ? "text-accent" : "text-primary"}`}
                          >
                            {fmtEGP(payment * 1_000_000)}
                          </td>
                          <td className="py-3 pr-2 text-right text-muted-foreground">
                            {fmtEGP(total * 1_000_000)}
                          </td>
                          <td className="py-3 pr-2 text-right text-muted-foreground">{count}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* A growing plan has no single monthly figure for the whole term, so the schedule
                is shown year by year instead of summarised into one number. */}
            {planMath.schedule && (
              <div className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden">
                <div className="border-b border-border px-4 py-3">
                  <div className="text-sm font-semibold text-primary">Year by year</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">
                    Down payment {planMath.schedule.downPayments.map((d) => fmtEGP(d)).join(" + ")}{" "}
                    over {planMath.schedule.downPayments.length} months. The monthly instalment
                    grows {selectedPlan?.scheduleSpec?.monthlyGrowthPct ?? 0}% a year through the
                    term
                    {planMath.schedule.monthlyStopYear
                      ? ` and holds from year ${planMath.schedule.monthlyStopYear}`
                      : ""}
                    ; the annual bulk grows until year {planMath.schedule.annualStopYear}. The last
                    annual payment closes the schedule at {fmtEGP(planMath.schedule.total)}.
                  </div>
                </div>
                <div className="overflow-x-auto p-4">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="pb-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Year
                        </th>
                        <th className="pb-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Monthly
                        </th>
                        <th className="pb-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Payments
                        </th>
                        <th className="pb-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Annual bulk
                        </th>
                        <th className="pb-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Year total
                        </th>
                        <th className="pb-3 pr-2 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Running total
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {planMath.schedule.rows.map((row) => (
                        <tr key={row.year}>
                          <td className="py-2 pl-2 text-primary">Year {row.year}</td>
                          <td className="py-2 text-right">{fmtEGP(row.monthly)}</td>
                          <td className="py-2 text-right text-muted-foreground">
                            {row.monthlyCount}
                          </td>
                          <td className="py-2 text-right">
                            {fmtEGP(row.annualBulk)}
                            {row.closingAdjustment !== undefined && (
                              <span
                                className="ml-1 text-[10px] font-bold text-accent"
                                title="This payment balances the schedule"
                              >
                                †
                              </span>
                            )}
                          </td>
                          <td className="py-2 text-right font-semibold">{fmtEGP(row.yearTotal)}</td>
                          <td className="py-2 pr-2 text-right text-muted-foreground">
                            {fmtEGP(row.runningTotal)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="mt-3 text-[10px] leading-relaxed text-muted-foreground">
                    † The last annual payment is set to balance the schedule to the price less the
                    down payment, so it differs from the amount the annual bulk holds at. The
                    schedule is modelled from the plan as given, not the developer's published
                    sheet.
                  </p>
                </div>
              </div>
            )}

            {/* Full summary */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <h3 className="mb-4 font-display text-base font-semibold text-primary flex items-center gap-2">
                <TrendingDown className="h-4 w-4 text-accent" /> Full Payment Summary
              </h3>
              <div className="space-y-3">
                {[
                  { label: "Unit price", value: fmtEGP(basePrice * 1_000_000) },
                  {
                    label: isCashPlan
                      ? `Cash price (${cashDiscount}% discount)`
                      : `Down payment (${dpPct}%)`,
                    value: fmtEGP(downPayment * 1_000_000),
                    accent: true,
                  },
                  ...(month3Amt > 0
                    ? [
                        {
                          label: `At 3 months (${selectedPlan?.month3Pct}%)`,
                          value: fmtEGP(month3Amt * 1_000_000),
                        },
                      ]
                    : []),
                  ...(month6Amt > 0
                    ? [
                        {
                          label: `At 6 months (${selectedPlan?.month6Pct}%)`,
                          value: fmtEGP(month6Amt * 1_000_000),
                        },
                      ]
                    : []),
                  ...(deliveryAmt > 0
                    ? [
                        {
                          label: `On delivery (${selectedPlan?.deliveryPct}%)`,
                          value: fmtEGP(deliveryAmt * 1_000_000),
                        },
                      ]
                    : []),
                  { label: "Remaining balance", value: fmtEGP(remaining * 1_000_000) },
                  {
                    label: `Monthly installment (${duration} yrs)`,
                    value: fmtEGP(monthly * 1_000_000),
                    accent: true,
                  },
                  {
                    label: `Quarterly installment (${duration} yrs)`,
                    value: fmtEGP(quarterly * 1_000_000),
                  },
                  {
                    label: `Annual installment (${duration} yrs)`,
                    value: fmtEGP(annual * 1_000_000),
                  },
                  {
                    label: "Total investment",
                    value: fmtEGP((isCashPlan ? downPayment : basePrice) * 1_000_000),
                    total: true,
                  },
                ].map(({ label, value, accent, total }) => (
                  <div
                    key={label}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm ${
                      total
                        ? "border border-primary/20 bg-primary/5 font-semibold"
                        : accent
                          ? "bg-accent/5"
                          : ""
                    }`}
                  >
                    <span className={total ? "text-primary" : "text-muted-foreground"}>
                      {label}
                    </span>
                    <span
                      className={
                        total
                          ? "font-display text-base font-bold text-primary"
                          : accent
                            ? "font-semibold text-accent"
                            : "font-medium text-primary"
                      }
                    >
                      {value}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[11px] text-muted-foreground leading-relaxed">
                * Calculations assume 0% interest developer installment plan (standard for Egyptian
                off-plan real estate). Actual payment plan terms vary by developer and project
                launch. Contact your Property Atlas advisor for exact terms.
              </p>
            </div>

            {/* In Project mode, display Suitable Properties at the BOTTOM */}
            {mode !== "budget" && renderSuitableProperties()}
          </div>
        </div>
      </div>
    </Shell>
  );
}
