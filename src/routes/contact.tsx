import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import "./-home.css";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — ABDI X CODE" }, { name: "description", content: "Start a project with ABDI X CODE." }] }),
  component: Contact,
});

const FIELD = "w-full mt-1 rounded-lg border border-border bg-card p-3";

function Contact() {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    const fd = new FormData(e.currentTarget);
    const { error } = await supabase.from("orders").insert({
      customer_name: String(fd.get("name") ?? ""),
      customer_email: String(fd.get("email") ?? ""),
      customer_phone: String(fd.get("phone") ?? ""),
      notes: String(fd.get("message") ?? ""),
      status: "new" as const,
      total: 0,
      currency: "INR",
    });
    setBusy(false);
    if (error) return toast.error("Couldn't send. Please message us on WhatsApp.");
    setSent(true);
  }

  return (
    <div className="home container-luxe" style={{ paddingBottom: "5rem" }}>
      <section className="home-hero">
        <h1>What do you need built?</h1>
        <p>
          Tell us in your own words. You can also message us on{" "}
          <a className="underline" href="https://wa.me/919945485104">WhatsApp</a> or email{" "}
          <a className="underline break-all" href="mailto:abdixcode.abdi@gmail.com">abdixcode.abdi@gmail.com</a>.
        </p>
      </section>
      {sent ? (
        <h2>Thank you. We have your message.</h2>
      ) : (
        <form onSubmit={onSubmit} className="grid gap-4 max-w-xl">
          <label>Name<input name="name" required autoComplete="name" className={FIELD} /></label>
          <label>Email<input name="email" type="email" required autoComplete="email" className={FIELD} /></label>
          <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" className={FIELD} /></label>
          <label>Your idea<textarea name="message" required rows={5} className={FIELD} /></label>
          <button type="submit" disabled={busy} className="home-btn justify-self-start">{busy ? "Sending…" : "Send"}</button>
        </form>
      )}
    </div>
  );
}
