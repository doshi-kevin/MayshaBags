"use client";

import { motion } from "motion/react";

const QUOTES = [
  {
    quote: "Carries my whole life and still fits under the seat. The lime stays this loud after a full year of trains and rain.",
    name: "Maya R.",
    where: "Brooklyn, NY",
    color: "#D4FF3A",
    product: "Cloud Tote",
  },
  {
    quote: "I bought the Onyx sling for a weekend trip and now it's the only bag I take anywhere. Three zip compartments, perfect.",
    name: "Theo W.",
    where: "Berlin, DE",
    color: "#0A0A0F",
    product: "Pocket Sling",
  },
  {
    quote: "Stitching that survives airports. Six countries, zero unraveling. Hardware still looks brand-new.",
    name: "Ana M.",
    where: "Lisbon, PT",
    color: "#FF6A1F",
    product: "Weekender",
  },
  {
    quote: "Backpack of my dreams. Sleek enough for meetings, big enough for gym kit and laptop.",
    name: "Jonah K.",
    where: "Austin, TX",
    color: "#F8F7F4",
    product: "Studio Backpack",
  },
];

export function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
        <div>
          <span className="sticker">Real reviews</span>
          <h2 className="font-display italic text-5xl md:text-7xl mt-3">
            People who <span className="bg-[color:var(--color-lime)] px-3">actually</span> use them.
          </h2>
        </div>
        <a href="/products" className="btn-outline">Read more →</a>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {QUOTES.map((q, i) => (
          <motion.figure
            key={q.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="card p-8 flex flex-col justify-between hover:!translate-y-0 hover:!shadow-none"
          >
            <div className="flex items-center gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} />
              ))}
            </div>
            <blockquote className="font-display italic text-2xl md:text-3xl leading-snug">
              "{q.quote}"
            </blockquote>
            <figcaption className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span
                  className="w-10 h-10 rounded-full border-[1.5px] border-[color:var(--color-ink)]"
                  style={{ background: q.color }}
                />
                <div>
                  <div className="font-bold">{q.name}</div>
                  <div className="text-xs text-[color:var(--color-ink-muted)]">{q.where}</div>
                </div>
              </div>
              <span className="sticker">{q.product}</span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}

function Star() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="#0a0a0f">
      <path d="M12 2 L14.6 8.6 L22 9.3 L16.5 14 L18.2 21 L12 17.3 L5.8 21 L7.5 14 L2 9.3 L9.4 8.6 Z" />
    </svg>
  );
}
