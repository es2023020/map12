import { useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { useStore } from "@/lib/store";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { deliveryYearLabel } from "@/lib/delivery";
import { useCurrency } from "@/lib/use-currency";

// A still deck: no autoplay, no card lift. The card is a catalogue entry, not a banner:
// photo on top, name, developer and status, then the price as the loudest thing on it.
export function NewLaunchesSlider() {
  const { moneyM, perSqm } = useCurrency();
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: false });
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const compoundsList = useStore((s) => s.compoundsList) || [];
  const sliderCompounds = compoundsList.filter((c) => c.isNewLaunch);

  if (sliderCompounds.length === 0) return null;

  return (
    <section className="border-t border-border bg-background py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal-ink">
              New launches · 2026
            </div>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
              Market first look
            </h2>
            <p className="mt-2 max-w-md text-sm text-muted-foreground sm:text-base">
              Flagship releases before general market release.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/new-launches"
              className="text-sm font-semibold text-teal-ink hover:text-teal-ink/80"
            >
              All {sliderCompounds.length} launches &rarr;
            </Link>
            <div className="flex items-center gap-2">
              <button
                onClick={() => emblaApi?.scrollPrev()}
                aria-label="Previous launch"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => emblaApi?.scrollNext()}
                aria-label="Next launch"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 overflow-hidden" ref={emblaRef}>
          <div className="flex touch-pan-y">
            {sliderCompounds.map((c) => {
              const priceText = c.priceFromPerSqm
                ? perSqm(c.priceFromPerSqm)
                : c.priceFrom > 0
                  ? moneyM(c.priceFrom)
                  : "On request";

              return (
                <div
                  key={c.slug}
                  className="min-w-0 shrink-0 grow-0 basis-[85%] pr-4 sm:basis-1/2 sm:pr-6 lg:basis-1/3 xl:basis-1/4"
                >
                  <Link
                    to="/projects/$slug"
                    params={{ slug: c.slug }}
                    className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-foreground/25"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-secondary">
                      {failedImages[c.slug] ? (
                        <div className="flex h-full w-full items-center justify-center bg-secondary text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          {c.name}
                        </div>
                      ) : (
                        <img
                          src={c.hero}
                          alt={c.name}
                          className="h-full w-full object-cover"
                          loading="lazy"
                          onError={() => setFailedImages((prev) => ({ ...prev, [c.slug]: true }))}
                        />
                      )}
                      <span className="absolute left-3 top-3 rounded-[4px] bg-primary px-2 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-primary-foreground">
                        New launch
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-4">
                      <div className="font-display text-xl font-semibold text-foreground">{c.name}</div>
                      <div className="mt-1 text-[13px] leading-snug text-muted-foreground">
                        {c.developer}
                        {c.status ? ` · ${c.status}` : ""}
                      </div>

                      <div className="mt-auto flex items-end justify-between gap-3 border-t border-border pt-3">
                        <div>
                          <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                            From
                          </div>
                          <div className="mt-0.5 font-display text-base font-semibold text-foreground">
                            {priceText}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                            Delivery
                          </div>
                          <div className="mt-0.5 text-[13px] font-medium text-foreground">
                            {deliveryYearLabel(c.deliveryYear, c.deliveryDerived)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
