import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy Policy — ABDI X CODE Studio" }] }),
  component: () => (
    <div className="container-luxe py-20 max-w-3xl">
      <h1 className="font-display text-5xl mb-8">Privacy Policy</h1>
      <div className="space-y-5 text-muted-foreground leading-relaxed">
        <p>ABDI X CODE Studio respects the privacy of its clients. We collect only the information necessary to fulfil your inquiry and shipment: name, email, phone, and shipping address.</p>
        <p>We never sell or share your personal information with third parties, except trusted shipping and payment providers used to complete your order.</p>
        <p>You may request deletion of your account and personal data at any time by emailing <a href="mailto:azeezgems1@gmail.com" className="text-primary">azeezgems1@gmail.com</a>.</p>
        <p>Cookies are used only to maintain your session and remember your cart preferences.</p>
      </div>
    </div>
  ),
});
