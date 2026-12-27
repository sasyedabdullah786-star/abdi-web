import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms of Service — ABDI X CODE" }, { name: "description", content: "Terms for work with ABDI X CODE." }] }),
  component: () => (
    <LegalPage
      title="Terms of Service"
      sections={[
        ["Project agreement", ["These terms apply to design, development, AI automation and software work by ABDI X CODE. Before work starts, we agree in writing on the scope, timeline, stages and price. If that agreement differs from these terms, the written agreement applies."]],
        ["Payments", [
          "A non-refundable starting deposit, usually 30% to 50%, is needed before work begins, unless agreed otherwise. Later payments follow the agreed stages.",
          "Invoices are due within 7 business days, by bank transfer, UPI or another agreed method.",
        ]],
        ["Ownership", ["After full payment, the code and designs made only for your project become yours. We keep our general tools and reusable code, and you may use the parts included in your project without further fees. Open-source parts keep their own licences."]],
        ["Hosting and outside services", ["You pay for your domain, hosting, database, AI usage, payment gateway and other outside services. We are not responsible for their outages or limits."]],
        ["Fixing bugs", ["For 30 days after delivery, we fix reproducible bugs where the work does not match the agreement. This does not cover changes by others, new features or later browser and system updates. Ongoing maintenance is agreed separately."]],
        ["Your responsibilities", ["Please provide content and access on time, and only share material you have the right to use."]],
        ["Liability and law", ["To the extent the law allows, we are not liable for indirect losses such as lost profit, and our total liability for a project is limited to the fees paid for it. Indian law applies, and courts in Bengaluru, Karnataka have jurisdiction."]],
      ]}
    />
  ),
});
