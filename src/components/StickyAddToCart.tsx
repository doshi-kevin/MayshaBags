"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart-store";
import { formatPrice } from "@/lib/utils";

type Props = {
  product: {
    id: number;
    slug: string;
    name: string;
    priceCents: number;
    color: string;
  };
  inStock: boolean;
};

export function StickyAddToCart({ product, inStock }: Props) {
  const { add } = useCart();
  const [show, setShow] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sentinel.current) return;
    const obs = new IntersectionObserver(([e]) => setShow(!e.isIntersecting), {
      threshold: 0,
      rootMargin: "0px 0px -100px 0px",
    });
    obs.observe(sentinel.current);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <div ref={sentinel} aria-hidden className="h-0 w-0" />
      <div
        className={`fixed bottom-0 inset-x-0 z-40 md:hidden transition-transform duration-300 ${
          show ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="mx-3 mb-3 bg-[color:var(--color-surface)] border-[1.5px] border-[color:var(--color-ink)] rounded-2xl p-3 shadow-[6px_6px_0_0_var(--color-ink)] flex items-center gap-3">
          <span
            className="w-12 h-12 rounded-xl border-[1.5px] border-[color:var(--color-ink)] shrink-0"
            style={{ background: product.color }}
          />
          <div className="flex-1 min-w-0">
            <div className="font-bold truncate">{product.name}</div>
            <div className="text-sm">{formatPrice(product.priceCents)}</div>
          </div>
          <button
            onClick={() => add(product, 1)}
            disabled={!inStock}
            className="btn-primary disabled:opacity-40"
          >
            {inStock ? "Add" : "Sold out"}
          </button>
        </div>
      </div>
    </>
  );
}
