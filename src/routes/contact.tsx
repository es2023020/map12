import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { Shell } from "@/components/layout/Shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { whatsappLink } from "@/lib/contact";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact | Property Atlas" }] }),
  component: ContactPage,
});

function ContactPage() {
  const busy = useRef(false);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<"idle" | "sent" | "error" | "invalid" | "limit">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get("name") || "").trim();
    const phone = String(fields.get("phone") || "").trim();
    const message = String(fields.get("message") || "").trim();
    if (name.length < 2 || phone.replace(/\D/g, "").length < 6) {
      setResult("invalid");
      return;
    }
    busy.current = true;
    setSending(true);
    setResult("idle");
    try {
      const response = await fetch("/api/save-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: "contact", name, phone, message }),
        signal: AbortSignal.timeout(15_000),
      });
      const data = await response.json().catch(() => null);
      if (response.ok && data?.success === true) {
        form.reset();
        setResult("sent");
      } else {
        setResult(
          response.status === 429 ? "limit" : response.status === 400 ? "invalid" : "error",
        );
      }
    } catch {
      setResult("error");
    } finally {
      busy.current = false;
      setSending(false);
    }
  }

  return (
    <Shell>
      <section className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <h1 className="font-display text-4xl font-bold tracking-tight text-primary sm:text-5xl">
          Contact
        </h1>
        <p className="mt-5 text-base leading-relaxed text-foreground sm:text-lg">
          If a price here is wrong, tell me and I will fix it that day.
        </p>
        <form
          className="mt-8 space-y-5 rounded-2xl border border-border bg-card p-5 sm:p-7"
          onSubmit={submit}
        >
          <label className="block space-y-2">
            <span className="text-sm font-semibold">Name</span>
            <Input name="name" autoComplete="name" required minLength={2} maxLength={100} />
          </label>
          <label className="block space-y-2">
            <span className="text-sm font-semibold">Phone</span>
            <Input
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              minLength={6}
              maxLength={35}
            />
          </label>
          <label className="block space-y-2">
            <span className="text-sm font-semibold">Message (optional)</span>
            <textarea
              name="message"
              rows={4}
              maxLength={1000}
              className="w-full rounded-md border border-input bg-background p-3 text-sm"
            />
          </label>
          <Button type="submit" disabled={sending}>
            {sending ? "Sending…" : "Send message"}
          </Button>
          {result === "sent" && (
            <p role="status" className="text-sm font-medium">
              Your message was received.
            </p>
          )}
          {result !== "idle" && result !== "sent" && (
            <p role="alert" className="text-sm text-destructive">
              {result === "invalid"
                ? "Enter a valid name and phone number."
                : result === "limit"
                  ? "Please wait a few minutes before trying again, or use WhatsApp."
                  : "Your message could not be confirmed. Try again or use WhatsApp."}
            </p>
          )}
        </form>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold text-primary hover:bg-secondary"
        >
          <MessageCircle aria-hidden="true" className="h-4 w-4" /> Chat on WhatsApp
        </a>
      </section>
    </Shell>
  );
}
