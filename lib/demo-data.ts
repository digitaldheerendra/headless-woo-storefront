import type { Product } from "./types";

const item = (id: number, slug: string, name: string, price: number, category: string, summary: string): Product => ({
  id,
  slug,
  name,
  summary,
  price: { amount: price, currency: "INR" },
  image: `/products/${slug}.svg`,
  category: { slug: category.toLowerCase(), name: category },
  available: true,
});

export const demoProducts: Product[] = [
  item(1, "canvas-tote", "Canvas Tote", 499, "Bags", "A heavy cotton tote for daily errands."),
  item(2, "travel-backpack", "Travel Backpack", 2199, "Bags", "A carry-on sized pack with a laptop sleeve."),
  item(3, "ceramic-mug", "Ceramic Mug", 349, "Home", "A 350 ml glazed mug, safe for the dishwasher."),
  item(4, "desk-lamp", "Desk Lamp", 1299, "Home", "A dimmable lamp with a weighted base."),
  item(5, "dotted-notebook", "Dotted Notebook", 249, "Stationery", "160 dotted pages that lie flat."),
  item(6, "gel-pen-set", "Gel Pen Set", 199, "Stationery", "Six quick-drying pens in assorted colours."),
];
