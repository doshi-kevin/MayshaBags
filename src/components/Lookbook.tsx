"use client";

import { motion } from "motion/react";

const TILES = [
  {
    label: "On the train",
    color: "#D4FF3A",
    tagline: "Studio Backpack",
    img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80",
  },
  {
    label: "Saturday market",
    color: "#FF6A1F",
    tagline: "Cloud Tote",
    img: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&auto=format&fit=crop&q=80",
  },
  {
    label: "Friday out",
    color: "#C9B6FF",
    tagline: "Pocket Sling",
    img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format&fit=crop&q=80",
  },
  {
    label: "Two-night trip",
    color: "#E63946",
    tagline: "Weekender",
    img: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&auto=format&fit=crop&q=80",
  },
];

export function Lookbook() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-12">
        <span className="sticker">Lookbook</span>
        <h2 className="font-display italic text-5xl md:text-7xl mt-4">In the wild.</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {TILES.map((tile, i) => (
          <motion.div
            key={tile.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className={`relative aspect-[3/4] card overflow-hidden group ${
              i % 2 === 0 ? "md:translate-y-8" : ""
            }`}
            style={{ background: tile.color }}
          >
            <img
              src={tile.img}
              alt={tile.label}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              onError={(e) => ((e.currentTarget as HTMLImageElement).style.display = "none")}
            />
            <div
              aria-hidden
              className="absolute inset-0 mix-blend-multiply"
              style={{ background: tile.color, opacity: 0.35 }}
            />
            <div className="absolute inset-0 flex flex-col justify-between p-5 text-[color:var(--color-ink)]">
              <span className="text-xs uppercase tracking-widest font-bold bg-[color:var(--color-surface)] inline-block self-start px-2 py-1 rounded-full border-[1.5px] border-[color:var(--color-ink)]">
                {tile.label}
              </span>
              <span className="font-display italic text-3xl md:text-4xl leading-tight text-white drop-shadow-[2px_3px_0_rgba(10,10,15,1)]">
                {tile.tagline}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
