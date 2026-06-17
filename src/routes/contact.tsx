import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail, MessageCircle, Clock } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Azeez Gems BB015 — Bangkok Gemstone Trader" },
      { name: "description", content: "Visit Azeez Gems at JTC Bangkok Booth BB015, or reach us via WhatsApp +66 095 662 2942 / azeezgems1@gmail.com." },
      { property: "og:title", content: "Contact Azeez Gems BB015" },
      { property: "og:description", content: "Get in touch — phone, WhatsApp, email, and visit details." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <div className="container-luxe py-20">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Get in Touch</div>
        <h1 className="font-display text-5xl md:text-6xl">We'd love to hear from you</h1>
        <p className="mt-5 text-muted-foreground">
          Visit our booth in Bangkok or reach out for private inquiries, bespoke sourcing, or after-sale support.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10">
        {/* Form */}
        <div className="rounded-2xl border border-border/60 bg-card/40 p-8 md:p-10">
          <h2 className="font-display text-2xl mb-6">Send an Inquiry</h2>
          {sent ? (
            <div className="py-16 text-center">
              <div className="text-gradient-gold font-display text-3xl">Thank you</div>
              <p className="text-muted-foreground mt-3">Our team will respond within 24 hours.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="grid gap-4"
            >
              <div className="grid md:grid-cols-2 gap-4">
                <Input label="Name" name="name" required />
                <Input label="Email" name="email" type="email" required />
              </div>
              <Input label="Phone (optional)" name="phone" />
              <Input label="Stone of interest" name="stone" placeholder="e.g. Unheated Burmese Ruby, 3+ ct" />
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">Message</label>
                <textarea required rows={5} className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition" />
              </div>
              <button type="submit" className="mt-2 inline-flex justify-center items-center h-12 rounded-full bg-gradient-to-r from-[var(--gold-soft)] to-[var(--gold)] text-primary-foreground font-medium glow-gold hover:opacity-90">
                Send Inquiry
              </button>
            </form>
          )}
        </div>

        {/* Info */}
        <div className="space-y-4">
          <ContactCard icon={MapPin} title="Visit the Booth" lines={["JTC Bangkok", "Booth B1, Floor BB015", "Bangkok, Thailand"]} />
          <ContactCard icon={Phone} title="Call Us" lines={["+66 095 662 2942"]} link="tel:+66956622942" />
          <ContactCard icon={MessageCircle} title="WhatsApp" lines={["+66 095 662 2942 · 24/7"]} link="https://wa.me/66956622942" />
          <ContactCard icon={Mail} title="Email" lines={["azeezgems1@gmail.com"]} link="mailto:azeezgems1@gmail.com" />
          <ContactCard icon={Clock} title="Trading Hours" lines={["Mon – Sat · 10:00 – 19:00 ICT", "Worldwide inquiries 24/7"]} />
        </div>
      </div>

      <div className="mt-16 rounded-2xl overflow-hidden border border-border/60 aspect-[16/7]">
        <iframe
          title="JTC Bangkok"
          className="w-full h-full"
          src="https://www.google.com/maps?q=Jewelry%20Trade%20Center%20Bangkok&output=embed"
          loading="lazy"
        />
      </div>
    </div>
  );
}

function Input({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">{label}</label>
      <input {...props} className="w-full px-4 h-11 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition" />
    </div>
  );
}

function ContactCard({ icon: Icon, title, lines, link }: { icon: any; title: string; lines: string[]; link?: string }) {
  const inner = (
    <div className="p-6 rounded-xl border border-border/60 bg-card/40 hover:border-primary/40 transition">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-full bg-primary/10 text-primary grid place-items-center shrink-0"><Icon className="w-4 h-4" /></div>
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-primary mb-1">{title}</div>
          {lines.map((l) => <div key={l} className="text-sm text-foreground/90">{l}</div>)}
        </div>
      </div>
    </div>
  );
  return link ? <a href={link} target="_blank" rel="noreferrer">{inner}</a> : inner;
}
