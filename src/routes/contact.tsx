import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/layout/Shell";
import { Mail, MapPin, Phone } from "lucide-react";
import { CONTACT_EMAIL, CONTACT_LOCATION, PHONE_DISPLAY, telLink } from "@/lib/contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Property Atlas" },
      { name: "description", content: "Contact Property Atlas in Cairo, Egypt." },
    ],
  }),
  component: ContactPage,
});

const details = [
  { icon: Mail, label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { icon: Phone, label: "Phone", value: PHONE_DISPLAY, href: telLink() },
  { icon: MapPin, label: "Location", value: CONTACT_LOCATION },
];

function ContactPage() {
  return (
    <Shell>
      <section className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <h1 className="font-display text-4xl font-bold tracking-tight text-primary sm:text-5xl">
          Contact
        </h1>
        <p className="mt-5 text-base leading-relaxed text-foreground sm:text-lg">
          If a price here is wrong, tell me and I will fix it that day.
        </p>
        <dl className="mt-8 space-y-3">
          {details.map(({ icon: Icon, label, value, href }) => (
            <div
              key={label}
              className="flex items-start gap-4 rounded-2xl border border-border bg-card p-4 sm:p-5"
            >
              <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div className="min-w-0">
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="mt-1 break-words font-semibold text-primary">
                  {href ? (
                    <a href={href} className="underline underline-offset-4">
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </section>
    </Shell>
  );
}
