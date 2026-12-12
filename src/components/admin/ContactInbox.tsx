import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Message = {
  id: string;
  name: string;
  phone: string;
  notes: string | null;
  created_at: string;
};

export function ContactInbox() {
  const [state, setState] = useState<{ messages?: Message[]; error?: string }>({});
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      const session = await supabase?.auth.getSession();
      const token = session?.data.session?.access_token;
      if (!token) throw new Error("Sign in as the founder to view contact messages.");
      const response = await fetch("/api/admin-contact-inbox", {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
        signal: controller.signal,
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !Array.isArray(data?.messages)) {
        throw new Error(
          response.status === 503
            ? "The contact inbox is not yet configured."
            : "Could not load contact messages. Sign in as the founder and try again.",
        );
      }
      if (!controller.signal.aborted) setState({ messages: data.messages });
    }
    load().catch((error: unknown) => {
      if (!controller.signal.aborted)
        setState({
          error: error instanceof Error ? error.message : "Could not load the contact inbox.",
        });
    });
    return () => controller.abort();
  }, []);
  return (
    <section className="space-y-3 rounded-2xl border border-border bg-card p-5">
      <h2 className="font-display text-lg font-bold text-primary">Contact form inbox</h2>
      {state.error ? (
        <p role="alert" className="text-sm text-muted-foreground">
          {state.error}
        </p>
      ) : !state.messages ? (
        <p role="status">Loading contact messages…</p>
      ) : !state.messages.length ? (
        <p>No contact messages yet.</p>
      ) : (
        <ul className="divide-y divide-border">
          {state.messages.map((message) => (
            <li className="break-words py-3 text-sm" key={message.id}>
              <p className="font-semibold">{message.name}</p>
              <p>{message.phone}</p>
              {message.notes && <p className="mt-1 whitespace-pre-wrap">{message.notes}</p>}
              <p className="mt-1 text-xs text-muted-foreground">
                {new Date(message.created_at).toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
