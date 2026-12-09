import { Link } from "@tanstack/react-router";
import { formatCurrency, formatPricePerSqm } from "@/lib/currency";
import { priceSlot } from "@/lib/price-slot";
import { useStore } from "@/lib/store";
import type { Compound } from "@/data/compounds";
import { hasRTMUnits, hasOffPlanUnits } from "@/lib/delivery";

// One card, one job: photo, name, developer, the one status that matters, and the price.
// No compare or favourite buttons, no Details button, no chips that have to truncate:
// the whole card is the link to the project, so there is nothing else to click.
export function FeaturedCompoundCard({ c }: { c: Compound }) {
  const currency = useStore((s) => s.currency);
  const avail = useStore((s) => s.availabilityList).find((a) => a.slug === c.slug);
  const slot = priceSlot(c);

  const hasRtm = hasRTMUnits(c, avail);
  const hasOffPlan = hasOffPlanUnits(c, avail);
  const status = c.soldOut
    ? { label: "Sold out", tone: "bg-red-600/95 text-white" }
    : c.status === "On-Hold"
      ? { label: "On hold", tone: "bg-amber-500/95 text-white" }
      : hasRtm
        ? { label: hasOffPlan ? "Ready & off-plan" : "Ready to move", tone: "bg-emerald-500/90 text-white" }
        : { label: "Off-plan", tone: "bg-primary/95 text-white" };

  const price = slot.onRequest
    ? "Price on request"
    : c.priceFromPerSqm
      ? formatPricePerSqm(c.priceFromPerSqm, currency)
      : formatCurrency(c.priceFrom, currency);

  return (
    <Link
      to="/projects/$slug"
      params={{ slug: c.slug }}
      className="group flex flex-col overflow-hidden rounded-xl border border-border/60 bg-card transition-colors duration-200 hover:border-foreground/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary">
        <img
          src={c.hero}
          alt={c.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span
          className={`absolute left-3 top-3 inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${status.tone}`}
        >
          {status.label}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold leading-tight text-primary transition-colors duration-200 group-hover:text-accent">
          {c.name}
        </h3>
        <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground/75">
          {c.developer}
        </p>

        <div className="mt-auto border-t border-border/40 pt-4">
          <div className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground/60">
            {slot.label}
          </div>
          <div className="font-display text-lg font-bold tracking-tight text-primary">{price}</div>
        </div>
      </div>
    </Link>
  );
}
