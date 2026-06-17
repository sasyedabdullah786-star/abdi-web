import { Link, createFileRoute } from "@tanstack/react-router";
import { Clock, Gem, Globe2, PackageCheck, ShieldCheck, Truck } from "lucide-react";
import heroRuby from "@/assets/hero-ruby.jpg";

export const Route = createFileRoute("/shipping")({
  head: () => ({
    meta: [
      { title: "Worldwide Shipping — Azeez Gems BB015" },
      { name: "description", content: "Insured worldwide gemstone shipping from JTC Bangkok with secure handling, tracking, customs documents, and certificate protection." },
    ],
  }),
  component: ShippingPage,
});

const serviceCards = [
  { icon: ShieldCheck, title: "Fully insured", body: "Every gemstone travels under insured, signature-required delivery from our Bangkok vault." },
  { icon: Truck, title: "DHL · FedEx", body: "Priority international carriers with tracking shared before the parcel leaves JTC." },
  { icon: PackageCheck, title: "Vault packed", body: "Certificates, gemstone cases, tamper seals, and commercial invoices are checked together." },
];

const steps = [
  "Order confirmed by our team",
  "Certificate and stone inspected",
  "Secure packed with invoice",
  "Tracked dispatch to your country",
];

function ShippingPage() {
  return (
    <div className="bg-luxe">
      <section className="relative min-h-[72vh] overflow-hidden border-b border-border/40">
        <img src={heroRuby} alt="Deep red certified ruby prepared for luxury shipping" className="absolute inset-0 h-full w-full object-cover opacity-35" loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/70" />
        <div className="container-luxe relative z-10 flex min-h-[72vh] items-center py-20">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 border border-primary/40 bg-background/50 px-4 py-2 text-xs uppercase tracking-[0.3em] text-primary">
              <Globe2 className="h-4 w-4" /> Worldwide Logistics
            </div>
            <h1 className="font-display text-6xl leading-[0.95] md:text-8xl">
              Shipping, secured like the stone itself.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
              Certified gemstones ship from Azeez Gems BB015 at JTC Bangkok with insured handling, tracked carrier movement, and document-ready customs support.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="inline-flex h-12 items-center justify-center bg-accent px-7 text-sm font-medium uppercase tracking-[0.22em] text-accent-foreground hover:opacity-90">
                Arrange shipment
              </Link>
              <Link to="/certification" className="inline-flex h-12 items-center justify-center border border-primary px-7 text-sm font-medium uppercase tracking-[0.22em] text-primary hover:bg-primary/10">
                View certificates
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-luxe py-16">
        <div className="grid gap-4 md:grid-cols-3">
          {serviceCards.map((item) => (
            <article key={item.title} className="border border-border/60 bg-card/45 p-6 glow-card">
              <item.icon className="mb-6 h-7 w-7 text-primary" />
              <h2 className="font-display text-3xl text-foreground">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border/40 bg-background/45 py-16">
        <div className="container-luxe grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-primary">Dispatch flow</div>
            <h2 className="mt-4 font-display text-5xl md:text-6xl">From vault to your collection.</h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              Most international shipments arrive within 2–5 business days after dispatch. Remote regions and customs inspections can extend transit.
            </p>
          </div>
          <div className="grid gap-3">
            {steps.map((step, index) => (
              <div key={step} className="grid grid-cols-[3rem_1fr] items-center border border-border/50 bg-card/35 p-4">
                <div className="font-display text-3xl text-primary">0{index + 1}</div>
                <div className="text-sm uppercase tracking-[0.18em] text-foreground">{step}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-luxe py-16">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2">
            <div className="text-xs uppercase tracking-[0.3em] text-primary">Customs & inspection</div>
            <h2 className="mt-4 font-display text-5xl">Documents prepared for serious buyers.</h2>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-muted-foreground">
              We provide commercial invoices and certificate references for customs review. Import duties, taxes, and local compliance remain the recipient’s responsibility.
            </p>
          </div>
          <div className="border border-primary/40 bg-primary/10 p-6">
            <Clock className="mb-5 h-7 w-7 text-primary" />
            <div className="font-display text-3xl">7-day inspection</div>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">Returned gemstones must remain sealed, unworn, and paired with the original certificate case.</p>
          </div>
        </div>
      </section>

      <section className="container-luxe pb-20">
        <div className="flex flex-col gap-5 border border-border/60 bg-card/35 p-7 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Gem className="h-9 w-9 text-primary" />
            <div>
              <h2 className="font-display text-3xl">Need a preferred carrier?</h2>
              <p className="text-sm text-muted-foreground">Tell us your country and shipment preference before purchase.</p>
            </div>
          </div>
          <a href="https://wa.me/66956622942" target="_blank" rel="noreferrer" className="inline-flex h-12 items-center justify-center bg-primary px-7 text-sm font-medium uppercase tracking-[0.22em] text-primary-foreground hover:opacity-90">
            WhatsApp us
          </a>
        </div>
      </section>
    </div>
  );
}
