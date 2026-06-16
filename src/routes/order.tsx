import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { Check } from "lucide-react";
import { SERVICES, BRAND } from "@/lib/site-data";

const searchSchema = z.object({ service: z.string().optional() });

export const Route = createFileRoute("/order")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Start a Project — Abd'i Web & Design Studio" },
      {
        name: "description",
        content:
          "Tell us about your project. Custom web development, e-commerce, and brand design by Syed Abdulla.",
      },
      { property: "og:title", content: "Start a Project — Abd'i" },
      {
        property: "og:description",
        content: "Tell us about your project and we'll reach out within one business day.",
      },
    ],
  }),
  component: OrderPage,
});

function OrderPage() {
  const { service: preselected } = Route.useSearch();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: preselected ?? "",
    budget: "",
    details: "",
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo only — wire to Lovable Cloud when backend is enabled.
    setSubmitted(true);
  };

  return (
    <div className="bg-white">
      <section className="bg-navy-deep text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-4">
            START A <span className="text-primary">PROJECT</span>
          </h1>
          <p className="text-white/60 max-w-xl text-sm leading-relaxed">
            Tell us a bit about what you need and we'll get back to you within one business day.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-2xl">
          {submitted ? (
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-10 text-center">
              <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-5">
                <Check className="w-7 h-7" />
              </div>
              <h2 className="section-heading text-2xl mb-3">Request Received</h2>
              <p className="text-gray-600 text-sm max-w-md mx-auto mb-6">
                Thanks, {form.name || "friend"}. Syed will reach out to {form.email} shortly to
                discuss your project.
              </p>
              <a
                href={`https://wa.me/${BRAND.phoneRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex bg-[#25d366] hover:bg-[#1da851] text-white font-semibold px-6 py-2.5 rounded-md text-sm transition-colors"
              >
                Or chat on WhatsApp now
              </a>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Your Name" required>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="form-input"
                  />
                </Field>
                <Field label="Email" required>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="form-input"
                  />
                </Field>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Phone (optional)">
                  <input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="form-input"
                  />
                </Field>
                <Field label="Service" required>
                  <select
                    required
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="form-input"
                  >
                    <option value="">Select a service…</option>
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                    <option value="Other">Other / Not sure</option>
                  </select>
                </Field>
              </div>
              <Field label="Estimated Budget">
                <select
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  className="form-input"
                >
                  <option value="">Choose a range…</option>
                  <option value="<25k">Under ₹25,000</option>
                  <option value="25-75k">₹25,000 – ₹75,000</option>
                  <option value="75-200k">₹75,000 – ₹2,00,000</option>
                  <option value="200k+">₹2,00,000+</option>
                </select>
              </Field>
              <Field label="Project Details" required>
                <textarea
                  required
                  rows={5}
                  value={form.details}
                  onChange={(e) => setForm({ ...form, details: e.target.value })}
                  className="form-input"
                  placeholder="What are you building? Goals, timeline, references…"
                />
              </Field>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3.5 rounded-md text-sm tracking-wide transition-colors"
              >
                Submit Request
              </button>
              <p className="text-xs text-gray-400 text-center">
                Prefer to talk? Call {BRAND.phone} or message us on WhatsApp.
              </p>
            </form>
          )}
        </div>
      </section>

      <style>{`
        .form-input {
          width: 100%;
          padding: 0.65rem 0.85rem;
          border: 1px solid hsl(var(--border));
          border-radius: 0.375rem;
          font-size: 0.875rem;
          background: white;
          color: hsl(var(--foreground));
          outline: none;
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .form-input:focus {
          border-color: hsl(var(--primary));
          box-shadow: 0 0 0 3px hsl(var(--primary) / 0.15);
        }
      `}</style>
    </div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">
        {label} {required && <span className="text-primary">*</span>}
      </span>
      {children}
    </label>
  );
}
