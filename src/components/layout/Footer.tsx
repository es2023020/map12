import { Link, useRouterState } from "@tanstack/react-router";
import { CONTACT_EMAIL, PHONE_DISPLAY, telLink, whatsappLink } from "@/lib/contact";
import { MessageCircle } from "lucide-react";
import { useStore } from "@/lib/store";
import { arLabel, isArabicPath } from "@/lib/ar";
export function Footer() {
  const user = useStore((s) => s.user);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const ar = isArabicPath(pathname);
  return (
    <footer
      dir={ar ? "rtl" : "ltr"}
      className="mt-16 border-t border-border/60 bg-primary text-primary-foreground"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Property Atlas" className="h-10 w-10 object-contain" />
            <div className="font-display text-2xl font-semibold">
              Property <span className="text-accent">Atlas</span>
            </div>
          </div>
          <p className="mt-3 max-w-xs text-sm text-primary-foreground/70">
            {ar
              ? "إذا كان هناك سعر غير صحيح، أخبرني وسأصححه في اليوم نفسه."
              : "If a price here is wrong, tell me and I will fix it that day."}
          </p>
          <address className="mt-3 flex flex-col items-start gap-1 text-sm not-italic text-primary-foreground/80">
            <a className="break-all hover:text-accent" href={`mailto:${CONTACT_EMAIL}`} dir="ltr">
              {CONTACT_EMAIL}
            </a>
            <a className="hover:text-accent" href={telLink()} dir="ltr">
              {PHONE_DISPLAY}
            </a>
            <span>{ar ? "القاهرة، مصر" : "Cairo, Egypt"}</span>
          </address>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent/10 px-4 py-2 text-sm font-semibold text-accent hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            {ar ? "واتساب" : "WhatsApp"}
          </a>
        </div>
        <FooterCol
          title="Explore"
          links={[
            { to: "/map", label: "Interactive Map" },
            { to: "/projects", label: "All Projects" },
            { to: "/destinations", label: "Destinations" },
            { to: "/developers", label: "Developers" },
          ]}
        />
        {user ? (
          <FooterCol
            title="For Brokers"
            links={[
              { to: "/dashboard", label: "Dashboard" },
              { to: "/dashboard/leads", label: "Leads" },
              { to: "/dashboard/favorites", label: "Favorites" },
              { to: "/dashboard/compare", label: "Compare" },
            ]}
          />
        ) : (
          <FooterCol title="For Brokers" links={[{ to: "/auth", label: "Sign in to access" }]} />
        )}
        <FooterCol
          title="Company"
          links={[
            { to: "/pricing", label: "Pricing" },
            { to: "/about", label: "About" },
            { to: "/contact", label: "Contact" },
            { to: "/agency-partnership", label: "For Agencies" },
            { to: "/developer-partnership", label: "For Developers" },
            { to: "/developer-portal", label: "Developer Portal" },
          ]}
        />
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-primary-foreground/60 lg:px-8">
        © {new Date().getFullYear()} Property Atlas
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: Array<{ to: string; label: string }>;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const ar = isArabicPath(pathname);
  return (
    <div>
      <h4 className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/90">
        {ar ? arLabel(title) : title}
      </h4>
      <ul className="mt-3 space-y-2 text-sm text-primary-foreground/70">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to as any} className="transition-colors hover:text-accent">
              {ar ? arLabel(l.label) : l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
