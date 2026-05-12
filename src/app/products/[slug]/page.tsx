import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductBySlug } from "@/lib/products";
import { prisma } from "@/lib/prisma";
import { formatPrice, parseImages } from "@/lib/utils";
import { AddToCart } from "@/components/AddToCart";
import { ProductGallery } from "@/components/ProductGallery";
import { Reviews } from "@/components/Reviews";
import { RelatedProducts } from "@/components/RelatedProducts";
import { StickyAddToCart } from "@/components/StickyAddToCart";
import { WishlistButton } from "@/components/WishlistButton";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();

  const related = await prisma.product.findMany({
    where: { category: product.category, NOT: { id: product.id } },
    take: 6,
  });

  const images = parseImages(product.images);
  const cartItem = {
    id: product.id,
    slug: product.slug,
    name: product.name,
    priceCents: product.priceCents,
    color: product.color,
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 pb-24">
      <nav className="text-xs uppercase tracking-widest mb-6 text-[color:var(--color-ink-muted)]">
        <Link href="/" className="hover:underline">Home</Link>
        {" · "}
        <Link href="/products" className="hover:underline">Shop</Link>
        {" · "}
        <span>{product.category}</span>
      </nav>

      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 items-start">
        <ProductGallery images={images} color={product.color} name={product.name} />

        <div className="lg:sticky lg:top-28">
          <div className="flex items-start justify-between gap-3 mb-4">
            <div>
              <span className="text-xs uppercase tracking-widest opacity-70">{product.category}</span>
              <h1 className="font-display italic text-5xl md:text-6xl mt-2 leading-tight">{product.name}</h1>
            </div>
            <WishlistButton productId={product.id} />
          </div>

          <div className="flex items-baseline gap-3 mt-6">
            <span className="text-3xl font-bold">{formatPrice(product.priceCents)}</span>
            <span className="text-sm text-[color:var(--color-ink-muted)]">
              {product.stock > 0 ? `${product.stock} in stock` : "Sold out"}
            </span>
          </div>

          <div className="mt-5">
            <span className="text-xs uppercase tracking-widest mb-2 block opacity-70">Color</span>
            <div className="flex items-center gap-3">
              <span
                className="inline-block w-10 h-10 rounded-full border-[1.5px] border-[color:var(--color-ink)]"
                style={{ background: product.color }}
              />
              <span className="text-sm font-medium">{product.color.toUpperCase()}</span>
            </div>
          </div>

          <p className="mt-6 leading-relaxed text-[color:var(--color-ink-muted)]">
            {product.description}
          </p>

          <div className="mt-8">
            <AddToCart product={cartItem} inStock={product.stock > 0} />
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-4 text-sm">
            <li className="card p-4 hover:!translate-y-0 hover:!shadow-none">
              <strong>Free shipping</strong>
              <p className="text-[color:var(--color-ink-muted)] text-xs">Orders over $100</p>
            </li>
            <li className="card p-4 hover:!translate-y-0 hover:!shadow-none">
              <strong>60-day returns</strong>
              <p className="text-[color:var(--color-ink-muted)] text-xs">Easy, no fuss</p>
            </li>
            <li className="card p-4 hover:!translate-y-0 hover:!shadow-none">
              <strong>Lifetime repair</strong>
              <p className="text-[color:var(--color-ink-muted)] text-xs">Hardware swap-out</p>
            </li>
            <li className="card p-4 hover:!translate-y-0 hover:!shadow-none">
              <strong>Carbon neutral</strong>
              <p className="text-[color:var(--color-ink-muted)] text-xs">Verified shipments</p>
            </li>
          </ul>

          <details className="mt-8 card p-5 hover:!translate-y-0 hover:!shadow-none group">
            <summary className="font-bold cursor-pointer list-none flex items-center justify-between">
              <span>Details & care</span>
              <span className="transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="mt-3 text-sm text-[color:var(--color-ink-muted)] space-y-2">
              <p>Materials: 100% vegan-treated canvas, recycled nylon lining, brass hardware.</p>
              <p>Care: Spot clean only. Stuff with paper when storing to hold its shape.</p>
              <p>Repair: Hardware replacement covered for life. Email care@maysha.bags.</p>
            </div>
          </details>
        </div>
      </div>

      <Reviews productSlug={product.slug} color={product.color} />
      <RelatedProducts products={related} />

      <StickyAddToCart product={cartItem} inStock={product.stock > 0} />
    </div>
  );
}
