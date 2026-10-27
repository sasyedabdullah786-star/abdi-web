import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms of Service — ABDI X CODE Studio" }] }),
  component: () => (
    <div className="container-luxe py-20 max-w-3xl">
      <h1 className="font-display text-5xl mb-8">Terms of Service</h1>
      <div className="space-y-5 text-muted-foreground leading-relaxed">
        <p>By using this website you agree to these terms. All gemstones listed are subject to availability and prior sale.</p>
        <p>Prices are indicative and confirmed individually via WhatsApp inquiry. Final invoices are issued in USD unless otherwise agreed.</p>
        <p>All gemstones ship with certification from independent laboratories. ABDI X CODE Studio guarantees the authenticity and disclosed treatment of every stone.</p>
        <p>Disputes are governed by the laws of the Kingdom of Thailand.</p>
      </div>
    </div>
  ),
});
