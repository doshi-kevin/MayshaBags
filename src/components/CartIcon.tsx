"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCartCount } from "@/lib/cart-store";

export function CartIcon() {
  const count = useCartCount();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <Link
      href="/cart"
      className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border-[1.5px] border-[color:var(--color-ink)] hover:bg-[color:var(--color-ink)] hover:text-[color:var(--color-bg)] transition"
      aria-label="Cart"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
      {mounted && count > 0 && (
        <span className="absolute -top-1 -right-1 bg-[color:var(--color-lime)] text-[color:var(--color-ink)] text-[10px] font-bold rounded-full min-w-[18px] h-[18px] inline-flex items-center justify-center px-1 border-[1.5px] border-[color:var(--color-ink)]">
          {count}
        </span>
      )}
    </Link>
  );
}
