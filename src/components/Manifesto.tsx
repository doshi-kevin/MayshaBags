"use client";

import { motion } from "motion/react";

const LINE = "Bags made for everywhere you actually go.";

export function Manifesto() {
  const words = LINE.split(" ");

  return (
    <section id="story" className="relative border-y bg-[color:var(--color-ink)] text-[color:var(--color-bg)] overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-32 -right-20 w-[60vmin] h-[60vmin] rounded-full opacity-20"
        style={{
          background: "var(--color-lime)",
          filter: "blur(80px)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 py-32 md:py-44">
        <span className="sticker">Manifesto</span>
        <p className="mt-8 font-display italic text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.95]">
          {words.map((w, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="inline-block mr-[0.25em]"
            >
              {w === "everywhere" ? (
                <span className="bg-[color:var(--color-lime)] text-[color:var(--color-ink)] px-2">
                  {w}
                </span>
              ) : (
                w
              )}
            </motion.span>
          ))}
        </p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid md:grid-cols-3 gap-12 mt-20"
        >
          {[
            ["Built bold", "Color-first design. Type-driven storytelling. Nothing forgettable."],
            ["Built to last", "Reinforced seams, water-resistant linings, hardware that doesn't rust."],
            ["Built for you", "Designed in collaboration with people who carry stuff for a living."],
          ].map(([title, body]) => (
            <div key={title}>
              <h3 className="font-display italic text-3xl mb-3">{title}</h3>
              <p className="text-[color:var(--color-bg)]/70 leading-relaxed">{body}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
