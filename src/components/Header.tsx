"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CartIcon } from "./CartIcon";
import { useWishlistCount } from "@/lib/wishlist-store";

export function Header() {
  const wishCount = useWishlistCount();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md bg-[color:var(--color-bg)]/85 border-b shadow-[0_1px_0_0_var(--color-ink)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl flex items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-display italic tracking-tight">
          maysha
        </Link>

        <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
          <li><Link href="/" className="hover:opacity-60 transition-opacity">Home</Link></li>
          <li><Link href="/products" className="hover:opacity-60 transition-opacity">Shop</Link></li>
          <li><Link href="/wishlist" className="hover:opacity-60 transition-opacity">Wishlist</Link></li>
          <li><Link href="/admin" className="hover:opacity-60 transition-opacity">Admin</Link></li>
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border-[1.5px] border-[color:var(--color-ink)] hover:bg-[color:var(--color-ink)] hover:text-[color:var(--color-bg)] transition"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            {mounted && wishCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[color:var(--color-lime)] text-[color:var(--color-ink)] text-[10px] font-bold rounded-full min-w-[18px] h-[18px] inline-flex items-center justify-center px-1 border-[1.5px] border-[color:var(--color-ink)]">
                {wishCount}
              </span>
            )}
          </Link>
          <CartIcon />
        </div>
      </nav>
    </header>
  );
}
