"use client";

import { useRef } from "react";
import { ProductCard } from "./ProductCard";

type Product = {
  id: number;
  slug: string;
  name: string;
  priceCents: number;
  color: string;
  category: string;
  images: string;
};

export function RelatedProducts({ products }: { products: Product[] }) {
  const scroller = useRef<HTMLDivElement>(null);

  if (products.length === 0) return null;

  function scrollBy(dir: -1 | 1) {
    if (!scroller.current) return;
    const w = scroller.current.clientWidth;
    scroller.current.scrollBy({ left: dir * w * 0.7, behavior: "smooth" });
  }

  return (
    <section className="border-t mt-16 pt-12">
      <div className="flex items-end justify-between flex-wrap gap-3 mb-8">
        <div>
          <span className="sticker">You might also like</span>
          <h2 className="font-display italic text-4xl md:text-5xl mt-3">More to carry.</h2>
        </div>
        <div className="hidden md:flex gap-2">
          <button
            onClick={() => scrollBy(-1)}
            aria-label="Scroll left"
            className="w-12 h-12 rounded-full border-[1.5px] border-[color:var(--color-ink)] hover:bg-[color:var(--color-ink)] hover:text-[color:var(--color-bg)] transition inline-flex items-center justify-center"
          >
            ←
          </button>
          <button
            onClick={() => scrollBy(1)}
            aria-label="Scroll right"
            className="w-12 h-12 rounded-full border-[1.5px] border-[color:var(--color-ink)] hover:bg-[color:var(--color-ink)] hover:text-[color:var(--color-bg)] transition inline-flex items-center justify-center"
          >
            →
          </button>
        </div>
      </div>

      <div
        ref={scroller}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-6 px-6 scrollbar-thin"
      >
        {products.map((p) => (
          <div key={p.id} className="snap-start shrink-0 w-[75%] sm:w-[45%] md:w-[31%]">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
}
