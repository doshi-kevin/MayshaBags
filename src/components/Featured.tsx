"use client";

import { motion } from "motion/react";
import { ProductCard } from "./ProductCard";

type Product = {
  id: number;
  slug: string;
  name: string;
  priceCents: number;
  color: string;
  category: string;
};

export function Featured({ products }: { products: Product[] }) {
  if (products.length === 0) return null;

  const [hero, ...rest] = products;
  const small = rest.slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="flex items-end justify-between mb-12 flex-wrap gap-6">
        <div>
          <span className="sticker mb-4 inline-block">Featured</span>
          <h2 className="font-display italic text-5xl md:text-7xl mt-3">
            What's <span className="bg-[color:var(--color-lime)] px-3">moving.</span>
          </h2>
        </div>
        <a href="/products" className="btn-outline">
          See everything →
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 md:auto-rows-fr">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="md:col-span-2 md:row-span-2"
        >
          <ProductCard product={hero} size="lg" />
        </motion.div>

        {small.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 * (i + 1) }}
          >
            <ProductCard product={p} size="sm" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
