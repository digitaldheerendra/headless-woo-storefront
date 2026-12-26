import "server-only";
import { demoProducts } from "./demo-data";
import type { Product } from "./types";
import { plainText, store, toMoney, wooUrl } from "./woo";

type WooProduct = {
  id: number;
  slug: string;
  name: string;
  type: string;
  short_description: string;
  prices: { price: string; currency_minor_unit: number; currency_code: string };
  images: { src: string }[];
  categories: { slug: string; name: string }[];
  is_in_stock: boolean;
  is_purchasable: boolean;
};

const fromWoo = (p: WooProduct): Product => ({
  id: p.id,
  slug: p.slug,
  name: plainText(p.name),
  summary: plainText(p.short_description),
  price: toMoney(p.prices.price, p.prices),
  image: p.images[0]?.src ?? "/products/placeholder.svg",
  category: {
    slug: p.categories[0]?.slug ?? "other",
    name: plainText(p.categories[0]?.name ?? "Other"),
  },
  // Products with options need a variation picker, which this demo does not include.
  available: p.is_in_stock && p.is_purchasable && p.type === "simple",
});

async function fetchProducts(query: string) {
  const res = await store(`/products?${query}`, { next: { revalidate: 60 } });
  return ((await res.json()) as WooProduct[]).map(fromWoo);
}

export async function getProducts(): Promise<Product[]> {
  return wooUrl ? fetchProducts("per_page=48") : demoProducts;
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  if (!wooUrl) return demoProducts.find((p) => p.slug === slug);
  return (await fetchProducts(`slug=${encodeURIComponent(slug)}`))[0];
}
