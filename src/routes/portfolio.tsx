import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PORTFOLIO } from "@/lib/site-data";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Abd'i Web & Design Studio" },
      {
        name: "description",
        content:
          "A curated selection of digital products, platforms, and brand identities crafted for ambitious clients.",
      },
      { property: "og:title", content: "Portfolio — Abd'i Web & Design Studio" },
      {
        property: "og:description",
        content: "Digital products, platforms, and brand identities by Abd'i.",
      },
    ],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <div className="bg-white">
      <section className="bg-navy-deep text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-4">
            OUR <span className="text-primary">PORTFOLIO</span>
          </h1>
          <p className="text-white/60 max-w-xl text-sm leading-relaxed">
            A curated selection of digital products, platforms, and brand identities crafted for
            ambitious clients.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PORTFOLIO.map((item) => (
              <div
                key={item.id}
                className="group cursor-pointer border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg transition-shadow bg-white"
              >
                <div className="aspect-[16/9] bg-gradient-to-br from-navy-deep to-[hsl(225,40%,28%)] flex items-center justify-center relative overflow-hidden">
                  <span className="text-white/15 font-display font-extrabold text-4xl uppercase tracking-widest">
                    ABD'I
                  </span>
                  <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white font-bold text-sm border border-white/50 px-5 py-2 rounded-md flex items-center gap-2">
                      View Project <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 bg-primary text-white text-xs font-bold px-2.5 py-1 rounded">
                    {item.category}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-navy text-lg mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-gray-100 text-gray-600 px-2.5 py-0.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary py-16 text-white text-center">
        <h3 className="font-display font-extrabold text-2xl md:text-3xl mb-4">
          READY TO BE OUR NEXT SUCCESS STORY?
        </h3>
        <p className="text-white/80 text-sm mb-8 max-w-md mx-auto">
          Let's discuss your project and create something extraordinary together.
        </p>
        <Link to="/order">
          <button className="bg-white text-primary hover:bg-gray-100 font-bold px-8 py-3 rounded-md text-sm tracking-wide transition-colors">
            Commission Your Project
          </button>
        </Link>
      </section>
    </div>
  );
}
