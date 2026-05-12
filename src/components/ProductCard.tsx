"use client";

import Link from "next/link";
import { useState } from "react";
import { formatPrice, parseImages } from "@/lib/utils";
import { WishlistButton } from "./WishlistButton";

type Props = {
  product: {
    id: number;
    slug: string;
    name: string;
    priceCents: number;
    color: string;
    category: string;
    images: string;
  };
  size?: "sm" | "md" | "lg";
  onQuickView?: () => void;
};

export function ProductCard({ product, size = "md", onQuickView }: Props) {
  const aspect = size === "lg" ? "aspect-[5/6]" : size === "sm" ? "aspect-square" : "aspect-[4/5]";
  const images = parseImages(product.images);
  const [hovered, setHovered] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [secondaryFailed, setSecondaryFailed] = useState(false);
  const primary = images[0];
  const secondary = images[1] ?? images[0];

  return (
    <div
      className="block group relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link href={`/products/${product.slug}`} className="block">
        <div
          className={`card ${aspect} relative flex items-center justify-center overflow-hidden`}
          style={{ background: product.color }}
        >
          <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
            <span className="sticker">{formatPrice(product.priceCents)}</span>
          </div>
          <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 items-end">
            <span className="text-xs uppercase tracking-widest font-bold bg-[color:var(--color-surface)] px-2 py-1 rounded-full border-[1.5px] border-[color:var(--color-ink)]">
              {product.category}
            </span>
          </div>

          {primary && !imgFailed ? (
            <>
              <img
                src={primary}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
                style={{ opacity: hovered && secondary && !secondaryFailed ? 0 : 1 }}
                onError={() => setImgFailed(true)}
                loading="lazy"
              />
              {secondary && secondary !== primary && !secondaryFailed && (
                <img
                  src={secondary}
                  alt={`${product.name} alt view`}
                  className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
                  style={{ opacity: hovered ? 1 : 0 }}
                  onError={() => setSecondaryFailed(true)}
                  loading="lazy"
                />
              )}
            </>
          ) : (
            <BagSilhouette color={product.color} />
          )}

          <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between gap-3 bg-gradient-to-t from-black/50 to-transparent text-white">
            <div>
              <h3 className="font-display italic text-2xl leading-tight drop-shadow-lg">
                {product.name}
              </h3>
            </div>
          </div>
        </div>
      </Link>

      <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
        {onQuickView && (
          <button
            onClick={onQuickView}
            className="px-4 h-10 rounded-full bg-[color:var(--color-surface)] border-[1.5px] border-[color:var(--color-ink)] text-xs font-bold hover:bg-[color:var(--color-lime)] transition"
          >
            Quick view
          </button>
        )}
      </div>

      <div className="absolute top-4 right-4 z-20 mt-9">
        <WishlistButton productId={product.id} size="sm" />
      </div>
    </div>
  );
}

function BagSilhouette({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 200 240"
      className="w-3/5 h-3/5 drop-shadow-[6px_8px_0_rgba(10,10,15,1)] transition-transform duration-500 group-hover:rotate-[-3deg] group-hover:scale-105"
      aria-hidden
    >
      <path d="M55 30 C55 10, 145 10, 145 30 L145 60" fill="none" stroke="#0a0a0f" strokeWidth="6" strokeLinecap="round" />
      <path d="M65 30 C65 18, 135 18, 135 30 L135 55" fill="none" stroke="#0a0a0f" strokeWidth="6" strokeLinecap="round" />
      <rect x="25" y="55" width="150" height="160" rx="18" fill={color} stroke="#0a0a0f" strokeWidth="3" />
      <rect x="55" y="120" width="90" height="60" rx="10" fill={color} stroke="#0a0a0f" strokeWidth="2" opacity="0.6" />
      <rect x="125" y="180" width="20" height="10" rx="2" fill="#0a0a0f" />
    </svg>
  );
}
