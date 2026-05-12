"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useWishlist } from "@/lib/wishlist-store";
import { ProductCard } from "@/components/ProductCard";

type Product = {
  id: number;
  slug: string;
  name: string;
  priceCents: number;
  color: string;
  category: string;
  images: string;
};

export default function WishlistPage() {
  const { ids } = useWishlist();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (ids.length === 0) {
      setProducts([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    fetch(`/api/products?ids=${ids.join(",")}`)
      .then((r) => r.json())
      .then((data) => {
        setProducts(data.products || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [ids]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-12">
        <span className="sticker">Wishlist</span>
        <h1 className="font-display italic text-5xl md:text-7xl mt-3">Your saves.</h1>
        <p className="mt-3 text-[color:var(--color-ink-muted)]">
          {ids.length} saved {ids.length === 1 ? "piece" : "pieces"}
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="card aspect-[4/5] animate-pulse bg-[color:var(--color-surface)] hover:!translate-y-0 hover:!shadow-none" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="card p-16 text-center hover:!translate-y-0 hover:!shadow-none">
          <p className="font-display italic text-3xl mb-2">Nothing saved yet.</p>
          <p className="text-[color:var(--color-ink-muted)] mb-6">
            Tap the heart on any product to save it for later.
          </p>
          <Link href="/products" className="btn-primary">
            Browse catalog →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
