import { createFileRoute, Link } from "@tanstack/react-router";
import {
  FileCode,
  ShieldCheck,
  Cpu,
  Layers,
  Scale,
  Clock,
  HardDrive,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      {
        title: "Terms of Service — ABDI X CODE Studio",
        description:
          "Digital agency terms of service, web development milestones, SLA, hosting responsibilities, and source code ownership for ABDI X CODE.",
      },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="container-luxe py-16 max-w-4xl">
      {/* Header */}
      <div className="mb-12 border-b border-border/60 pb-8">
        <div className="mono-label text-primary mb-2 flex items-center gap-2">
          <FileCode className="w-4 h-4" /> Legal &amp; Client Agreement
        </div>
        <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
          Terms of Service
        </h1>
        <p className="text-sm text-muted-foreground mt-3 max-w-2xl">
          Standard Master Services Agreement governing website development, custom web applications,
          AI system integration, and digital infrastructure delivered by ABDI X CODE Studio.
        </p>
        <div className="text-xs text-muted-foreground/70 mt-3 flex items-center gap-4">
          <span>Effective Date: January 1, 2025</span>
          <span>•</span>
          <span>Last Updated: October 2026</span>
        </div>
      </div>

      {/* Content Sections */}
      <div className="space-y-10 text-sm leading-relaxed text-foreground/80">
        {/* Section 1 */}
        <section className="edge-cut border border-border/70 bg-card/60 p-6 md:p-8">
          <div className="flex items-center gap-3 mb-4 text-foreground font-semibold text-base">
            <div className="p-2 rounded bg-primary/10 border border-primary/30 text-primary">
              <Scale className="w-4 h-4" />
            </div>
            <h2>1. Engagement &amp; Statements of Work (SOW)</h2>
          </div>
          <div className="space-y-3 text-muted-foreground pl-0 md:pl-11">
            <p>
              These Terms of Service (&ldquo;Agreement&rdquo;) govern all digital design, web
              development, software engineering, cloud deployment, and consulting services provided
              by ABDI X CODE (&ldquo;Agency&rdquo;, &ldquo;we&rdquo;, or &ldquo;us&rdquo;) to the
              client entity or individual (&ldquo;Client&rdquo;).
            </p>
            <p>
              Each project engagement is initiated through a written Proposal, Statement of Work
              (SOW), or digital contract specifying project deliverables, estimated turnaround
              times, milestone schedules, and compensation terms.
            </p>
          </div>
        </section>

        {/* Section 2 */}
        <section className="edge-cut border border-border/70 bg-card/60 p-6 md:p-8">
          <div className="flex items-center gap-3 mb-4 text-foreground font-semibold text-base">
            <div className="p-2 rounded bg-primary/10 border border-primary/30 text-primary">
              <Clock className="w-4 h-4" />
            </div>
            <h2>2. Development Milestones, Invoicing &amp; Payment</h2>
          </div>
          <div className="space-y-3 text-muted-foreground pl-0 md:pl-11">
            <p>
              Web development projects are structured across iterative milestones (e.g., Discovery
              &amp; Wireframing, Core Frontend Architecture, Backend &amp; Database Integration,
              Production Deployment &amp; QA).
            </p>
            <ul className="list-disc list-inside space-y-2 text-foreground/85">
              <li>
                <strong className="text-foreground">Project Retainer / Deposit:</strong> A
                non-refundable commencement deposit (typically 30%–50% unless otherwise agreed in
                the SOW) is required before sprint kickoff.
              </li>
              <li>
                <strong className="text-foreground">Milestone Sign-Offs:</strong> Intermediate
                payments are billed upon delivery of agreed milestone phases. Invoices are payable
                within 7 business days of issuance.
              </li>
              <li>
                <strong className="text-foreground">Invoicing Currencies:</strong> Invoices are
                denominated and payable in Indian Rupees (INR) or United States Dollars (USD) via
                wire transfer, UPI, Stripe, or approved banking channels.
              </li>
            </ul>
          </div>
        </section>

        {/* Section 3 */}
        <section className="edge-cut border border-border/70 bg-card/60 p-6 md:p-8">
          <div className="flex items-center gap-3 mb-4 text-foreground font-semibold text-base">
            <div className="p-2 rounded bg-primary/10 border border-primary/30 text-primary">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h2>3. Intellectual Property &amp; Source Code Ownership</h2>
          </div>
          <div className="space-y-3 text-muted-foreground pl-0 md:pl-11">
            <p>
              We firmly believe that clients should own their digital assets without vendor lock-in:
            </p>
            <div className="grid gap-3 my-4">
              <div className="flex items-start gap-3 p-3.5 rounded bg-background/60 border border-border/60">
                <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-foreground">Full Code Ownership Handover:</strong> Upon
                  receipt of 100% full and final payment for the project, all bespoke frontend code,
                  backend logic, schemas, and design assets created exclusively for Client are
                  assigned unconditionally to Client.
                </div>
              </div>
              <div className="flex items-start gap-3 p-3.5 rounded bg-background/60 border border-border/60">
                <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-foreground">
                    Pre-Existing &amp; Open-Source Components:
                  </strong>{" "}
                  Agency retains ownership of general-purpose developer libraries, boilerplates, and
                  tools utilized across client builds. Client is granted a perpetual, non-exclusive,
                  royalty-free license to use such integrated utilities within the delivered
                  software.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4 */}
        <section className="edge-cut border border-border/70 bg-card/60 p-6 md:p-8">
          <div className="flex items-center gap-3 mb-4 text-foreground font-semibold text-base">
            <div className="p-2 rounded bg-primary/10 border border-primary/30 text-primary">
              <HardDrive className="w-4 h-4" />
            </div>
            <h2>4. Hosting, Infrastructure &amp; Third-Party Services</h2>
          </div>
          <div className="space-y-3 text-muted-foreground pl-0 md:pl-11">
            <p>
              ABDI X CODE builds on industry-leading cloud platforms (e.g., Vercel, Supabase,
              Cloudflare, Google Cloud Platform, AWS):
            </p>
            <ul className="list-disc list-inside space-y-2 text-foreground/85">
              <li>
                <strong className="text-foreground">Account Ownership:</strong> Where possible,
                production infrastructure is deployed directly into Client-owned cloud accounts or
                transferred cleanly upon project completion.
              </li>
              <li>
                <strong className="text-foreground">Third-Party SaaS &amp; APIs:</strong> Fees for
                domain registration, cloud hosting, database tiers, AI model tokens (e.g., OpenAI,
                Gemini), and payment gateways (Stripe, Razorpay) are the sole responsibility of
                Client.
              </li>
              <li>
                <strong className="text-foreground">Uptime &amp; External Outages:</strong> Agency
                is not liable for disruptions, downtime, or rate-limiting caused by upstream
                third-party service providers or infrastructure outages.
              </li>
            </ul>
          </div>
        </section>

        {/* Section 5 */}
        <section className="edge-cut border border-border/70 bg-card/60 p-6 md:p-8">
          <div className="flex items-center gap-3 mb-4 text-foreground font-semibold text-base">
            <div className="p-2 rounded bg-primary/10 border border-primary/30 text-primary">
              <Cpu className="w-4 h-4" />
            </div>
            <h2>5. Service Level Agreement (SLA) &amp; Warranty</h2>
          </div>
          <div className="space-y-3 text-muted-foreground pl-0 md:pl-11">
            <p>To ensure peace of mind after production deployment:</p>
            <div className="p-4 rounded bg-primary/5 border border-primary/20 space-y-2">
              <div className="font-semibold text-primary">30-Day Post-Launch Bug Warranty</div>
              <p className="text-xs text-foreground/80">
                Agency provides a complimentary 30-calendar-day warranty following final delivery to
                correct any reproducible defects or bugs where code does not function according to
                the agreed SOW.
              </p>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              The warranty does not cover modifications made by third parties, new feature requests
              outside the original SOW, or browser/OS updates released after the deployment date.
              Ongoing monthly maintenance and SLA packages are available under separate retainer
              agreements.
            </p>
          </div>
        </section>

        {/* Section 6 */}
        <section className="edge-cut border border-border/70 bg-card/60 p-6 md:p-8">
          <div className="flex items-center gap-3 mb-4 text-foreground font-semibold text-base">
            <div className="p-2 rounded bg-primary/10 border border-primary/30 text-primary">
              <Layers className="w-4 h-4" />
            </div>
            <h2>6. Client Responsibilities &amp; Content</h2>
          </div>
          <div className="space-y-3 text-muted-foreground pl-0 md:pl-11">
            <p>
              Client agrees to furnish necessary branding assets, imagery, copy, API keys, and DNS
              configurations in a timely manner. Client represents and warrants that all provided
              materials do not infringe upon any third-party intellectual property or trademark
              rights.
            </p>
          </div>
        </section>

        {/* Section 7 */}
        <section className="edge-cut border border-border/70 bg-card/60 p-6 md:p-8">
          <div className="flex items-center gap-3 mb-4 text-foreground font-semibold text-base">
            <div className="p-2 rounded bg-primary/10 border border-primary/30 text-primary">
              <AlertCircle className="w-4 h-4" />
            </div>
            <h2>7. Limitation of Liability &amp; Governing Law</h2>
          </div>
          <div className="space-y-3 text-muted-foreground pl-0 md:pl-11">
            <p>
              To the maximum extent permitted by applicable law, in no event shall ABDI X CODE be
              liable for any indirect, incidental, consequential, special, or punitive damages
              (including lost profits or business interruption). Agency&rsquo;s total cumulative
              liability arising out of or related to any project shall not exceed the total fees
              paid by Client to Agency for that specific project.
            </p>
            <p>
              This Agreement shall be governed by and construed in accordance with the laws of
              India. Any disputes arising hereunder shall be subject to the exclusive jurisdiction
              of the competent courts in Bengaluru, Karnataka, India.
            </p>
          </div>
        </section>

        {/* Contact info banner */}
        <div className="p-6 edge-cut border border-primary/40 bg-primary/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-semibold text-foreground">Questions Regarding Agency Terms?</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Contact our engineering and legal team directly for custom SOW or enterprise
              agreements.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              to="/contact"
              className="px-5 h-10 inline-flex items-center justify-center edge-cut bg-primary text-primary-foreground font-medium text-xs uppercase tracking-wider hover:opacity-90 transition glow-gold"
            >
              Contact Legal
            </Link>
            <a
              href="mailto:support@abdixcode.com"
              className="px-5 h-10 inline-flex items-center justify-center edge-cut border border-border hover:border-primary text-xs uppercase tracking-wider transition"
            >
              support@abdixcode.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
