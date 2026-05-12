import { Catalog } from "@/components/Catalog";
import { getAllProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const products = await getAllProducts();

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-12 flex items-end justify-between flex-wrap gap-6">
        <div>
          <span className="sticker">Catalog</span>
          <h1 className="font-display italic text-5xl md:text-7xl mt-4">All bags.</h1>
          <p className="mt-3 text-[color:var(--color-ink-muted)]">
            Free shipping over $100 · 60-day returns
          </p>
        </div>
      </div>

      <Catalog products={products} />
    </div>
  );
}
