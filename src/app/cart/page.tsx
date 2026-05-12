"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart-store";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { items, setQty, remove, subtotal, clear } = useCart();
  const [showModal, setShowModal] = useState(false);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24">
        <div className="card p-16 text-center">
          <span className="sticker">Cart</span>
          <h1 className="font-display italic text-5xl mt-4">Nothing here yet.</h1>
          <p className="mt-4 text-[color:var(--color-ink-muted)]">
            Add a bag and it'll appear here.
          </p>
          <Link href="/products" className="btn-primary mt-8 inline-flex">
            Shop the catalog →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-8">
        <span className="sticker">Cart</span>
        <h1 className="font-display italic text-5xl md:text-6xl mt-3">Your bags.</h1>
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-8 items-start">
        <ul className="space-y-4">
          {items.map((item) => (
            <li key={item.id} className="card p-5 flex items-center gap-5 hover:!translate-y-0 hover:!shadow-none">
              <div
                className="w-20 h-20 rounded-lg border-[1.5px] border-[color:var(--color-ink)] shrink-0"
                style={{ background: item.color }}
              />
              <div className="flex-1 min-w-0">
                <Link href={`/products/${item.slug}`} className="font-display italic text-2xl hover:underline">
                  {item.name}
                </Link>
                <div className="text-sm text-[color:var(--color-ink-muted)] mt-1">
                  {formatPrice(item.priceCents)} each
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setQty(item.id, item.qty - 1)}
                  className="w-8 h-8 rounded-full border-[1.5px] border-[color:var(--color-ink)] hover:bg-[color:var(--color-ink)] hover:text-[color:var(--color-bg)] transition"
                  aria-label="Decrease"
                >
                  −
                </button>
                <span className="w-8 text-center font-bold">{item.qty}</span>
                <button
                  onClick={() => setQty(item.id, item.qty + 1)}
                  className="w-8 h-8 rounded-full border-[1.5px] border-[color:var(--color-ink)] hover:bg-[color:var(--color-ink)] hover:text-[color:var(--color-bg)] transition"
                  aria-label="Increase"
                >
                  +
                </button>
              </div>
              <div className="w-24 text-right font-bold">
                {formatPrice(item.priceCents * item.qty)}
              </div>
              <button
                onClick={() => remove(item.id)}
                className="text-sm underline opacity-60 hover:opacity-100"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>

        <aside className="card p-6 sticky top-24 hover:!translate-y-0 hover:!shadow-none">
          <h2 className="font-display italic text-3xl mb-4">Summary</h2>
          <dl className="space-y-2">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between text-sm text-[color:var(--color-ink-muted)]">
              <dt>Shipping</dt>
              <dd>{subtotal >= 10000 ? "Free" : "Calculated at checkout"}</dd>
            </div>
            <div className="border-t pt-3 flex justify-between font-bold text-lg">
              <dt>Total</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
          </dl>
          <button onClick={() => setShowModal(true)} className="btn-primary w-full justify-center mt-6 py-4">
            Checkout
          </button>
          <button onClick={clear} className="block mx-auto mt-3 text-sm underline opacity-60 hover:opacity-100">
            Clear cart
          </button>
        </aside>
      </div>

      {showModal && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setShowModal(false)}
        >
          <div
            className="card max-w-md w-full p-8 text-center hover:!translate-y-0 hover:!shadow-none"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="sticker">Coming soon</span>
            <h3 className="font-display italic text-4xl mt-4">Checkout's next.</h3>
            <p className="mt-3 text-[color:var(--color-ink-muted)]">
              We're plugging in payments shortly. Subscribe and we'll let you know the moment it's live.
            </p>
            <button onClick={() => setShowModal(false)} className="btn-outline mt-6">
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
