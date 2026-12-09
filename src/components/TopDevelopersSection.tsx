import { Link } from "@tanstack/react-router";
import { developers } from "@/data/developers";
import { Building2, ArrowRight } from "lucide-react";

// Leading developers: the real logo where a logo file exists, the full description with
// no truncation, and one count that comes from the compounds themselves.
export function TopDevelopersSection() {
  const topDevs = [...developers].sort((a, b) => b.count - a.count).slice(0, 8);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:py-16 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-bold text-accent mb-2.5">
            <Building2 className="h-3.5 w-3.5" /> Market Leaders
          </div>
          <h2 className="font-display text-2.5xl sm:text-4xl font-bold tracking-tight text-primary">
            Leading Developers
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-muted-foreground max-w-xl">
            The eight developers with the most projects on the atlas, out of {developers.length} in
            total. Counts are the projects listed for each developer.
          </p>
        </div>
        <Link
          to="/developers"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-accent hover:text-accent/80 transition-colors group shrink-0"
        >
          <span>View all {developers.length} developers</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch">
        {topDevs.map((dev) => (
          <Link
            key={dev.slug}
            to="/developers/$slug"
            params={{ slug: dev.slug }}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card p-5 shadow-soft transition-all duration-300 hover:shadow-xl hover:border-accent/40 hover:-translate-y-1"
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="h-12 w-12 shrink-0 rounded-xl bg-background border border-border/60 flex items-center justify-center p-2 shadow-inner group-hover:border-accent/40 transition-colors overflow-hidden">
                {dev.logo ? (
                  <img
                    src={dev.logo}
                    alt={dev.name}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <span className="font-display font-extrabold text-lg text-primary group-hover:text-accent transition-colors">
                    {dev.name
                      .replace(/\b(Developments?|Group|Holding|Properties|Communities)\b/gi, "")
                      .trim()
                      .split(/\s+/)
                      .slice(0, 2)
                      .map((w) => w.charAt(0))
                      .join("")}
                  </span>
                )}
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-bold text-accent whitespace-nowrap">
                {dev.count} {dev.count === 1 ? "project" : "projects"}
              </span>
            </div>

            <h3 className="font-display text-base font-bold text-primary group-hover:text-accent transition-colors">
              {dev.name}
            </h3>

            <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
              {dev.blurb || "Leading developer in the Egyptian real-estate market."}
            </p>

            <div className="mt-auto pt-4 flex items-center justify-end text-[11px] font-semibold">
              <span className="text-accent font-bold transition-transform group-hover:translate-x-1">
                View portfolio →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
