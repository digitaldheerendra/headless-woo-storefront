import Link from "next/link";
import { getProducts } from "@/lib/catalog";
import { formatMoney } from "@/lib/types";

export default async function Home({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const all = await getProducts();
  const categories = [...new Map(all.map((p) => [p.category.slug, p.category.name]))];
  const products = category ? all.filter((p) => p.category.slug === category) : all;

  return (
    <>
      <h1>Products</h1>
      <nav aria-label="Categories">
        <Link href="/" aria-current={category ? undefined : "page"}>All</Link>
        {categories.map(([slug, name]) => (
          <Link key={slug} href={`/?category=${slug}`} aria-current={category === slug ? "page" : undefined}>
            {name}
          </Link>
        ))}
      </nav>
      {products.length === 0 && <p>No products in this category.</p>}
      <ul className="grid">
        {products.map((p) => (
          <li key={p.id}>
            <Link href={`/product/${p.slug}`}>
              <img src={p.image} alt="" width={400} height={400} />
              <span>{p.name}</span>
              <strong>{formatMoney(p.price)}</strong>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
