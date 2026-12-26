import type { Metadata } from "next";
import Link from "next/link";
import { getCart } from "@/lib/cart";
import { Familjen_Grotesk } from "next/font/google";
import "./globals.css";

const font = Familjen_Grotesk({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Daybook Goods", template: "%s | Daybook Goods" },
  description: "A Next.js storefront for WooCommerce.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { count } = await getCart().catch(() => ({ count: 0 }));
  return (
    <html lang="en" className={font.className}>
      <body>
        <header>
          <Link href="/" className="brand">Daybook</Link>
          <Link href="/cart" className="cart">Cart <span>{count}</span></Link>
        </header>
        <main>{children}</main>
        <footer>Demo storefront. No real orders or payments.</footer>
      </body>
    </html>
  );
}
