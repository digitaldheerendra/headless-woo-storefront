import type { Metadata } from "next";
import Link from "next/link";
import { getCart } from "@/lib/cart";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Headless Store", template: "%s | Headless Store" },
  description: "A Next.js storefront for WooCommerce.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { count } = await getCart().catch(() => ({ count: 0 }));
  return (
    <html lang="en">
      <body>
        <header>
          <Link href="/" className="brand">Headless Store</Link>
          <Link href="/cart">Cart ({count})</Link>
        </header>
        <main>{children}</main>
        <footer>Demo storefront. No real orders or payments.</footer>
      </body>
    </html>
  );
}
