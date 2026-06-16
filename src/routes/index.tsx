import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Code2,
  PenTool,
  Zap,
  Globe,
  ShoppingCart,
  Layers,
  Search,
  Check,
  Star,
} from "lucide-react";
import { SERVICES, PORTFOLIO, TESTIMONIALS, STATS, CLIENTS, BRAND } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Abd'i — Web & Design Studio | Custom websites & brand design" },
      {
        name: "description",
        content:
          "Custom web development, e-commerce, UI/UX, and brand design by Syed Abdulla. Agency-scale results from a one-person studio.",
      },
      { property: "og:title", content: "Abd'i — Web & Design Studio" },
      {
        property: "og:description",
        content: "Custom web development, e-commerce, UI/UX, and brand design by Syed Abdulla.",
      },
    ],
  }),
  component: Home,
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

function Home() {
  return (
    <div className="flex flex-col bg-white">
      {/* Hero */}
      <section className="relative bg-navy-deep text-white min-h-[85vh] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, hsl(16,82%,51%) 0%, transparent 50%), radial-gradient(circle at 80% 30%, hsl(142,71%,35%) 0%, transparent 40%)",
          }}
        />
        <div className="container mx-auto px-4 relative z-10 py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Accepting New Projects
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-extrabold leading-tight mb-6 whitespace-pre-line">
              {"WELCOME TO ABD'I\nWEB & DESIGN"}
            </h1>
            <p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-xl mb-10">
              The approach to each project is individual — we analyse your business and create
              digital solutions that truly work. No templates, no shortcuts.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/order">
                <button className="bg-primary hover:bg-primary/90 text-white font-bold px-8 py-3.5 rounded-md text-sm tracking-wide transition-colors">
                  Start a Project
                </button>
              </Link>
              <Link to="/portfolio">
                <button className="border-2 border-white/30 hover:border-primary text-white font-bold px-8 py-3.5 rounded-md text-sm tracking-wide transition-colors flex items-center gap-2">
                  View Work <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="section-heading text-3xl md:text-4xl mb-6 leading-tight">
                ABOUT SYED ABDULLA — THE CREATOR
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                I'm {BRAND.founder}, founder of {BRAND.name} — a one-person powerhouse studio
                delivering agency-scale results. I use modern frontend technologies to craft
                stunning interfaces and reliable backends to power them.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                When you work with {BRAND.name}, you work directly with the craftsman. Every line
                of code, every pixel, every interaction is personally built and refined by me.
              </p>
              <div className="space-y-2 mb-8">
                {[
                  "Custom web development",
                  "Graphic & brand design",
                  "E-commerce solutions",
                  "UI/UX design",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 text-gray-700 text-sm font-medium"
                  >
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
              <Link to="/services">
                <button className="border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold px-7 py-3 rounded-md text-sm transition-colors">
                  More About Services
                </button>
              </Link>
            </div>
            <div className="relative">
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-10 text-center shadow-sm">
                <div className="text-8xl font-display font-extrabold text-success leading-none mb-2">
                  5+
                </div>
                <div className="text-navy font-bold text-xl mb-1">Years Of Experience</div>
                <p className="text-gray-500 text-sm mt-3">
                  Our aim is always to help clients reach new heights of success in the online
                  marketplace.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-navy-deep py-14">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Completed Projects", value: STATS.completedProjects + 40 },
              { label: "Happy Clients", value: STATS.totalOrders + 30 },
              { label: "Active Projects", value: STATS.activeProjects },
              { label: "Pending Reviews", value: STATS.pendingReview },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="stat-number text-5xl md:text-6xl mb-2">{stat.value}</div>
                <div className="text-white/60 text-sm font-medium uppercase tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="section-heading text-3xl md:text-4xl mb-4">
              OUR <span className="highlight">SERVICES</span> YOU CHOOSE
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">
              Clients across industries recommend Abd'i as a reliable and creative digital partner.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="border border-gray-100 rounded-lg p-6 hover:shadow-md transition-shadow group bg-white"
              >
                <div className="icon-box mb-5">{getIcon(service.category, service.name)}</div>
                <h3 className="font-display font-bold text-navy text-lg mb-3">{service.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5 line-clamp-3">
                  {service.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-primary font-bold text-sm">{service.startingPrice}</span>
                  <Link
                    to="/order"
                    search={{ service: service.name }}
                    className="text-navy text-sm font-semibold hover:text-primary inline-flex items-center gap-1"
                  >
                    Order <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Terracotta E-Commerce */}
      <section className="terracotta-section py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-white font-display font-extrabold text-3xl md:text-4xl leading-tight mb-6">
                OUR E-COMMERCE
                <br />
                SERVICES YOU CHOOSE
              </h2>
              <p className="text-white/80 leading-relaxed mb-8 text-sm">
                Biggest brands recommend Abd'i as a reliable corporate website and e-commerce
                developer.
              </p>
              <Link to="/order" search={{ service: "E-Commerce Store" }}>
                <button className="bg-white text-primary hover:bg-gray-100 font-bold px-7 py-3 rounded-md text-sm transition-colors">
                  Start Your Store
                </button>
              </Link>
            </div>
            <div className="space-y-6">
              {[
                {
                  icon: <Globe className="w-5 h-5" />,
                  name: "WooCommerce",
                  desc: "We start from structuring information architecture and mapping out functionalities.",
                },
                {
                  icon: <ShoppingCart className="w-5 h-5" />,
                  name: "Custom E-Commerce",
                  desc: "Fully custom online stores built for speed, conversion, and scale.",
                },
                {
                  icon: <Code2 className="w-5 h-5" />,
                  name: "Landing Pages",
                  desc: "High-converting landing pages built to meet your sales goals.",
                },
              ].map((item) => (
                <div key={item.name} className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">{item.name}</h4>
                    <p className="text-white/70 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="section-heading text-3xl md:text-4xl mb-4">
              OUR <span className="highlight">PORTFOLIO</span> WORKS
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-sm">
              A curated selection of projects built for ambitious clients.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PORTFOLIO.slice(0, 6).map((item) => (
              <div
                key={item.id}
                className="bg-white border border-gray-100 rounded-lg overflow-hidden hover:shadow-md transition-shadow group"
              >
                <div className="aspect-[16/9] bg-gradient-to-br from-navy to-[hsl(225,40%,25%)] flex items-center justify-center relative">
                  <span className="text-white/20 font-display font-bold text-3xl uppercase tracking-widest">
                    ABD'I
                  </span>
                  <div className="absolute top-3 right-3 bg-primary text-white text-xs font-bold px-2 py-1 rounded">
                    {item.category}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-navy mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm line-clamp-2 mb-4">{item.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/portfolio">
              <button className="border-2 border-navy text-navy hover:bg-navy hover:text-white font-bold px-8 py-3 rounded-md text-sm transition-colors">
                View All Work
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="section-heading text-3xl md:text-4xl mb-4">
              OUR <span className="highlight">CLIENTS</span>
              <br />
              TRUSTED BY MORE THAN 500 USERS GLOBALLY
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-sm mt-4">
              Our aim is always to help our customers and clients reach new heights of success in
              the online marketplace.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {CLIENTS.map((client) => (
              <div
                key={client.name}
                className="border border-gray-200 rounded-lg p-6 flex flex-col items-center justify-center hover:border-primary hover:shadow-sm transition-all"
              >
                <div className="w-14 h-14 bg-navy-deep rounded-lg flex items-center justify-center mb-3">
                  <span className="text-white font-display font-extrabold text-lg">
                    {client.abbr}
                  </span>
                </div>
                <span className="text-gray-700 font-semibold text-sm text-center">
                  {client.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="section-heading text-3xl md:text-4xl mb-4">
              WHAT OUR <span className="highlight">CLIENTS SAY</span>
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-sm mt-4">
              Real words from clients who trusted us to build their online presence.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col"
              >
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < t.rating
                          ? "text-amber-400 fill-amber-400"
                          : "text-gray-200 fill-gray-200"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed flex-1">"{t.body}"</p>
                <div className="mt-5 pt-4 border-t border-gray-50 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="text-primary font-bold text-sm">{t.name[0]}</span>
                  </div>
                  <div>
                    <div className="font-semibold text-navy text-sm">{t.name}</div>
                    <div className="text-xs text-gray-400">
                      {[t.role, t.company].filter(Boolean).join(" · ")}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-5">
            READY TO GROW YOUR BUSINESS?
          </h2>
          <p className="text-white/80 max-w-xl mx-auto mb-10 text-sm leading-relaxed">
            Let's build something exceptional together. Commission Abd'i for your next project and
            get world-class results.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/order">
              <button className="bg-white text-primary hover:bg-gray-100 font-bold px-8 py-3.5 rounded-md text-sm tracking-wide transition-colors">
                Start Your Project
              </button>
            </Link>
            <a href={`tel:${BRAND.phone.replace(/\s/g, "")}`}>
              <button className="border-2 border-white/40 hover:border-white text-white font-bold px-8 py-3.5 rounded-md text-sm tracking-wide transition-colors">
                {BRAND.phone}
              </button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
