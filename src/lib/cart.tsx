import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type CartItem = {
  slug: string;
  name: string;
  price: number;
  currency?: string | null;
  image?: string;
  quantity: number;
};

type CartCtx = {
  items: CartItem[];
  add: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
  total: number;
  count: number;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "azeez-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    try {
      const raw = typeof window !== "undefined" ? localStorage.getItem(KEY) : null;
      if (raw) setItems(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  const value: CartCtx = {
    items,
    add(item, qty = 1) {
      setItems((prev) => {
        const e = prev.find((p) => p.slug === item.slug);
        if (e) return prev.map((p) => p.slug === item.slug ? { ...p, quantity: p.quantity + qty } : p);
        return [...prev, { ...item, quantity: qty }];
      });
    },
    remove(slug) { setItems((p) => p.filter((i) => i.slug !== slug)); },
    clear() { setItems([]); },
    get total() { return items.reduce((s, i) => s + i.price * i.quantity, 0); },
    get count() { return items.reduce((s, i) => s + i.quantity, 0); },
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useCart must be inside CartProvider");
  return v;
}
