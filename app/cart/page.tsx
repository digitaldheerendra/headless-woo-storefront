import type { Metadata } from "next";
import Link from "next/link";
import { removeFromCart } from "@/app/actions";
import { getCart } from "@/lib/cart";
import { formatMoney } from "@/lib/types";

export const metadata: Metadata = { title: "Cart", robots: { index: false } };

export default async function CartPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const cart = await getCart();

  return (
    <>
      <h1>Your cart</h1>
      {error && <p role="alert">The cart could not be updated. Please try again.</p>}
      {cart.lines.length === 0 ? (
        <p>Your cart is empty. <Link href="/">Browse products</Link></p>
      ) : (
        <>
          <ul className="lines">
            {cart.lines.map((line) => (
              <li key={line.key}>
                <span>{line.name} × {line.quantity}</span>
                <strong>{formatMoney(line.total)}</strong>
                <form action={removeFromCart}>
                  <input type="hidden" name="key" value={line.key} />
                  <button aria-label={`Remove ${line.name}`}>Remove</button>
                </form>
              </li>
            ))}
          </ul>
          <p className="price">Total: {formatMoney(cart.total)}</p>
        </>
      )}
    </>
  );
}
