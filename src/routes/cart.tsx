import { createFileRoute, Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart";
import { Trash2 } from "lucide-react";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Inquiry Cart — Azeez Gems BB015" }] }),
  component: CartPage,
});

function CartPage() {
  const { items, remove, total, clear } = useCart();

  const waMessage = encodeURIComponent(
    `Hello Azeez Gems, I am interested in the following gemstones:\n\n${items.map(
      (i) => `• ${i.name} — $${i.price.toLocaleString()} x${i.quantity}`,
    ).join("\n")}\n\nTotal: $${total.toLocaleString()}\n\nPlease share availability and shipping details.`,
  );

  return (
    <div className="container-luxe py-16">
      <div className="text-center mb-12">
        <div className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Your Selection</div>
        <h1 className="font-display text-5xl">Inquiry Cart</h1>
        <p className="mt-3 text-muted-foreground text-sm">All sales finalised by personal WhatsApp inquiry with our director.</p>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-muted-foreground mb-6">Your cart is empty.</p>
          <Link to="/shop" className="inline-flex px-6 h-11 items-center rounded-full bg-primary text-primary-foreground">Browse Collection</Link>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-4">
          {items.map((i) => (
            <div key={i.slug} className="flex items-center gap-4 p-4 rounded-lg border border-border/60 bg-card/40">
              {i.image && <img src={i.image} alt={i.name} className="w-20 h-20 rounded object-cover" />}
              <div className="flex-1">
                <div className="font-display text-lg">{i.name}</div>
                <div className="text-sm text-muted-foreground">Qty {i.quantity} · ${i.price.toLocaleString()}</div>
              </div>
              <button onClick={() => remove(i.slug)} className="p-2 text-muted-foreground hover:text-destructive"><Trash2 className="w-4 h-4" /></button>
            </div>
          ))}
          <div className="flex justify-between items-center pt-6 border-t border-border/60">
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Indicative total</div>
              <div className="font-display text-3xl text-gradient-gold">${total.toLocaleString()}</div>
            </div>
            <div className="flex gap-3">
              <button onClick={clear} className="px-5 h-11 rounded-full border border-border text-sm hover:border-destructive hover:text-destructive">Clear</button>
              <a href={`https://wa.me/66956622942?text=${waMessage}`} target="_blank" rel="noreferrer" className="px-6 h-11 inline-flex items-center rounded-full bg-gradient-to-r from-[var(--gold-soft)] to-[var(--gold)] text-primary-foreground font-medium glow-gold">
                Inquire via WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
