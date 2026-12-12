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
  const [deleting, setDeleting] = useState<string | null>(null);
  const [deleteFeedback, setDeleteFeedback] = useState<{ text: string; failed: boolean } | null>(
    null,
  );

  async function deleteMessage(message: Message) {
    if (
      deleting ||
      !window.confirm(`Permanently delete this contact message from ${message.name}?`)
    )
      return;
    setDeleting(message.id);
    setDeleteFeedback(null);
    try {
      const token = (await supabase?.auth.getSession())?.data.session?.access_token;
      if (!token) throw new Error("Sign in again to delete contact messages.");
      const response = await fetch("/api/admin-contact-inbox", {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ id: message.id }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.deleted !== message.id) {
        throw new Error(
          response.status === 404
            ? "That message is no longer in the inbox. Reopen Leads to refresh."
            : "Deletion could not be confirmed. Reopen Leads to refresh before retrying.",
        );
      }
      setState((previous) => ({
        ...previous,
        messages: previous.messages?.filter((entry) => entry.id !== message.id),
      }));
      setDeleteFeedback({ text: "Contact message deleted.", failed: false });
    } catch (error) {
      setDeleteFeedback({
        text: error instanceof Error ? error.message : "Deletion could not be confirmed.",
        failed: true,
      });
    } finally {
      setDeleting(null);
    }
  }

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
      {deleteFeedback && (
        <p role={deleteFeedback.failed ? "alert" : "status"} className="text-sm">
          {deleteFeedback.text}
        </p>
      )}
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
              <button
                type="button"
                disabled={deleting !== null}
                onClick={() => void deleteMessage(message)}
                className="mt-2 rounded-md border border-destructive/30 px-3 py-1.5 font-semibold text-destructive hover:bg-destructive/10 disabled:opacity-50"
              >
                {deleting === message.id ? "Deleting…" : "Delete message"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
