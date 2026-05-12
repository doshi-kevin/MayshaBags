"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ProductCard } from "./ProductCard";
import { QuickViewModal, type QuickViewProduct } from "./QuickViewModal";

type Product = {
  id: number;
  slug: string;
  name: string;
  description: string;
  priceCents: number;
  color: string;
  category: string;
  images: string;
  stock: number;
};

type Sort = "newest" | "price-asc" | "price-desc" | "name";

export function Catalog({ products }: { products: Product[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");
  const [sort, setSort] = useState<Sort>("newest");
  const [quick, setQuick] = useState<QuickViewProduct | null>(null);

  const cats = useMemo(() => {
    const s = new Set<string>();
    products.forEach((p) => s.add(p.category));
    return ["All", ...Array.from(s)];
  }, [products]);

  const filtered = useMemo(() => {
    let list = products.slice();
    const Q = q.trim().toLowerCase();
    if (Q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(Q) ||
          p.description.toLowerCase().includes(Q) ||
          p.category.toLowerCase().includes(Q),
      );
    }
    if (cat !== "All") list = list.filter((p) => p.category === cat);
    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.priceCents - b.priceCents);
        break;
      case "price-desc":
        list.sort((a, b) => b.priceCents - a.priceCents);
        break;
      case "name":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }
    return list;
  }, [products, q, cat, sort]);

  return (
    <>
      <div className="card p-5 mb-8 hover:!translate-y-0 hover:!shadow-none">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 opacity-60">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search bags…"
              className="w-full pl-10 pr-4 py-3 rounded-full border-[1.5px] border-[color:var(--color-ink)] bg-transparent"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="px-4 py-3 rounded-full border-[1.5px] border-[color:var(--color-ink)] bg-transparent font-medium"
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price ↑</option>
            <option value="price-desc">Price ↓</option>
            <option value="name">Name A–Z</option>
          </select>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-full border-[1.5px] border-[color:var(--color-ink)] text-sm font-medium transition ${
                cat === c
                  ? "bg-[color:var(--color-ink)] text-[color:var(--color-bg)]"
                  : "bg-transparent hover:bg-[color:var(--color-ink)] hover:text-[color:var(--color-bg)]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4 text-sm text-[color:var(--color-ink-muted)]">
        {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
        {q && ` matching "${q}"`}
        {cat !== "All" && ` in ${cat}`}
      </div>

      {filtered.length === 0 ? (
        <div className="card p-16 text-center hover:!translate-y-0 hover:!shadow-none">
          <p className="font-display italic text-3xl mb-2">Nothing matches.</p>
          <p className="text-[color:var(--color-ink-muted)]">Try a different search.</p>
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <ProductCard product={p} onQuickView={() => setQuick(p)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <QuickViewModal product={quick} onClose={() => setQuick(null)} />
    </>
  );
}
