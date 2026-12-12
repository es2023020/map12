import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/layout/Shell";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Property Atlas" },
      { name: "description", content: "Property Atlas started with a bad month." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <Shell>
      <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <h1 className="font-display text-4xl font-bold tracking-tight text-primary sm:text-5xl">
          About Us
        </h1>
        <div className="mt-8 space-y-5 text-base leading-relaxed text-foreground sm:text-lg">
          <p className="font-semibold">Property Atlas started with a bad month.</p>
          <p>
            I was a new sales agent, and most of my day went on work that had nothing to do with
            selling. Finding out which project still had units. Checking whether the price on my
            sheet was still true. Rebuilding the same payment plan for the fifth client that week.
          </p>
          <p>
            The information existed. It was just scattered across brochures, WhatsApp groups and
            files nobody had updated.
          </p>
          <p>
            So I built the map I wished I had on day one. Every project in one place, with the
            price, the payment plan and the unit details, kept current, and a calculator that does
            the arithmetic for you.
          </p>
          <p>
            I am one person, and I still answer the messages myself. If a price here is wrong, tell
            me and I will fix it that day.
          </p>
        </div>
        <div className="mt-8 border-t border-border pt-6 leading-relaxed">
          <p className="font-semibold text-primary">Sayed Shoeip</p>
          <p>Founder, Property Atlas</p>
          <p>Cairo, Egypt</p>
        </div>
        <Link
          to="/contact"
          className="mt-6 inline-block font-semibold text-primary underline underline-offset-4"
        >
          Contact
        </Link>
      </article>
    </Shell>
  );
}
