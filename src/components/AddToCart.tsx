"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-store";
import { Magnetic } from "./Magnetic";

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

export function AddToCart({ product, inStock }: Props) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const [qty, setQty] = useState(1);

  function handle() {
    add(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="inline-flex items-center gap-2 self-start border-[1.5px] border-[color:var(--color-ink)] rounded-full p-1">
        <button
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          className="w-8 h-8 rounded-full hover:bg-[color:var(--color-ink)] hover:text-[color:var(--color-bg)] transition inline-flex items-center justify-center"
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span className="w-8 text-center font-bold tabular-nums">{qty}</span>
        <button
          onClick={() => setQty((q) => q + 1)}
          className="w-8 h-8 rounded-full hover:bg-[color:var(--color-ink)] hover:text-[color:var(--color-bg)] transition inline-flex items-center justify-center"
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>

      <Magnetic strength={0.18}>
        <button
          onClick={handle}
          disabled={!inStock}
          className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed w-full justify-center text-lg py-4"
        >
          {!inStock ? "Sold out" : added ? "Added to cart ✓" : `Add ${qty > 1 ? `${qty} ` : ""}to cart`}
        </button>
      </Magnetic>
    </div>
  );
}
