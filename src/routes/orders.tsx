import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { BRAND } from "@/lib/site-data";

export const Route = createFileRoute("/orders")({
  head: () => ({
    meta: [
      { title: "Track Order — Abd'i Web & Design Studio" },
      {
        name: "description",
        content: "Look up your project status with your order reference and email.",
      },
      { property: "og:title", content: "Track Order — Abd'i" },
      {
        property: "og:description",
        content: "Look up the status of your project with Abd'i.",
      },
    ],
  }),
  component: OrdersPage,
});

function OrdersPage() {
  const [ref, setRef] = useState("");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(
      `No order matching "${ref}" found for ${email}. If you just submitted a request, please allow up to one business day — or contact ${BRAND.phone}.`,
    );
  };

  return (
    <div className="bg-white">
      <section className="bg-navy-deep text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-4">
            TRACK YOUR <span className="text-primary">ORDER</span>
          </h1>
          <p className="text-white/60 max-w-xl text-sm leading-relaxed">
            Enter your order reference and the email you used when commissioning the project.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-xl">
          <form
            onSubmit={onSubmit}
            className="bg-gray-50 border border-gray-100 rounded-xl p-8 space-y-5"
          >
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">
                Order Reference
              </label>
              <input
                required
                value={ref}
                onChange={(e) => setRef(e.target.value)}
                placeholder="e.g. ABD-2026-0042"
                className="w-full px-3.5 py-2.5 border border-gray-200 rounded-md text-sm bg-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">
                Email
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 border border-gray-200 rounded-md text-sm bg-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-navy-deep hover:bg-primary text-white font-bold py-3 rounded-md text-sm tracking-wide transition-colors inline-flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" /> Look Up Order
            </button>
          </form>

          {result && (
            <div className="mt-6 p-5 border border-gray-100 rounded-lg text-sm text-gray-600 bg-white">
              {result}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
