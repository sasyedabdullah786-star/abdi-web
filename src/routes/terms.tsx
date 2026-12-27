import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms of Service — ABDI X CODE" }, { name: "description", content: "Terms for work with ABDI X CODE." }] }),
  component: () => (
    <LegalPage
      title="Terms of Service"
      sections={[
        ["Project agreement", ["These terms apply to design, development, AI automation and software work by ABDI X CODE. Before work starts, we agree in writing on the scope, timeline, price, payments, ownership and support. If that agreement differs from these terms, the written agreement applies."]],
        ["Payments", ["Payments follow the schedule in the written agreement, using an agreed payment method."]],
        ["Hosting and outside services", ["You pay for your domain, hosting, database, AI usage, payment gateway and other outside services. We are not responsible for their outages or limits."]],
        ["Your responsibilities", ["Please provide content and access on time, and only share material you have the right to use."]],
        ["Liability and law", ["To the extent the law allows, we are not liable for indirect losses such as lost profit, and our total liability for a project is limited to the fees paid for it. Indian law applies, and courts in Bengaluru, Karnataka have jurisdiction."]],
      ]}
    />
  ),
});
