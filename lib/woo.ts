import "server-only";

export const wooUrl = process.env.WOO_URL?.replace(/\/$/, "");

/** Calls the WooCommerce Store API. Runs on the server only. */
export async function store(path: string, init?: RequestInit) {
  const res = await fetch(`${wooUrl}/wp-json/wc/store/v1${path}`, init);
  if (!res.ok) throw new Error(`Store API ${res.status} on ${path}`);
  return res;
}

export const toMoney = (value: string, p: { currency_minor_unit: number; currency_code: string }) => ({
  amount: Number(value) / 10 ** p.currency_minor_unit,
  currency: p.currency_code,
});

const entities: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', nbsp: " " };

/** Store API strings can hold HTML; the storefront renders plain text only. */
export const plainText = (html: string) =>
  html
    .replace(/<[^>]*>/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&(amp|lt|gt|quot|nbsp);/g, (_, n) => entities[n])
    .replace(/\s+/g, " ")
    .trim();
