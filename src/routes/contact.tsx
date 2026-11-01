import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail, MessageCircle, Clock, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Magnetic } from "@/components/site/Magnetic";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — ABDI X CODE Studio" },
      {
        name: "description",
        content:
          "Start a project with ABDI X CODE. WhatsApp +91 99454 85104 / hello@abdi.studio. Bengaluru, working worldwide.",
      },
      { property: "og:title", content: "Contact ABDI X CODE" },
      {
        property: "og:description",
        content: "WhatsApp, email, or the form — pick whichever's easiest.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    const fd = new FormData(e.currentTarget);
    const payload = {
      customer_name: String(fd.get("name") ?? ""),
      customer_email: String(fd.get("email") ?? ""),
      customer_phone: String(fd.get("phone") ?? ""),
      notes: `Project: ${fd.get("project") ?? ""}\n\n${fd.get("message") ?? ""}`,
      status: "new" as const,
      total: 0,
      currency: "INR",
    };
    const { error } = await supabase.from("orders").insert(payload);
    setBusy(false);
    if (error) {
      toast.error("Couldn't send — please WhatsApp us instead.");
      return;
    }
    setSent(true);
    toast.success("Inquiry sent. We'll reply within 24 hours.");
  }

  return (
    <div className="container-luxe py-20 lg:py-28">
      <div className="max-w-3xl mb-16">
        <div className="mono-label text-primary mb-3 eyebrow-rule">// Start a project</div>
        <h1 className="reveal-in font-display font-bold uppercase leading-[1.0] tracking-tight text-5xl md:text-7xl">
          <span className="reveal-mask">
            <span className="reveal-line">Let's talk.</span>
          </span>
        </h1>
        <p className="mt-6 text-muted-foreground text-lg max-w-2xl leading-relaxed">
          Tell us about your idea, your deadline, and your dream stack. We reply within 24 hours.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10">
        <div className="edge-cut border border-border/60 bg-card/40 p-8 md:p-10">
          <h2 className="font-display font-semibold uppercase tracking-wide text-xl mb-7">
            Send an inquiry
          </h2>
          {sent ? (
            <div className="py-16 text-center">
              <div className="text-gradient-gold font-display text-3xl font-bold uppercase">
                Thank you
              </div>
              <p className="text-muted-foreground mt-3">We'll respond within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-4">
              <div className="grid md:grid-cols-2 gap-4">
                <Input label="Name" name="name" required />
                <Input label="Email" name="email" type="email" required />
              </div>
              <Input label="Phone / WhatsApp (optional)" name="phone" />
              <Input
                label="Project type"
                name="project"
                placeholder="e.g. Marketing site, Shopify store, brand identity"
              />
              <div>
                <label className="block mono-label text-muted-foreground mb-2">
                  Tell us more
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="w-full px-4 py-3 edge-cut bg-background border border-border focus:border-primary focus:outline-none transition"
                />
              </div>
              <Magnetic className="mt-2 justify-self-start">
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex justify-center items-center gap-2 h-12 px-9 edge-cut bg-gradient-to-r from-[var(--gold-soft)] to-[var(--gold)] text-primary-foreground font-medium uppercase text-sm tracking-[0.08em] glow-gold disabled:opacity-50"
                >
                  {busy ? "Sending…" : "Send inquiry"} <ArrowUpRight className="w-4 h-4" />
                </button>
              </Magnetic>
            </form>
          )}
        </div>

        <div className="space-y-4">
          <ContactCard
            icon={MapPin}
            title="Studio"
            lines={["Bengaluru, India", "Working worldwide"]}
          />
          <ContactCard
            icon={MessageCircle}
            title="WhatsApp"
            lines={["+91 99454 85104 · 24/7"]}
            link="https://wa.me/919945485104"
          />
          <ContactCard
            icon={Phone}
            title="Call"
            lines={["+91 99454 85104"]}
            link="tel:+919945485104"
          />
          <ContactCard
            icon={Mail}
            title="Email"
            lines={["hello@abdi.studio"]}
            link="mailto:hello@abdi.studio"
          />
          <ContactCard
            icon={Clock}
            title="Hours"
            lines={["Mon – Sat · 10:00 – 19:00 IST", "Async-friendly across timezones"]}
          />
        </div>
      </div>
    </div>
  );
}

function Input({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="block mono-label text-muted-foreground mb-2">{label}</label>
      <input
        {...props}
        className="w-full px-4 h-11 edge-cut bg-background border border-border focus:border-primary focus:outline-none transition"
      />
    </div>
  );
}

function ContactCard({
  icon: Icon,
  title,
  lines,
  link,
}: {
  icon: any;
  title: string;
  lines: string[];
  link?: string;
}) {
  const inner = (
    <div className="flex gap-4 p-5 edge-cut border border-border/60 bg-card/40 hover:border-primary/50 transition group">
      <div className="w-10 h-10 edge-cut bg-primary/10 text-primary grid place-items-center shrink-0 group-hover:bg-primary/20 transition">
        <Icon className="w-4 h-4" />
      </div>
      <div className="min-w-0">
        <div className="mono-label text-primary mb-1">{title}</div>
        {lines.map((l) => (
          <div key={l} className="text-sm text-foreground/85">
            {l}
          </div>
        ))}
      </div>
    </div>
  );
  return link ? (
    <a href={link} target="_blank" rel="noreferrer" className="block">
      {inner}
    </a>
  ) : (
    inner
  );
}
