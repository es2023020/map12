import { useStore } from "@/lib/store";
import { formatCurrency, formatExactPrice } from "@/lib/currency";
import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { getGardenInfo, type ProjectAvailability, type UnitBreakdown } from "@/data/availability";
import {
  Phone,
  TrendingUp,
  Home,
  BarChart2,
  Clock,
  ArrowRight,
  Layers,
  Building,
  Waves,
  X,
  Ruler,
  BadgePercent,
  CalendarClock,
  ChevronRight,
  Paintbrush2,
  MapPin,
  Calculator,
  Calendar,
  Trees,
} from "lucide-react";
import { formatDeliveryStatus, isReadyToMove } from "@/lib/delivery";
import { SoldOutBadge } from "@/components/PriceGuideSection";
import { telLink } from "@/lib/contact";
import { resolveUnitPlan } from "@/data/payment-plans";
import { useCurrency } from "@/lib/use-currency";
import { plansForProject, defaultPlan, isVerified } from "@/data/payment-plans";
import { planNumbers } from "@/lib/plan-math";
import { compoundBySlug } from "@/data/compounds";
import { formatArea } from "@/lib/format-area";
import { arCount, arLabel, useArabic } from "@/lib/ar";

interface Props {
  data: ProjectAvailability;
  projectSlug?: string;
  /** The project's own plan, used when a unit row names none. */
  projectPaymentPlan?: string;
  onRegisterInterest?: (type: string) => void;
}

