import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/layout/Shell";
import { FeaturedCompoundCard } from "@/components/FeaturedCompoundCard";
import { HeroMap } from "@/components/map/HeroMap";
import { compounds } from "@/data/compounds";
import { destinations } from "@/data/destinations";
import {
  compoundCount,
  developerCount,
  destinationCount,
  topLevelCompoundCount,
} from "@/lib/atlas-counts";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  MapPin,
  Building2,
  Users,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Search,
  Compass,
  Layers,
  CheckCircle2,
} from "lucide-react";
import { NewLaunchesSlider } from "@/components/NewLaunchesSlider";
import { HomeQuickSearch } from "@/components/HomeQuickSearch";
import { TopDevelopersSection } from "@/components/TopDevelopersSection";
import { buildWebsiteSchema, buildOrganizationSchema, BASE_SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Property Atlas — Egypt's Property Intelligence Platform & Compound Atlas" },
      {
        name: "description",
        content:
          `Explore ${compoundCount}+ compounds in Sahel, New Cairo, Sheikh Zayed, and across Egypt. Built for Egyptian buyers, investors, and real estate brokers.`,
      },
      { name: "robots", content: "index, follow" },
      {
        property: "og:title",
        content: "Property Atlas — Real-Estate Intelligence for Egyptian Brokers",
      },
      {
        property: "og:description",
        content:
          "Interactive map of every Sahel, New Cairo, and Sheikh Zayed compound. Compare prices, delivery years, and availability.",
      },
      { property: "og:image", content: `${BASE_SITE_URL}/logo.png` },
      { property: "og:url", content: BASE_SITE_URL },
    ],
    links: [{ rel: "canonical", href: BASE_SITE_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(buildWebsiteSchema()),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(buildOrganizationSchema()),
      },
    ],
  }),
  component: Index,
});

// Which hero framing is on screen. "restrained" is the ring and the soft shadow alone;
// "glow" adds the faint teal light behind the frame. One of these ships, the other does not.
const HERO_FRAME: "restrained" | "glow" = "restrained";

