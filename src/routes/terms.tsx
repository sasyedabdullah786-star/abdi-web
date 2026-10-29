import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms of Service — ABDI X CODE" }] }),
  component: () => (
    <div className="container-luxe py-20 max-w-3xl">
      <h1 className="font-display text-5xl mb-8">Terms of Service</h1>
      <div className="space-y-5 text-muted-foreground leading-relaxed">
        <p>By using this website you agree to these terms. All services and project quotes are subject to availability and written confirmation.</p>
        <p>Project quotes are indicative and confirmed individually via WhatsApp or email inquiry. Final invoices are issued in INR unless otherwise agreed.</p>
        <p>ABDI X CODE delivers websites, AI tools, apps and hosting services as agreed per project scope. Timelines and deliverables are defined in each project proposal.</p>
        <p>Disputes are governed by the laws of India.</p>
      </div>
    </div>
  ),
});
