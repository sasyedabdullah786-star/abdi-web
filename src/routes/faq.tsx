import { createFileRoute } from "@tanstack/react-router";

const faqs = [
  { q: "Are all your gemstones certified?", a: "Yes. Every stone ships with a certificate from an internationally recognised laboratory — GRS, GIA, AIGS, GIT, or SSEF." },
  { q: "Do you ship worldwide?", a: "Yes. We ship insured, tracked parcels worldwide via FedEx and DHL from JTC Bangkok, typically within 2–5 business days." },
  { q: "What payment methods do you accept?", a: "We confirm pricing and payment options personally via WhatsApp. Bank wire, PromptPay, and select international rails are supported." },
  { q: "Can I request a specific stone?", a: "Absolutely. Bespoke sourcing is our specialty. Contact our director Syed Maseer Ahmed with your requirements." },
  { q: "What is your return policy?", a: "We offer a 7-day inspection window from delivery. Stones must return in their sealed certificate case, untouched." },
];

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [{ title: "FAQ — Azeez Gems BB015" }] }),
  component: () => (
    <div className="container-luxe py-20 max-w-3xl">
      <div className="text-center mb-14">
        <div className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Help</div>
        <h1 className="font-display text-5xl">Frequently Asked</h1>
      </div>
      <div className="space-y-3">
        {faqs.map((f) => (
          <details key={f.q} className="group rounded-lg border border-border/60 bg-card/40 p-6 open:border-primary/40">
            <summary className="font-display text-xl cursor-pointer list-none flex justify-between items-center">
              {f.q}<span className="text-primary group-open:rotate-45 transition">+</span>
            </summary>
            <p className="mt-4 text-muted-foreground leading-relaxed">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  ),
});
