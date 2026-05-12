"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { formatPrice, parseImages } from "@/lib/utils";
import { useCart } from "@/lib/cart-store";
import { WishlistButton } from "./WishlistButton";

export type QuickViewProduct = {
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

type Props = {
  product: QuickViewProduct | null;
  onClose: () => void;
};

export function QuickViewModal({ product, onClose }: Props) {
  const { add } = useCart();

  useEffect(() => {
    if (!product) return;
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", key);
      document.body.style.overflow = "";
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 30, scale: 0.97, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 20, scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
            className="card w-full max-w-4xl bg-[color:var(--color-surface)] grid md:grid-cols-2 overflow-hidden hover:!translate-y-0 hover:!shadow-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="relative aspect-[4/5] md:aspect-auto flex items-center justify-center overflow-hidden"
              style={{ background: product.color }}
            >
              <QVImage src={parseImages(product.images)[0]} alt={product.name} color={product.color} />
              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[color:var(--color-surface)] border-[1.5px] border-[color:var(--color-ink)] inline-flex items-center justify-center hover:bg-[color:var(--color-ink)] hover:text-[color:var(--color-bg)] transition z-10"
              >
                ×
              </button>
            </div>

            <div className="p-6 sm:p-8 flex flex-col">
              <span className="text-xs uppercase tracking-widest opacity-70">{product.category}</span>
              <h2 className="font-display italic text-4xl md:text-5xl mt-2 leading-tight">
                {product.name}
              </h2>
              <div className="mt-3 flex items-baseline gap-3">
                <span className="text-2xl font-bold">{formatPrice(product.priceCents)}</span>
                <span className="text-sm text-[color:var(--color-ink-muted)]">
                  {product.stock > 0 ? `${product.stock} in stock` : "Sold out"}
                </span>
              </div>
              <p className="mt-4 text-[color:var(--color-ink-muted)] leading-relaxed line-clamp-5">
                {product.description}
              </p>

              <div className="mt-auto pt-6 flex flex-wrap gap-3 items-center">
                <button
                  onClick={() => {
                    add(
                      {
                        id: product.id,
                        slug: product.slug,
                        name: product.name,
                        priceCents: product.priceCents,
                        color: product.color,
                      },
                      1,
                    );
                    onClose();
                  }}
                  disabled={product.stock <= 0}
                  className="btn-primary disabled:opacity-40"
                >
                  Add to cart
                </button>
                <Link href={`/products/${product.slug}`} className="btn-outline" onClick={onClose}>
                  View details
                </Link>
                <WishlistButton productId={product.id} />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function QVImage({ src, alt, color }: { src?: string; alt: string; color: string }) {
  if (!src) return <BagFallback color={color} />;
  return (
    <img
      src={src}
      alt={alt}
      className="absolute inset-0 w-full h-full object-cover"
      onError={(e) => {
        (e.currentTarget as HTMLImageElement).style.display = "none";
      }}
    />
  );
}

function BagFallback({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 200 240" className="w-2/3 h-2/3 drop-shadow-[10px_12px_0_rgba(10,10,15,1)]">
      <path d="M55 30 C55 10, 145 10, 145 30 L145 60" fill="none" stroke="#0a0a0f" strokeWidth="6" strokeLinecap="round" />
      <rect x="25" y="55" width="150" height="160" rx="18" fill={color} stroke="#0a0a0f" strokeWidth="3" />
    </svg>
  );
}
