import { Link } from "@tanstack/react-router";
import type { Product } from "@/lib/products";
import { ShieldCheck, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import { useLocale } from "@/lib/locale";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const { formatPrice } = useLocale();
  return (
    <div className="group block">
      <Link to="/products/$slug" params={{ slug: product.slug }} className="block">
        <div className="relative aspect-square overflow-hidden rounded-lg bg-card border border-border/60 glow-card">
          <img src={product.image} alt={product.name} loading="lazy"
            className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-background/70 backdrop-blur text-[10px] uppercase tracking-wider text-primary border border-primary/30">
            <ShieldCheck className="w-3 h-3" /> Certified
          </div>
          {product.availability === "Sold" && (
            <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-destructive/80 text-[10px] uppercase tracking-wider">Sold</div>
          )}
          {product.availability === "Reserved" && (
            <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-accent/80 text-[10px] uppercase tracking-wider">Reserved</div>
          )}
        </div>
        <div className="mt-4 px-1">
          <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{product.origin}</div>
          <h3 className="font-display text-xl mt-1 group-hover:text-primary transition-colors">{product.name}</h3>
          <div className="mt-2 flex items-baseline justify-between">
            <div className="text-sm text-muted-foreground">{product.carat} ct · {product.shape}</div>
            <div className="font-display text-lg text-gradient-gold">{formatPrice(product.price, product.currency)}</div>
          </div>
        </div>
      </Link>
      {product.availability === "In Stock" && (
        <button onClick={() => add({ slug: product.slug, name: product.name, price: product.price, currency: product.currency, image: product.image })}
          className="mt-3 w-full inline-flex items-center justify-center gap-2 h-10 rounded-full border border-border hover:border-primary hover:text-primary text-sm transition">
          <ShoppingBag className="w-4 h-4" /> Add to Inquiry
        </button>
      )}
    </div>
  );
}
