import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Shell } from "@/components/layout/Shell";
import { downloadComparePdf } from "@/lib/compare-pdf";
import {
  calculateOffer,
  OFFER_NOTICE,
  offerMoney,
  offerPdfOptions,
  readOfferSnapshot,
} from "@/lib/property-offer";

export const Route = createFileRoute("/offer")({
  validateSearch: (search: Record<string, unknown>) => ({
    estimate:
      typeof search.estimate === "string" && search.estimate.startsWith("v1:")
        ? search.estimate.slice(3)
        : "",
  }),
  head: () => ({
    meta: [
      { title: "Property Offer Estimate | Property Atlas" },
      { name: "robots", content: "noindex, nofollow" },
      { name: "referrer", content: "no-referrer" },
    ],
  }),
  component: OfferPage,
});

function OfferPage() {
  const { estimate } = Route.useSearch();
  const snapshot = readOfferSnapshot(estimate);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  if (!snapshot)
    return (
      <Shell>
        <main className="mx-auto max-w-3xl space-y-4 px-5 py-16">
          <h1 className="font-display text-3xl">This offer link is incomplete or invalid</h1>
          <p>Ask for a new link, or use the project calculator to prepare another estimate.</p>
          <Link to="/calculator" search={{}} className="text-primary underline">
            Open calculator
          </Link>
        </main>
      </Shell>
    );
  const { price, total, lines } = calculateOffer(snapshot);
  return (
    <Shell>
      <main className="mx-auto max-w-4xl space-y-6 px-4 py-12 sm:px-6">
        <header className="rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8">
          <p className="text-xs font-bold uppercase tracking-widest">
            Property Atlas · Offer estimate
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{snapshot.project}</h1>
          <p className="mt-2 text-sm">
            {snapshot.developer} · {snapshot.unit}
          </p>
          <p className="mt-2 text-xs">
            Prepared {snapshot.date} ·{" "}
            {snapshot.basis === "starting" ? "Unit type starting price" : "Listed unit price"}
          </p>
        </header>
        <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <p className="text-sm text-muted-foreground">
            {snapshot.custom ? "Custom estimate" : "Catalog terms"}
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-primary">{snapshot.terms}</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <dt>Listed price</dt>
              <dd className="font-bold">{offerMoney(price)}</dd>
            </div>
            <div>
              <dt>Total due under these terms</dt>
              <dd className="font-bold">{offerMoney(total)}</dd>
            </div>
          </dl>
        </section>
        <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <h2 className="font-display text-xl font-bold text-primary">Payment schedule</h2>
          <ul className="mt-3 divide-y divide-border">
            {lines.map((line) => (
              <li key={line.label} className="flex flex-wrap justify-between gap-2 py-2 text-sm">
                <span>
                  {line.label}
                  {line.count && line.count > 1 ? ` · ${line.count} payments` : ""}
                </span>
                <span className="font-semibold">
                  {offerMoney(line.amount)}
                  {line.count && line.count > 1
                    ? ` each · ${offerMoney(line.subtotal ?? 0)} total`
                    : ""}
                </span>
              </li>
            ))}
          </ul>
        </section>
        <p className="text-sm text-muted-foreground">{OFFER_NOTICE}</p>
        <button
          type="button"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            setStatus("");
            try {
              await downloadComparePdf(offerPdfOptions(snapshot));
              setStatus("Offer PDF downloaded.");
            } catch {
              setStatus("Could not download the PDF. Please try again.");
            } finally {
              setBusy(false);
            }
          }}
          className="rounded-xl bg-primary px-4 py-2 font-semibold text-primary-foreground disabled:opacity-50"
        >
          {busy ? "Building PDF…" : "Download offer PDF"}
        </button>
        {status && (
          <p role="status" className="text-sm">
            {status}
          </p>
        )}
      </main>
    </Shell>
  );
}
