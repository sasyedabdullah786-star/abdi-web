import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Code2,
  PenTool,
  Zap,
  Globe,
  ShoppingCart,
  Layers,
  Search,
  Check,
  ArrowRight,
} from "lucide-react";
import { SERVICES } from "@/lib/site-data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Abd'i Web & Design Studio" },
      {
        name: "description",
        content:
          "Web development, e-commerce, UI/UX, SEO, and brand identity services tailored to ambitious businesses.",
      },
      { property: "og:title", content: "Services — Abd'i Web & Design Studio" },
      {
        property: "og:description",
        content: "Web development, e-commerce, UI/UX, SEO, and brand identity services.",
      },
    ],
  }),
  component: ServicesPage,
});

function getIcon(category: string, name: string) {
  const n = name.toLowerCase();
  const c = category.toLowerCase();
  if (n.includes("ecommerce") || n.includes("e-commerce") || n.includes("shop"))
    return <ShoppingCart className="w-6 h-6" />;
  if (c.includes("web")) return <Code2 className="w-6 h-6" />;
  if (n.includes("seo")) return <Search className="w-6 h-6" />;
  if (n.includes("ui") || n.includes("ux")) return <Layers className="w-6 h-6" />;
  if (n.includes("logo") || n.includes("brand")) return <Globe className="w-6 h-6" />;
  if (c.includes("design")) return <PenTool className="w-6 h-6" />;
  return <Zap className="w-6 h-6" />;
}

function ServicesPage() {
  return (
    <div className="bg-white">
      <section className="bg-navy-deep text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-4">
            OUR <span className="text-primary">SERVICES</span>
          </h1>
          <p className="text-white/60 max-w-xl text-sm leading-relaxed">
            Comprehensive digital services tailored to your business needs. From web development to
            graphic design — delivered with precision and expertise.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="border border-gray-100 rounded-xl p-8 hover:shadow-lg transition-shadow bg-white group"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="icon-box">{getIcon(service.category, service.name)}</div>
                  <span className="text-primary font-display font-bold text-lg">
                    {service.startingPrice}
                  </span>
                </div>

                <h2 className="font-display font-bold text-navy text-2xl mb-3 group-hover:text-primary transition-colors">
                  {service.name}
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{service.description}</p>

                <div className="mb-8 space-y-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
                    Included
                  </h4>
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3 text-sm text-gray-700">
                      <Check className="w-4 h-4 text-primary shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>

                <Link to="/order" search={{ service: service.name }}>
                  <button className="w-full bg-navy-deep hover:bg-primary text-white font-bold py-3 rounded-md text-sm tracking-wide transition-colors flex items-center justify-center gap-2">
                    Request This Service <ArrowRight className="w-4 h-4" />
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 border-t border-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h3 className="section-heading text-2xl md:text-3xl mb-4">
            NOT SURE WHICH <span className="highlight">SERVICE</span> YOU NEED?
          </h3>
          <p className="text-gray-500 text-sm mb-8 max-w-md mx-auto">
            Contact Syed Abdulla directly and we'll figure out the perfect solution for your
            business.
          </p>
          <a href="tel:+919945485104">
            <button className="bg-primary hover:bg-primary/90 text-white font-bold px-8 py-3 rounded-md text-sm tracking-wide transition-colors">
              Call +91 9945485104
            </button>
          </a>
        </div>
      </section>
    </div>
  );
}
