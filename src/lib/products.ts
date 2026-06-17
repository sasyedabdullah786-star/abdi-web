export type Product = {
  id?: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  currency?: string;
  carat: number;
  origin: string;
  color: string;
  shape: string;
  dimensions: string;
  certification: string;
  treatment: string;
  availability: "In Stock" | "Reserved" | "Sold";
  image: string;
  description: string;
  featured?: boolean;
};

export type ProductRow = {
  id?: string;
  slug: string;
  name: string;
  price: number | string;
  currency?: string | null;
  carat?: number | string | null;
  origin?: string | null;
  color?: string | null;
  shape?: string | null;
  dimensions?: string | null;
  certification?: string | null;
  treatment?: string | null;
  availability?: string | null;
  image_url?: string | null;
  description?: string | null;
  featured?: boolean | null;
  categories?: { name: string } | null;
};

export function productFromRow(row: ProductRow): Product {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.categories?.name ?? "Gemstone",
    price: Number(row.price ?? 0),
    currency: row.currency ?? "USD",
    carat: Number(row.carat ?? 0),
    origin: row.origin ?? "",
    color: row.color ?? "",
    shape: row.shape ?? "",
    dimensions: row.dimensions ?? "",
    certification: row.certification ?? "",
    treatment: row.treatment ?? "",
    availability: (row.availability as Product["availability"]) ?? "In Stock",
    image: row.image_url ?? "",
    description: row.description ?? "",
    featured: !!row.featured,
  };
}
