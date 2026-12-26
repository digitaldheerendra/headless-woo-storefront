export type Money = { amount: number; currency: string };

export type Product = {
  id: number;
  slug: string;
  name: string;
  summary: string;
  price: Money;
  image: string;
  category: { slug: string; name: string };
  available: boolean;
};

export type CartLine = { key: string; name: string; quantity: number; total: Money };
export type Cart = { lines: CartLine[]; total: Money; count: number };

export const formatMoney = ({ amount, currency }: Money) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency }).format(amount);
