import { formatCurrency } from "@/lib/currency";
import { useStore } from "@/lib/store";
import { getTypePricing } from "@/data/type-pricing.generated";

function sqm(min?: number, max?: number) {
  if (min == null) return "";
  return max != null && max !== min ? `${min}–${max} m²` : `${min} m²`;
}

function price(min?: number, max?: number, currency: any = "EGP") {
  if (min == null) return "";
  return max != null && max !== min
    ? `${formatCurrency(min, currency)} – ${formatCurrency(max, currency)}`
    : formatCurrency(min, currency);
}

/**
 * Price guide by unit type.
 * These are unit types, not individual units: no availability counts are shown.
 */
/** A type the developer's sheet marks sold out. The price stays beside it: a sold-out
 *  type that still shows what it sold for is more useful than a blank cell. */
export function SoldOutBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-block shrink-0 whitespace-nowrap rounded-full bg-red-600/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-red-600 ${className}`}
    >
      Sold out
    </span>
  );
}

export function PriceGuideSection({ slug }: { slug: string }) {
  const currency = useStore((s) => s.currency);
  const data = getTypePricing(slug);
  if (!data) return null;
  const plans = data.pricePlans ?? [];
  // Averages must not read as starting prices: the header and each row say which it is.
  const hasAverage = data.rows.some((r) => r.priceKind === "average");
  const facts = [
    data.delivery && ["Delivery", data.delivery],
    data.finishing && ["Finishing", data.finishing],
    data.plan && ["Payment plan", data.plan],
    data.maintenance && ["Maintenance", data.maintenance],
  ].filter(Boolean) as [string, string][];

  return (
    <div className="rounded-2xl border border-border bg-card p-4 md:p-5">
      {facts.length > 0 && (
        <dl className="mb-4 grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
          {facts.map(([k, v]) => (
            <div key={k} className="flex gap-2">
              <dt className="shrink-0 font-semibold text-primary">{k}:</dt>
              <dd className="text-foreground/80">{v}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead>
            <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
              <th className="py-2 pr-3 font-semibold">Unit type</th>
              <th className="py-2 pr-3 font-semibold">Area</th>
              {plans.length > 0 ? (
                plans.map((p) => (
                  <th key={p.id} className="py-2 pr-3 font-semibold">
                    {p.label}
                    {p.discountPct != null && (
                      <span className="block text-[10px] font-medium normal-case tracking-normal text-accent">
                        {p.discountPct}% discount
                      </span>
                    )}
                  </th>
                ))
              ) : (
                <th className="py-2 pr-3 font-semibold">
                  {hasAverage ? "Price" : "Starting price"}
                </th>
              )}
              <th className="py-2 font-semibold">Details</th>
            </tr>
          </thead>
          <tbody>
            {data.rows.map((r, i) => {
              const details = [
                r.delivery && `Delivery: ${r.delivery}`,
                r.land && `Land: ${r.land} m²`,
                r.garden && `Garden: ${r.garden} m²`,
                r.finishing,
                r.plan,
                r.note,
              ].filter(Boolean);
              return (
                <tr key={`${r.type}-${i}`} className="border-b border-border/50 align-top last:border-0">
                  <td className="py-2.5 pr-3 font-medium text-primary">{r.type}</td>
                  <td className="py-2.5 pr-3 whitespace-nowrap text-foreground/80">{sqm(r.minSqm, r.maxSqm)}</td>
                  {plans.length > 0 ? (
                    plans.map((p) => {
                      const planPrice = r.planPrices?.find((x) => x.planId === p.id);
                      return (
                        <td key={p.id} className="py-2.5 pr-3 whitespace-nowrap font-semibold text-primary">
                          <span className="inline-flex items-center gap-1.5">
                            {planPrice ? price(planPrice.priceM, undefined, currency) : "—"}
                            {r.soldOut && <SoldOutBadge />}
                          </span>
                        </td>
                      );
                    })
                  ) : (
                    <td className="py-2.5 pr-3 whitespace-nowrap font-semibold text-primary">
                      <span className="inline-flex items-center gap-1.5">
                        {price(r.minPriceM, r.maxPriceM, currency)}
                        {r.priceKind === "average" && (
                          <span className="text-[10px] font-semibold uppercase tracking-wide text-accent">
                            avg
                          </span>
                        )}
                        {r.soldOut && <SoldOutBadge />}
                      </span>
                    </td>
                  )}
                  <td className="py-2.5 text-xs text-muted-foreground">{details.join(" · ")}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {data.note && <p className="mt-3 text-xs text-muted-foreground">{data.note}</p>}
      <p className="mt-2 text-[11px] text-muted-foreground/80">Prices are per unit type, not a list of available units.</p>
    </div>
  );
}