function Index() {
  const featured = compounds.filter((c) =>
    ["marassi", "jefaira", "soul", "mivida", "almaza-bay", "hacienda-bay"].includes(c.slug),
  );
  return (
    <Shell>
      {/* ─── HERO SECTION ────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        {/* The map is an object sitting on the navy, not a bleed to the page edges: pulled in
            off the right and bottom, generously rounded, with a hairline ring and a soft shadow
            under it. Half the hero width, so the navy still frames it on both sides. */}
        <div className="absolute inset-y-0 right-0 z-20 hidden w-[52%] lg:block">
          <div className="flex h-full items-center justify-end p-6 xl:p-8">
            <div className="hero-frame relative h-full w-full">
              {HERO_FRAME === "glow" && <div className="hero-glow" aria-hidden />}
              <div className="hero-frame-body layer-map">
                <HeroMap className="h-full w-full" />
              </div>
              {/* Inside the frame, inset from the corner, and above the map's own panes so it is
                  never painted over. Nothing crosses the ring. */}
              <Link
                to="/map"
                search={{ destination: "", dev: "", q: "" }}
                className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-primary/60 px-3.5 py-1.5 text-[11px] font-semibold text-white/90 backdrop-blur-sm transition-colors hover:bg-primary/80"
              >
                Open full map <span aria-hidden>&#8599;</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-end pt-4 lg:hidden">
            <Link
              to="/map"
              search={{ destination: "", dev: "", q: "" }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3.5 py-1.5 text-[11px] font-semibold text-white/85 hover:bg-white/10 transition-colors"
            >
              Open full map <span aria-hidden>&#8599;</span>
            </Link>
          </div>

          <div className="max-w-xl pb-8 pt-4 sm:pb-12 sm:pt-6 lg:max-w-[46%] lg:pb-16 lg:pt-10">
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-white/40" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
                Egypt's property atlas
              </span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Every compound.
              <br />
              <span className="text-teal">One unified map.</span>
            </h1>

            <p className="mt-5 max-w-md text-base leading-relaxed text-primary-foreground/75 sm:text-lg">
              {topLevelCompoundCount} projects mapped with masterplans, live unit availability and
              developer payment plans, in one place instead of forty PDFs.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link to="/map" search={{ destination: "", dev: "", q: "" }}>
                <Button
                  size="lg"
                  className="rounded-full bg-teal px-6 text-sm font-semibold text-primary hover:bg-teal/90 h-11"
                >
                  Open the map <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link
                to="/projects"
                search={{ destination: "", dev: "", q: "" }}
                className="text-sm font-medium text-white/85 underline-offset-4 hover:text-white hover:underline"
              >
                Browse {topLevelCompoundCount} projects
              </Link>
            </div>

            <div className="mt-9 grid max-w-md grid-cols-3 gap-4 border-t border-white/15 pt-5">
              <Stat label="Projects" value={String(topLevelCompoundCount)} />
              <Stat label="Developers" value={String(developerCount)} />
              <Stat label="Destinations" value={String(destinationCount)} />
            </div>
          </div>

          {/* Phone: the map stays a band inside the hero, framed the same way, and never
              wider than the page (no negative margins, so 360 has no horizontal overflow). */}
          <div className="hero-frame relative mt-7 h-[280px] sm:h-[320px] lg:hidden">
            {HERO_FRAME === "glow" && <div className="hero-glow" aria-hidden />}
            <div className="hero-frame-body layer-map">
              <HeroMap className="h-full w-full" />
            </div>
          </div>
        </div>

      </section>

      {/* One search shelf, straddling the bottom edge of the hero */}
      <div id="home-search" className="layer-shelf relative mx-auto -mt-8 max-w-7xl px-4 sm:-mt-9 sm:px-6 lg:px-8">
        <HomeQuickSearch />
      </div>

      {/* ─── NEW LAUNCHES SLIDER ──────────────────────────────────── */}
      <NewLaunchesSlider />

      {/* ─── DESTINATIONS DISCOVERY STRIP ──────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:py-16 lg:px-8">
        <SectionHeader
          title="Destinations we cover"
          subtitle="Compounds grouped by Egypt's investment hotspots, North Coast to Tagamo3."
          link={{ to: "/destinations", label: `All ${destinationCount} destinations` }}
        />
        <div className="mt-8 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.slice(0, 6).map((a) => (
            <Link
              key={a.slug}
              to="/destinations/$slug"
              params={{ slug: a.slug }}
              className="group relative overflow-hidden rounded-xl border border-border/60 bg-card transition-colors hover:border-accent/50"
            >
              <div className="aspect-[16/10] sm:aspect-[4/3] overflow-hidden">
                <img
                  src={a.hero}
                  alt={a.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 text-primary-foreground">
                <div className="flex items-center justify-between">
                  <div className="font-display text-xl font-bold group-hover:text-accent transition-colors">
                    {a.name}
                  </div>
                  <Compass className="h-4 w-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="mt-1 flex items-center justify-between text-xs text-primary-foreground/80">
                  <span>{a.kmRange ?? "Greater Cairo"}</span>
                  <span className="font-semibold text-accent">Explore →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─── FEATURED COMPOUNDS SECTION ───────────────────────────── */}
      <section className="bg-gradient-sand py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Featured benchmark compounds"
            subtitle="Hand-picked flagship developments, luxury resorts and high-demand communities."
            link={{ to: "/projects", label: `View all ${topLevelCompoundCount} projects` }}
          />
          <div className="mt-8 grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((c) => (
              <FeaturedCompoundCard key={c.slug} c={c} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── TOP DEVELOPERS SECTION ───────────────────────────────── */}
      <TopDevelopersSection />

      {/* ─── BROKER & INVESTOR VALUE PROPOSITION ────────────────────── */}
      {/* The dark band: a full-bleed break between the cream sections above and below */}
      <section className="bg-primary py-16 text-primary-foreground sm:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-accent mb-3">
            <ShieldCheck className="h-3.5 w-3.5" /> Built for real estate professionals
          </div>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Why Egyptian brokers and investors use Property Atlas
          </h2>
          <p className="mt-2.5 text-sm text-primary-foreground/70 sm:text-base">
            Save hours of searching across scattered PDFs, brochures and developer price lists.
          </p>
          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
            <CheckCircle2 className="h-3.5 w-3.5" /> Free access for registered agents
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: MapPin,
              title: "Map-First Intelligence",
              body: "Every single compound accurately pinned with GPS coordinates. Filter by destination, developer, price, delivery year, or beachfront status.",
              proof: "One map instead of forty PDFs.",
            },
            {
              icon: Layers,
              title: "Compound Deep-Dives",
              body: "Complete unit layout breakdown, price ranges per sqm, payment plans, masterplans, and downloadable verified brochures.",
              proof: "Payment plans read from the developer's own page.",
            },
            {
              icon: Users,
              title: "Broker Command Workspace",
              body: "Lead pipeline manager, client favorites, side-by-side compound comparison, and PDF brochure export directly for clients.",
              proof: "A side-by-side comparison you can send a client.",
            },
          ].map((v) => (
            <div
              key={v.title}
              className="rounded-xl border border-white/10 bg-white/[0.06] p-6 transition-colors hover:border-accent/40 sm:p-8"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent mb-5">
                <v.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-white">{v.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-primary-foreground/70">{v.body}</p>
              <div className="mt-5 flex items-center gap-1.5 border-t border-white/10 pt-3 text-xs font-semibold text-accent">
                <CheckCircle2 className="h-3.5 w-3.5" /> {v.proof}
              </div>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* ─── BOTTOM CONVERSION CTA BANNER ─────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:pb-24 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-card p-8 text-primary shadow-soft sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80')] bg-cover bg-center opacity-[0.07]" />
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-ink/25 px-3.5 py-1 text-xs font-semibold text-teal-ink">
                <TrendingUp className="h-3.5 w-3.5" /> Upgrade your real-estate workflow
              </span>
              <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Stop juggling PDFs and spreadsheets.
                <br />
                <span className="text-teal-ink">Start closing more deals.</span>
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Access all {topLevelCompoundCount} mapped projects, the interactive map, the broker dashboard and the availability scanner in one place.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
              <Link to="/auth" className="w-full">
                <Button
                  size="lg"
                  className="h-12 w-full rounded-full bg-teal px-8 text-sm font-semibold text-primary transition-colors hover:bg-teal/90"
                >
                  Get started free
                </Button>
              </Link>
              <Link to="/map" search={{ destination: "", dev: "", q: "" }} className="w-full">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 w-full rounded-full border-border bg-transparent px-8 text-sm font-semibold text-primary transition-colors hover:bg-secondary/60"
                >
                  Explore the map
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}

function SectionHeader({
  title,
  subtitle,
  link,
}: {
  title: string;
  subtitle: string;
  link: { to: string; label: string };
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div>
        <h2 className="font-display text-2xl font-semibold tracking-tight text-primary sm:text-4xl">
          {title}
        </h2>
        <p className="mt-1 text-sm sm:text-base text-muted-foreground">{subtitle}</p>
      </div>
      <Link
        to={link.to}
        search={{ destination: "", dev: "", q: "" }}
        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-teal-ink hover:text-teal-ink/80 transition-colors group shrink-0"
      >
        <span>{link.label}</span>
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-semibold text-white leading-none sm:text-3xl">
        {value}
      </div>
      <div className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-primary-foreground/55 leading-tight">
        {label}
      </div>
    </div>
  );
}
