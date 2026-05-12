"use client";

import { useWishlist } from "@/lib/wishlist-store";
import { useState } from "react";

type Props = {
  productId: number;
  size?: "sm" | "md";
  className?: string;
};

export function WishlistButton({ productId, size = "md", className = "" }: Props) {
  const { has, toggle } = useWishlist();
  const [burst, setBurst] = useState(false);
  const active = has(productId);
  const dim = size === "sm" ? 32 : 40;

  function click(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    toggle(productId);
    setBurst(true);
    setTimeout(() => setBurst(false), 400);
  }

  return (
    <button
      onClick={click}
      style={{ width: dim, height: dim }}
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={active}
      className={`relative inline-flex items-center justify-center rounded-full border-[1.5px] border-[color:var(--color-ink)] bg-[color:var(--color-surface)] hover:bg-[color:var(--color-lime)] transition ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        width={size === "sm" ? 14 : 18}
        height={size === "sm" ? 14 : 18}
        fill={active ? "#0a0a0f" : "none"}
        stroke="#0a0a0f"
        strokeWidth="2"
        className={burst ? "animate-[ping_0.4s_ease-out_1]" : ""}
        style={{ transition: "fill 0.2s ease" }}
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </button>
  );
}
