import { createFileRoute, Link } from "@tanstack/react-router";
import certImg from "@/assets/certificate.jpg";
import { ShieldCheck, FileCheck, Download, Search } from "lucide-react";

export const Route = createFileRoute("/certification")({
  head: () => ({
    meta: [
      { title: "Gemstone Certification — Azeez Gems BB015" },
      { name: "description", content: "Every gemstone from Azeez Gems is certified by GRS, GIA, AIGS, SSEF or GIT laboratories. Verify authenticity, download certificates." },
      { property: "og:title", content: "Gemstone Certification — Azeez Gems" },
      { property: "og:description", content: "Authenticity verified by the world's leading gemological laboratories." },
      { property: "og:image", content: certImg },
    ],
    links: [{ rel: "canonical", href: "/certification" }],
  }),
  component: CertPage,
});

function CertPage() {
  const labs = ["GRS", "GIA", "AIGS", "SSEF", "GIT", "IGI"];
  return (
    <div className="container-luxe py-20">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Verified · Trusted · Permanent</div>
        <h1 className="font-display text-5xl md:text-6xl">Certified Beyond Doubt</h1>
        <p className="mt-5 text-muted-foreground text-lg">
          Every gemstone we sell is independently certified by the world's most respected gemological laboratories.
          You receive the original report with every purchase.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10 items-center mb-20">
        <div className="rounded-2xl overflow-hidden border border-border/60 glow-card">
          <img src={certImg} alt="Sample gemological certificate" className="w-full h-auto" loading="lazy" />
        </div>
        <div>
          <h2 className="font-display text-3xl md:text-4xl">What you receive</h2>
          <ul className="mt-6 space-y-4">
            {[
              ["Independent identification", "Stone species, variety, and origin determined by trained gemologists."],
              ["Weight, dimensions & cut", "Precise measurements and an evaluation of cut quality."],
              ["Treatment disclosure", "Full transparency on heating, oiling, or any enhancement."],
              ["Origin determination", "Where applicable — Burmese, Ceylon, Kashmir, Mozambique and more."],
              ["Tamper-proof report", "Original document with hologram or QR verification."],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-3">
                <FileCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <div className="font-medium">{t}</div>
                  <div className="text-sm text-muted-foreground">{d}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-2xl border border-border/60 bg-card/40 p-10 md:p-14 mb-16">
        <div className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Our Laboratories</div>
        <h2 className="font-display text-3xl mb-8">Trusted by the trade worldwide</h2>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {labs.map((l) => (
            <div key={l} className="aspect-square rounded-xl border border-border/60 grid place-items-center font-display text-2xl text-gradient-gold hover:border-primary/50 transition">
              {l}
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-8 rounded-2xl border border-border/60 bg-card/40">
          <div className="w-12 h-12 rounded-full bg-primary/10 text-primary grid place-items-center mb-4"><Search className="w-5 h-5" /></div>
          <h3 className="font-display text-2xl">Verify a Certificate</h3>
          <p className="text-muted-foreground mt-3 text-sm">Enter a report number to verify with the issuing laboratory directly.</p>
          <div className="mt-5 flex gap-2">
            <input placeholder="GRS Report No." className="flex-1 px-4 h-11 rounded-full bg-background border border-border focus:border-primary outline-none" />
            <button className="px-6 h-11 rounded-full bg-primary text-primary-foreground hover:opacity-90">Verify</button>
          </div>
        </div>
        <div className="p-8 rounded-2xl border border-border/60 bg-card/40">
          <div className="w-12 h-12 rounded-full bg-primary/10 text-primary grid place-items-center mb-4"><Download className="w-5 h-5" /></div>
          <h3 className="font-display text-2xl">Download Sample</h3>
          <p className="text-muted-foreground mt-3 text-sm">See an example certificate to understand what arrives with your gemstone.</p>
          <button className="mt-5 inline-flex items-center gap-2 px-6 h-11 rounded-full border border-primary/40 text-primary hover:bg-primary/10">
            <Download className="w-4 h-4" /> Download PDF
          </button>
        </div>
      </div>

      <div className="text-center mt-20">
        <ShieldCheck className="w-10 h-10 text-primary mx-auto mb-4" />
        <h2 className="font-display text-3xl">Have a question about a certificate?</h2>
        <Link to="/contact" className="mt-6 inline-flex px-8 h-12 items-center rounded-full bg-primary text-primary-foreground hover:opacity-90 glow-gold">Talk to our experts</Link>
      </div>
    </div>
  );
}