export function AvailabilitySection({ data, projectSlug, projectPaymentPlan, onRegisterInterest }: Props) {
  const { moneyM, exact, rangeM, perSqm } = useCurrency();
  const [selectedUnit, setSelectedUnit] = useState<UnitBreakdown | null>(null);

  const totalMin = Math.min(...data.breakdown.map((b) => b.minPriceM));
  const totalMax = Math.max(...data.breakdown.map((b) => b.maxPriceM));
  // The project's one guarded starting price, the same value the header shows. The
  // sheet may hold a cheaper unit, but the entry price a buyer reads must not differ
  // between the header, this range and the stat row.
  const ar = useArabic();
  const t = (en: string) => (ar ? arLabel(en) : en);
  const guardedEntryM = compoundBySlug(data.slug)?.priceFrom ?? 0;
  const entryPriceM = guardedEntryM > 0 ? guardedEntryM : totalMin;

  // A project whose rows carry a phase is shown phase by phase: each phase keeps its own
  // delivery, finishing and plan, so a reader never takes one phase's terms for another's.
  const grouped = data.breakdown.some((r) => !!r.cluster);
  const groups: {
    name: string;
    rows: UnitBreakdown[];
    delivery?: string;
    finishing?: string;
    plan?: string;
    soldOut?: boolean;
  }[] = [];
  if (grouped) {
    for (const row of data.breakdown) {
      const name = row.cluster ?? "";
      let g = groups.find((x) => x.name === name);
      if (!g) {
        g = { name, rows: [], delivery: row.deliveryNote, finishing: row.finishing, plan: row.paymentPlan };
        groups.push(g);
      }
      g.rows.push(row);
      if (!g.delivery && row.deliveryNote) g.delivery = row.deliveryNote;
      if (!g.finishing && row.finishing) g.finishing = row.finishing;
      if (!g.plan && row.paymentPlan) g.plan = row.paymentPlan;
    }
  } else {
    groups.push({ name: "", rows: data.breakdown });
  }
  // A phase header speaks for every row under it, so it only names a delivery, a
  // finishing or a plan when the phase's rows agree. Hillside mixes core & shell with
  // finished, and a header saying "Finished" would be wrong for the villa beside it.
  for (const g of groups) {
    if (g.rows.length > 0 && g.rows.every((r) => r.soldOut)) g.soldOut = true;
    const deliveries = new Set(g.rows.map((r) => r.deliveryNote ?? ""));
    const finishings = new Set(g.rows.map((r) => r.finishing ?? ""));
    const plans = new Set(g.rows.map((r) => r.paymentPlan ?? ""));
    if (deliveries.size > 1) g.delivery = undefined;
    if (finishings.size > 1) g.finishing = undefined;
    if (plans.size > 1) g.plan = undefined;
  }
  const rangeLowM = entryPriceM;
  const rangeHighM = Math.max(totalMax, entryPriceM);

  return (
    <>
      <div className="space-y-6">
        {/* Header banner - Simplified and professional */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-secondary/35 px-6 py-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <Home className="h-5 w-5" />
            </span>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                {t("Unit Sizing & Availability")}
              </div>
              <div className="font-display text-lg font-bold text-primary leading-tight mt-0.5">
                {ar
                  ? `${data.breakdown.length} ${arCount(data.breakdown.length, { one: "نوع وحدة", two: "نوعا وحدة", few: "أنواع وحدات", many: "نوع وحدة" })}`
                  : `${data.breakdown.length} Unit${data.breakdown.length !== 1 ? " Types" : " Type"}`}
              </div>
              {data.typeLevelTotal ? (
                <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mt-0.5">
                  {ar
                    ? `${data.typeLevelTotal} ${arCount(data.typeLevelTotal, { one: "سعر إرشادي", two: "سعران إرشاديان", few: "أسعار إرشادية", many: "سعر إرشادي" })} · ليست وحدات محددة`
                    : `${data.typeLevelTotal} type-level · not specific units`}
                </div>
              ) : null}
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              {t("Project price range")}
            </div>
            <div className="font-display text-base font-bold text-primary mt-0.5">
              {rangeM(rangeLowM, rangeHighM)}
            </div>
          </div>
        </div>

        {/* Instruction hint */}
        <p className="text-xs text-muted-foreground text-center font-medium tracking-wide">
          {t("Click any unit type below to view full details")}
        </p>

        {/* Unit breakdown grid - Simple, consistent, clean */}
        {groups.map((group) => (
          <div key={group.name} className="space-y-4">
            {grouped && (
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-xl border border-border bg-secondary/25 px-4 py-2.5">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="font-display text-sm font-bold text-primary">{group.name}</span>
                  {group.soldOut && <SoldOutBadge />}
                  <span className="text-[11px] font-medium text-muted-foreground">
                    {group.rows.length} {group.rows.length === 1 ? t("unit type") : t("unit types")}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium text-muted-foreground">
                  <span>
                    {rangeM(
                      Math.min(...group.rows.map((r) => r.minPriceM)),
                      Math.max(...group.rows.map((r) => r.maxPriceM)),
                    )}
                  </span>
                  {group.delivery && <span>· {group.delivery}</span>}
                  {group.finishing && <span>· {group.finishing}</span>}
                  {group.plan && <span>· {group.plan}</span>}
                </div>
              </div>
            )}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.rows.map((row, i) => {
            const avgPriceM = (row.minPriceM + row.maxPriceM) / 2;
            const label = `${row.type}${
              row.beds
                ? ` · ${row.beds} ${ar ? arCount(row.beds, { one: "غرفة", two: "غرفتان", few: "غرف", many: "غرفة" }) : "BR"}`
                : ""
            }`;

            return (
              <button
                key={i}
                onClick={() => setSelectedUnit(row)}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card text-left p-5 transition-all duration-200 hover:border-accent hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer flex flex-col justify-between"
              >
                <div>
                  {/* Icon + details badge */}
                  <div className="flex items-start justify-between mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary group-hover:bg-accent/10 group-hover:text-accent transition-colors">
                      {getUnitIcon(row.type)}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-secondary/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground group-hover:bg-accent/10 group-hover:text-accent transition-colors border border-border/40">
                        {t("View Unit Details")}
                        <ChevronRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>

                  <h3 className="font-display text-base font-bold text-primary group-hover:text-accent transition-colors leading-tight">
                    {label}
                  </h3>
                  {row.cluster && (
                    <p className="text-[11px] text-muted-foreground mt-0.5 font-medium">
                      {t("Phase")}: {row.cluster}
                    </p>
                  )}
                  {row.typeLevel && (
                    <p className="text-[11px] text-muted-foreground mt-0.5 font-medium">
                      {t("type-level")}, {ar ? "يبدأ من" : "from"} {moneyM(row.minPriceM)}, {t("not a specific unit")}
                    </p>
                  )}

                  {/* Size */}
                  <div className="mt-3 flex items-center gap-1 text-[11px] text-muted-foreground">
                    <Ruler className="h-3 w-3 shrink-0" />
                    <span>
                      {!row.minSqm
                        ? t("Size not on sheet")
                        : row.minSqm === row.maxSqm
                          ? `${formatArea(row.minSqm)} m²`
                          : `${formatArea(row.minSqm)}–${formatArea(row.maxSqm)} m²`}
                    </span>
                  </div>
                </div>

                {/* Price & Hover Popups */}
                <div className="mt-5 pt-3 border-t border-border/40 w-full">
                  <div className="text-[9px] uppercase tracking-widest text-muted-foreground font-semibold">
                    {t("Average Price")}
                  </div>
                  <div className="font-display text-lg font-black text-primary group-hover:text-accent transition-colors mt-0.5">
                    {moneyM(avgPriceM)}
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    {t("Range")}: {rangeM(row.minPriceM, row.maxPriceM)}
                  </div>
                  {/* Its own line: a badge inside the range line pushed the range onto a
                      second row and left the badge floating beside a wrapped number. */}
                  {row.soldOut && (
                    <div className="mt-1.5">
                      <SoldOutBadge />
                    </div>
                  )}

                  {/* Light Hover Popups. A type-level "from" price carries no plan terms,
                      so a 10%/8-year estimate here would be invented. */}
                  {!row.typeLevel && (() => {
                    const samplePlan = planNumbers({
                      priceEgp: row.minPriceM * 1000000,
                      downPaymentPct: 10,
                      years: 8,
                    });
                    const sampleDp = samplePlan.downPayment;
                    const sampleMonthly = samplePlan.monthly;
                    return (
                      <div className="mt-3 hidden group-hover:grid grid-cols-2 gap-1.5 transition-all duration-200 animate-in fade-in-50">
                        <div className="rounded-lg bg-accent/10 border border-accent/30 p-1.5 text-center">
                          <div className="text-[8px] uppercase tracking-wider text-muted-foreground font-bold">
                            💡 {t("10% Down Payment")}
                          </div>
                          <div className="text-[10px] font-bold text-accent truncate">
                            {moneyM(sampleDp / 1000000)}
                          </div>
                        </div>
                        <div className="rounded-lg bg-primary/10 border border-primary/20 p-1.5 text-center">
                          <div className="text-[8px] uppercase tracking-wider text-muted-foreground font-bold">
                            📅 {t("Est. Monthly (8Y)")}
                          </div>
                          <div className="text-[10px] font-bold text-primary truncate">
                            {exact(sampleMonthly)}
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  <Link
                    to="/calculator"
                    search={{
                      project: data.slug,
                      unitType: row.type,
                      price: Math.round(row.minPriceM * 1000000)
                    }}
                    onClick={(e) => e.stopPropagation()}
                    className="mt-3 w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-accent/10 border border-accent/30 py-2 text-[11px] font-bold text-accent hover:bg-accent hover:text-accent-foreground transition-all cursor-pointer shadow-2xs"
                  >
                    <Calculator className="h-3.5 w-3.5" />
                    {t("Calculate Payment")}
                  </Link>
                </div>
              </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* Stats row */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <MiniStat
            icon={<BarChart2 className="h-4 w-4" />}
            label={t("Unit categories")}
            value={String(data.breakdown.length)}
          />
          <MiniStat
            icon={<TrendingUp className="h-4 w-4" />}
            label={t("Entry price")}
            value={moneyM(entryPriceM)}
            accent
          />
          <MiniStat
            icon={<Home className="h-4 w-4" />}
            label={t("Max size")}
            value={`${formatArea(Math.max(...data.breakdown.map((b) => b.maxSqm)))} m²`}
          />
          <MiniStat
            icon={<Clock className="h-4 w-4" />}
            label={t("Data as of")}
            value={data.lastUpdated}
          />
        </div>

        {data.note && (
          <div className="flex items-start gap-2 rounded-xl border border-border bg-secondary/10 px-4 py-3">
            <span className="mt-0.5 text-muted-foreground text-xs">ⓘ</span>
            <p className="text-xs text-muted-foreground">{data.note}</p>
          </div>
        )}

        {/* CTA */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <a
            href={telLink()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground shadow hover:bg-primary/95 transition-all"
          >
            <Phone className="h-3.5 w-3.5" />
            {t("Request Live Price List")}
          </a>
          <span className="text-[11px] font-medium text-muted-foreground bg-secondary/50 border border-border px-3 py-1 rounded-lg">
            Developer: {data.developer}
          </span>
        </div>
      </div>

      {/* Unit Detail Modal */}
      {selectedUnit && (
        <UnitDetailModal
          unit={selectedUnit}
          projectSlug={projectSlug || data.slug}
          projectPaymentPlan={projectPaymentPlan}
          onClose={() => setSelectedUnit(null)}
          onRegisterInterest={onRegisterInterest}
        />
      )}
    </>
  );
}

// ─── Unit Detail Modal ─────────────────────────────────────────────────────────

export function UnitDetailModal({
  unit,
  projectSlug,
  deliveryYear,
  compoundStatus,
  projectPaymentPlan,
  onClose,
  onRegisterInterest,
}: {
  unit: UnitBreakdown;
  projectSlug?: string;
  deliveryYear?: number;
  compoundStatus?: string;
  /** The project's plan, used when this unit's row names none. */
  projectPaymentPlan?: string;
  onClose: () => void;
  onRegisterInterest?: (unitType: string) => void;
}) {
  // A row that holds one real unit can open the calculator on that exact unit.
  const soleUnit = unit.units?.length === 1 ? unit.units[0] : undefined;
  // The same price the calculator link below carries, so the popup and the
  // calculator quote the same monthly for the same plan.
  const planPriceEgp = soleUnit ? soleUnit.priceEGP : unit.minPriceM * 1_000_000;
  const currency = useStore((s) => s.currency);
  const ar = useArabic();
  const t = (en: string) => (ar ? arLabel(en) : en);
  const [copied, setCopied] = useState(false);

  const unitRtm = isReadyToMove(deliveryYear, unit.deliveryNote, compoundStatus);
  // A unit row's own plan wins; the project's plan applies only when the row names none.
  // When the row holds exactly one unit, the link opens the calculator on that unit,
  // so that unit's own plan is the one to show; otherwise the type row's plan wins.
  const planText =
    (soleUnit as { paymentPlan?: string } | undefined)?.paymentPlan ||
    resolveUnitPlan(unit, undefined, { paymentPlan: projectPaymentPlan });
  // The calculator's own plan resolution and arithmetic, so the popup and the
  // calculator can never quote two different monthlies for the same unit.
  // The project's own record (not a stub) so the plan list is the calculator's
  // list: unit plan first, then the project's, then its stored plans.
  const unitPlans = plansForProject(
    (projectSlug ? compoundBySlug(projectSlug) : undefined) ?? {
      slug: projectSlug ?? "",
      paymentPlan: projectPaymentPlan,
    },
    planText || undefined,
  );
  const unitPlan = unitPlans.length ? (unitPlans.find(isVerified) ?? defaultPlan(unitPlans)) : undefined;
  // Same fallback the calculator applies: a plan that states no down payment is
  // shown and calculated at the calculator's default, never at zero.
  const dpPct = unitPlan?.downPaymentPct ?? 10;
  const unitPlanMath = planNumbers({
    priceEgp: planPriceEgp,
    downPaymentPct: dpPct,
    years: unitPlan?.years,
    month3Pct: unitPlan?.month3Pct,
    month6Pct: unitPlan?.month6Pct,
    deliveryPct: unitPlan?.deliveryPct,
    cash: unitPlan?.kind === "cash",
    cashDiscountPct: unitPlan?.cashDiscountPct,
    scheduleSpec: unitPlan?.scheduleSpec,
  });
  const estimatedDpEgp = unitPlanMath.downPayment;
  const estimatedMonthlyEgp = unitPlanMath.monthly;

  const ctaText = unitRtm
    ? "If you are interested, reply to this message to arrange a site visit or private viewing."
    : "If you are interested, reply to this message to schedule a presentation meeting or site visit.";

  const shareText = `Hello [Client Name],\n\n` +
    `Discover premium living at ${projectSlug ? projectSlug.replace(/-/g, " ").toUpperCase() : "Property Atlas"}.\n\n` +
    `Property Specifications & Financials\n` +
    `• Unit Type: ${unit.type}\n` +
    `• Built-up Area (BUA): ${unit.minSqm === unit.maxSqm ? `${formatArea(unit.minSqm)} m²` : `${formatArea(unit.minSqm)}–${formatArea(unit.maxSqm)} m²`}\n` +
    `• Starting Price: ${formatCurrency(unit.minPriceM, currency)}\n` +
    `• Down Payment (${dpPct}%): ${formatExactPrice(estimatedDpEgp, currency)}\n` +
    `• Estimated Monthly: ${formatExactPrice(estimatedMonthlyEgp, currency)}/mo\n` +
    `• Payment Terms: ${planText || "Flexible Installments"}\n\n` +
    `${ctaText}`;

  const handleCopyQuote = () => {
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-border bg-card shadow-2xl transition-all">
        {/* Modal Header */}
        <div className="relative border-b border-border/40 p-6 bg-gradient-to-r from-secondary/50 via-card to-secondary/30">
          <button
            onClick={onClose}
            aria-label={t("Close modal")}
            className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-primary transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
          
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent/15 text-accent border border-accent/20">
              {getUnitIcon(unit.type)}
            </div>
            <div>
              {unit.cluster && (
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    {unit.cluster}
                  </span>
                </div>
              )}
              <h2 className="font-display text-xl font-bold text-primary leading-tight mt-1">
                {unit.type} {unit.beds ? `(${unit.beds} Bedrooms)` : ""}
              </h2>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {/* Price Banner */}
          <div className="rounded-2xl bg-gradient-to-br from-primary/5 via-card to-accent/5 p-5 border border-accent/20 shadow-xs">
            <div className="flex items-baseline justify-between flex-wrap gap-2">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                  {t("Unit starting price")}
                </div>
                <div className="font-display text-3xl font-black text-primary mt-0.5 tracking-tight">
                  {formatCurrency(unit.minPriceM, currency)}
                  {unit.minPriceM !== unit.maxPriceM && (
                    <span className="text-sm font-semibold text-muted-foreground"> – {formatCurrency(unit.maxPriceM, currency)}</span>
                  )}
                </div>
              </div>

              {/* Quick DP & Monthly badges */}
              <div className="flex flex-col items-end gap-1">
                <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                  💡 {t("DP")} ({dpPct}%): {formatExactPrice(estimatedDpEgp, currency)}
                </span>
                {estimatedMonthlyEgp > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-blue-500/10 px-2.5 py-1 text-[11px] font-bold text-blue-700 dark:text-blue-400 border border-blue-500/20">
                    📅 {formatExactPrice(estimatedMonthlyEgp, currency)}{t("/mo")}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Sizing & Specs Grid */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <DetailChip
              icon={<Ruler className="h-4 w-4 text-accent" />}
              label={t("BUA / Unit Area")}
              value={
                unit.minSqm === unit.maxSqm
                  ? `${formatArea(unit.minSqm)} m²`
                  : `${formatArea(unit.minSqm)}–${formatArea(unit.maxSqm)} m²`
              }
            />
            {(() => {
              const g = getGardenInfo(unit);
              return (
                <DetailChip
                  icon={g.hasGarden ? <Trees className="h-4 w-4 text-emerald-600" /> : <Building className="h-4 w-4 text-accent" />}
                  label={t("Garden / Unit Type")}
                  value={g.hasGarden ? g.label : "Millennial"}
                />
              );
            })()}
            {unit.finishing && (
              <DetailChip
                icon={<Paintbrush2 className="h-4 w-4 text-accent" />}
                label={t("Finishing Type")}
                value={unit.finishing}
              />
            )}
            <DetailChip
              icon={<Calendar className="h-4 w-4 text-accent" />}
              label={t("Delivery Timeline")}
              value={
                ar
                  ? unitRtm
                    ? "جاهز للاستلام"
                    : `قيد الإنشاء، تسليم ${
                        formatDeliveryStatus(unit.deliveryNote, deliveryYear, compoundStatus).label.match(/\d{4}/)?.[0] ??
                        "غير محدد"
                      }`
                  : formatDeliveryStatus(unit.deliveryNote, deliveryYear, compoundStatus).label
              }
            />
            {unit.available > 0 && (
              <DetailChip
                icon={<Layers className="h-4 w-4 text-accent" />}
                label={t("Available Units")}
                value={
                  ar
                    ? `${unit.available} ${arCount(unit.available, { one: "وحدة مدرجة", two: "وحدتان مدرجتان", few: "وحدات مدرجة", many: "وحدة مدرجة" })}`
                    : `${unit.available} Units Listed`
                }
              />
            )}
            {planText && (
              <DetailChip
                icon={<BadgePercent className="h-4 w-4 text-accent" />}
                label={t("Payment Terms")}
                value={planText}
                fullWidth
              />
            )}
          </div>

                    {/* Action Buttons */}
          <div className="flex flex-col gap-2.5 pt-2">
            <Link
              to="/calculator"
              search={{
                project: projectSlug || "",
                ...(soleUnit ? { unitId: soleUnit.id } : {}),
                unitType: unit.type,
                price: Math.round(soleUnit ? soleUnit.priceEGP : unit.minPriceM * 1000000)
              }}
              onClick={onClose}
              className="w-full rounded-2xl bg-accent py-3 text-xs font-bold text-accent-foreground shadow-md hover:bg-accent/90 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calculator className="h-4 w-4" />
              {t("Open Live Mortgage & Installment Calculator")}
            </Link>

            {onRegisterInterest && (
              <button
                onClick={() => {
                  onRegisterInterest(unit.type);
                  onClose();
                }}
                className="w-full rounded-2xl bg-primary py-3 text-xs font-bold text-primary-foreground shadow hover:bg-primary/95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {t("Register Interest for this Unit")}
                <ArrowRight className="h-4 w-4" />
              </button>
            )}

            <a
              href={telLink()}
              className="w-full rounded-2xl border border-border bg-card py-2.5 text-xs font-bold text-primary text-center hover:bg-secondary transition-all flex items-center justify-center gap-2"
            >
              <Phone className="h-4 w-4 text-accent" />
              {t("Speak with Property Representative")}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Detail Chip ───────────────────────────────────────────────────────────────

function DetailChip({
  icon,
  label,
  value,
  fullWidth,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  fullWidth?: boolean;
}) {
  return (
    <div
      className={`rounded-lg p-3 bg-secondary/20 border border-border/40 ${fullWidth ? "col-span-2" : ""}`}
    >
      <div className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-muted-foreground mb-1">
        {icon}
        <span>{label}</span>
      </div>
      <div className="font-semibold text-primary">{value}</div>
    </div>
  );
}

// ─── MiniStat ──────────────────────────────────────────────────────────────────

function MiniStat({
  icon,
  label,
  value,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className={`rounded-xl border p-3 ${accent ? "border-accent/20 bg-accent/5" : "border-border bg-card"}`}>
      <div className={`inline-flex h-6 w-6 items-center justify-center rounded-md ${accent ? "bg-accent/10 text-accent" : "bg-secondary text-muted-foreground"}`}>
        {icon}
      </div>
      <div className="mt-2 text-[9px] uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      <div className="mt-0.5 font-display text-sm font-semibold text-primary leading-tight">
        {value}
      </div>
    </div>
  );
}

// ─── Helpers ───────────────────────────────────────────────────────────────────

function getUnitIcon(type: string) {
  const t = type.toLowerCase();
  if (
    t.includes("apartment") ||
    t.includes("flat") ||
    t.includes("studio") ||
    t.includes("office") ||
    t.includes("clinic")
  ) {
    return <Layers className="h-5 w-5" />;
  }
  if (t.includes("villa") || t.includes("standalone")) {
    return <Home className="h-5 w-5" />;
  }
  if (
    t.includes("townhouse") ||
    t.includes("town") ||
    t.includes("twin") ||
    t.includes("duplex")
  ) {
    return <Building className="h-5 w-5" />;
  }
  if (
    t.includes("chalet") ||
    t.includes("cabin") ||
    t.includes("floating") ||
    t.includes("cabana")
  ) {
    return <Waves className="h-5 w-5" />;
  }
  return <Home className="h-5 w-5" />;
}
