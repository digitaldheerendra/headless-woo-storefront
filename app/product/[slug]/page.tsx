import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { addToCart } from "@/app/actions";
import { getProduct } from "@/lib/catalog";
import { formatMoney } from "@/lib/types";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  return product ? { title: product.name, description: product.summary } : {};
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.summary,
    offers: {
      "@type": "Offer",
      price: product.price.amount,
      priceCurrency: product.price.currency,
      availability: `https://schema.org/${product.available ? "InStock" : "OutOfStock"}`,
    },
  };

  return (
    <article className="product">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <img src={product.image} alt={product.name} width={400} height={400} />
      <div>
        <p>{product.category.name}</p>
        <h1>{product.name}</h1>
        <p className="price">{formatMoney(product.price)}</p>
        <p>{product.summary}</p>
        <form action={addToCart}>
          <input type="hidden" name="id" value={product.id} />
          <button disabled={!product.available}>{product.available ? "Add to cart" : "Unavailable"}</button>
        </form>
      </div>
    </article>
  );
}
