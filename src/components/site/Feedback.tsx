import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useSiteContent } from "@/lib/site-content";

export type Approved = { id: string; q: string; a: string; rating: number };

const FIELD = "w-full mt-1 rounded-lg border border-border bg-card p-3";

export function FeedbackForm({ name = "", email = "" }: { name?: string; email?: string }) {
  const [rating, setRating] = useState(0);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!rating) return toast.error("Please choose a rating");
    setBusy(true);
    const fd = new FormData(e.currentTarget);
    const { error } = await supabase.from("orders").insert({
      customer_name: String(fd.get("name")),
      customer_email: String(fd.get("email")),
      customer_phone: "",
      notes: `FEEDBACK ${rating}/5\n${fd.get("message")}`,
      status: "new" as const,
      total: 0,
      currency: "INR",
    });
    setBusy(false);
    if (error) return toast.error("Couldn't send. Please try again.");
    setSent(true);
  }

  if (sent) return <p>Thank you. We read every message before it appears on the site.</p>;

  return (
    <form onSubmit={onSubmit} className="grid gap-4 max-w-xl">
      <fieldset>
        <legend>Your rating</legend>
        <div className="flex gap-2 mt-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button type="button" key={n} aria-label={`${n} out of 5`} aria-pressed={rating === n} onClick={() => setRating(n)} className="w-11 h-11 text-2xl">
              {n <= rating ? "★" : "☆"}
            </button>
          ))}
        </div>
      </fieldset>
      <label>Name<input name="name" required maxLength={80} defaultValue={name} className={FIELD} /></label>
      <label>Email (not shown on the site)<input name="email" type="email" required defaultValue={email} className={FIELD} /></label>
      <label>Your feedback<textarea name="message" required maxLength={500} rows={4} className={FIELD} /></label>
      <label className="flex gap-2 text-sm">
        <input type="checkbox" required />
        You may show my name, rating and feedback on this website.
      </label>
      <button type="submit" disabled={busy} className="justify-self-start min-h-11 px-6 rounded-lg bg-primary text-primary-foreground font-semibold">
        {busy ? "Sending…" : "Send feedback"}
      </button>
    </form>
  );
}

export function Testimonials() {
  const list: Approved[] = useSiteContent().approved_feedback ?? [];
  if (!list.length) return null;
  return (
    <section className="container-luxe py-16 border-t border-border">
      <h2 className="text-3xl font-semibold mb-8">What people say</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {list.slice(-6).reverse().map((f) => (
          <figure key={f.id} className="rounded-lg bg-secondary p-5">
            <div aria-label={`${f.rating} out of 5`}>{"★".repeat(f.rating)}</div>
            <blockquote className="mt-2">{f.q}</blockquote>
            <figcaption className="mt-3 font-semibold">{f.a}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
