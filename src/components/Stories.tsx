"use client";

import { motion } from "motion/react";

const STORIES = [
  {
    tag: "Process",
    title: "How we color-treat lime canvas",
    excerpt: "Three rounds of pigment, one fixative, zero PFAS. The dye recipe that survives a year of subway commutes.",
    minutes: 6,
    accent: "#D4FF3A",
  },
  {
    tag: "Design notes",
    title: "Why we ditched zippers we couldn't repair",
    excerpt: "Hardware that fails is a problem. Hardware you can replace with one screw is design. Here's our criteria.",
    minutes: 4,
    accent: "#FF6A1F",
  },
  {
    tag: "Field test",
    title: "Studio Backpack v2 — 30 days, 4 cities, one carry",
    excerpt: "We sent six prototypes to commuters. Here's what came back with notes scrawled in the lining.",
    minutes: 8,
    accent: "#C9B6FF",
  },
];

export function Stories() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
        <div>
          <span className="sticker">Journal</span>
          <h2 className="font-display italic text-5xl md:text-7xl mt-3">From the studio.</h2>
        </div>
        <a href="#" className="btn-outline">All stories →</a>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {STORIES.map((s, i) => (
          <motion.a
            key={s.title}
            href="#"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="card overflow-hidden block group hover:!translate-y-[-4px]"
          >
            <div
              className="aspect-[4/3] relative overflow-hidden"
              style={{ background: s.accent }}
            >
              <div
                aria-hidden
                className="absolute inset-0 mix-blend-multiply opacity-25"
                style={{
                  background:
                    "repeating-linear-gradient(135deg, transparent 0 14px, rgba(0,0,0,0.18) 14px 15px)",
                }}
              />
              <div className="absolute inset-0 flex items-end p-5">
                <span className="font-display italic text-3xl md:text-4xl leading-tight transition-transform duration-500 group-hover:-translate-y-1">
                  {s.title}
                </span>
              </div>
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between text-xs uppercase tracking-widest mb-2">
                <span className="font-bold">{s.tag}</span>
                <span className="text-[color:var(--color-ink-muted)]">{s.minutes} min read</span>
              </div>
              <p className="text-[color:var(--color-ink-muted)] leading-relaxed">{s.excerpt}</p>
              <span className="inline-block mt-3 underline text-sm">Read →</span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
