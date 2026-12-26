import "server-only";
import { cookies } from "next/headers";
import { demoProducts } from "./demo-data";
import type { Cart } from "./types";
import { plainText, store, toMoney, wooUrl } from "./woo";

const DEMO_COOKIE = "demo_cart";
const TOKEN_COOKIE = "woo_cart_token";
const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: 60 * 60 * 24 * 2,
} as const;

const empty: Cart = { lines: [], total: { amount: 0, currency: "INR" }, count: 0 };

/* Demo mode: the cookie holds only ids and quantities. Prices are always read on the server. */
async function readDemo(): Promise<Record<string, number>> {
  try {
    return JSON.parse((await cookies()).get(DEMO_COOKIE)?.value ?? "{}");
  } catch {
    return {};
  }
}

function demoCart(items: Record<string, number>): Cart {
  const lines = Object.entries(items).flatMap(([id, quantity]) => {
    const p = demoProducts.find((x) => String(x.id) === id);
    if (!p || !Number.isInteger(quantity) || quantity < 1) return [];
    const total = { amount: p.price.amount * quantity, currency: p.price.currency };
    return [{ key: id, name: p.name, quantity, total }];
  });
  return {
    lines,
    total: { amount: lines.reduce((sum, l) => sum + l.total.amount, 0), currency: "INR" },
    count: lines.reduce((sum, l) => sum + l.quantity, 0),
  };
}

/* Live mode: WooCommerce owns the cart and every total. */
type WooTotals = { currency_minor_unit: number; currency_code: string };
type WooCart = {
  items: { key: string; name: string; quantity: number; totals: WooTotals & { line_total: string } }[];
  totals: WooTotals & { total_price: string };
  items_count: number;
};

const fromWoo = (c: WooCart): Cart => ({
  lines: c.items.map((i) => ({
    key: i.key,
    name: plainText(i.name),
    quantity: i.quantity,
    total: toMoney(i.totals.line_total, i.totals),
  })),
  total: toMoney(c.totals.total_price, c.totals),
  count: c.items_count,
});

async function wooRequest(path: string, body?: object) {
  const jar = await cookies();
  const token = jar.get(TOKEN_COOKIE)?.value;
  const res = await store(path, {
    method: body ? "POST" : "GET",
    cache: "no-store",
    headers: { "Content-Type": "application/json", ...(token && { "Cart-Token": token }) },
    body: body && JSON.stringify(body),
  });
  const next = res.headers.get("cart-token");
  // Cookies can only be written from a Server Action, which is where every POST starts.
  if (body && next) jar.set(TOKEN_COOKIE, next, cookieOptions);
  return res;
}

export async function getCart(): Promise<Cart> {
  if (!wooUrl) return demoCart(await readDemo());
  if (!(await cookies()).has(TOKEN_COOKIE)) return empty;
  return fromWoo(await (await wooRequest("/cart")).json());
}

export async function addItem(id: number) {
  if (wooUrl) return void (await wooRequest("/cart/add-item", { id, quantity: 1 }));
  const items = await readDemo();
  if (!demoProducts.some((p) => p.id === id)) throw new Error("Unknown product");
  items[id] = Math.min((items[id] ?? 0) + 1, 99);
  (await cookies()).set(DEMO_COOKIE, JSON.stringify(items), cookieOptions);
}

export async function removeItem(key: string) {
  if (wooUrl) return void (await wooRequest("/cart/remove-item", { key }));
  const items = await readDemo();
  delete items[key];
  (await cookies()).set(DEMO_COOKIE, JSON.stringify(items), cookieOptions);
}
