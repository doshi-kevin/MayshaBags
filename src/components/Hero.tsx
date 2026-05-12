"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { Magnetic } from "./Magnetic";
import { HeroBag, type HeroBagOption } from "./HeroBag";

const BAGS: HeroBagOption[] = [
  {
    hex: "#D4FF3A",
    name: "Cloud Tote",
    product: "Cloud Tote — Lime",
    category: "Tote",
    priceCents: 14800,
    href: "/products/cloud-tote-lime",
    src: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=900&auto=format&fit=crop&q=85",
    alt: "Cloud Tote in lime canvas",
  },
  {
    hex: "#0A0A0F",
    name: "Pocket Sling",
    product: "Pocket Sling — Onyx",
    category: "Crossbody",
    priceCents: 8900,
    href: "/products/pocket-sling-onyx",
    src: "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=900&auto=format&fit=crop&q=85",
    alt: "Pocket Sling in onyx black",
  },
  {
    hex: "#F8F7F4",
    name: "Studio Backpack",
    product: "Studio Backpack — Bone",
    category: "Backpack",
    priceCents: 18900,
    href: "/products/studio-backpack-bone",
    src: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&auto=format&fit=crop&q=85",
    alt: "Studio Backpack in bone",
  },
  {
    hex: "#FF6A1F",
    name: "Weekender",
    product: "Weekender — Tangerine",
    category: "Travel",
    priceCents: 22400,
    href: "/products/weekender-tangerine",
    src: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=900&auto=format&fit=crop&q=85",
    alt: "Weekender bag in tangerine",
  },
  {
    hex: "#C9B6FF",
    name: "Mini Pouch",
    product: "Mini Pouch — Lavender",
    category: "Pouch",
    priceCents: 4900,
    href: "/products/mini-pouch-lavender",
    src: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=900&auto=format&fit=crop&q=85",
    alt: "Mini pouch in lavender",
  },
  {
    hex: "#E63946",
    name: "Belt Bag",
    product: "Belt Bag — Cherry",
    category: "Belt",
    priceCents: 7800,
    href: "/products/belt-bag-cherry",
    src: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=900&auto=format&fit=crop&q=85",
    alt: "Belt bag in cherry red",
  },
];

export function Hero() {
  const [active, setActive] = useState(0);
  const [bgPointer, setBgPointer] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);

  const sectionRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);
  const rafRef = useRef(0);

  useEffect(() => {
    BAGS.forEach((b) => {
      const img = new Image();
      img.src = b.src;
    });
  }, []);

  useEffect(() => {
    function tickPaint() {
      setBgPointer({ x: pointerRef.current.x, y: pointerRef.current.y });
      setScrollProgress(scrollRef.current);
      rafRef.current = 0;
    }
    function schedule() {
      if (!rafRef.current) rafRef.current = requestAnimationFrame(tickPaint);
    }
    function onMove(e: MouseEvent) {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      pointerRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerRef.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      schedule();
    }
    function onScroll() {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      scrollRef.current = Math.min(1, Math.max(0, -rect.top / rect.height));
      schedule();
    }
    window.addEventListener("mousemove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const activeBag = BAGS[active];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] overflow-hidden border-b"
      style={{ background: "var(--color-bg)" }}
    >
      <div
        className="absolute pointer-events-none will-change-transform"
        style={{
          right: "-10%",
          top: "10%",
          width: "55vmin",
          height: "55vmin",
          background: activeBag.hex,
          borderRadius: "50%",
          filter: "blur(110px)",
          opacity: 0.32 * (1 - scrollProgress * 0.6),
          transform: `translate3d(${bgPointer.x * 30}px, ${bgPointer.y * 30}px, 0)`,
          transition:
            "transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1), background 0.6s ease, opacity 0.3s linear",
        }}
      />
      <div
        className="absolute pointer-events-none will-change-transform"
        style={{
          left: "-8%",
          bottom: "10%",
          width: "40vmin",
          height: "40vmin",
          background: "var(--color-lime)",
          borderRadius: "50%",
          filter: "blur(100px)",
          opacity: 0.45 * (1 - scrollProgress * 0.6),
          transform: `translate3d(${bgPointer.x * -20}px, ${bgPointer.y * -20}px, 0)`,
          transition: "transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.3s linear",
        }}
      />

      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 pointer-events-none select-none flex justify-center"
        style={{
          transform: `translate3d(0, ${20 - scrollProgress * 60}px, 0)`,
          opacity: 0.06,
        }}
      >
        <span className="font-display italic text-[clamp(10rem,32vw,32rem)] leading-[0.8] tracking-tight">
          maysha
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 min-h-[100svh] flex items-center">
        <div className="grid lg:grid-cols-[1fr_1.05fr] gap-12 items-center w-full pt-24 pb-32">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="order-2 lg:order-1"
          >
            <span className="sticker mb-6 inline-flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-[color:var(--color-ink)] animate-pulse" />
              New drop — 2026
            </span>

            <h1 className="font-display italic text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.95] tracking-tight">
              Bags for{" "}
              <span className="relative inline-block">
                <span className="relative z-10">everywhere</span>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-1 h-[0.35em] -z-0"
                  style={{ background: "var(--color-lime)" }}
                />
              </span>{" "}
              you actually go.
            </h1>

            <p className="mt-6 text-lg md:text-xl max-w-md text-[color:var(--color-ink-muted)] leading-relaxed">
              Bold, useful, repairable. Designed with the people who carry stuff for a living.
            </p>

            <div className="mt-10">
              <p className="text-xs uppercase tracking-widest mb-3 text-[color:var(--color-ink-muted)]">
                Browse the drop
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {BAGS.map((s, i) => (
                  <button
                    key={s.hex + i}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    className={`group flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-full border-[1.5px] border-[color:var(--color-ink)] text-xs font-bold transition-all hover:-translate-y-0.5 ${
                      active === i
                        ? "bg-[color:var(--color-ink)] text-[color:var(--color-bg)]"
                        : "bg-transparent"
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full border border-[color:var(--color-ink)] block"
                      style={{ background: s.hex }}
                    />
                    {s.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 flex items-center gap-4 flex-wrap">
              <Magnetic strength={0.3}>
                <Link href={activeBag.href} className="btn-primary text-lg px-7 py-4">
                  Shop {activeBag.name}
                  <span aria-hidden>→</span>
                </Link>
              </Magnetic>
              <Link
                href="/products"
                className="text-sm font-bold underline underline-offset-4 hover:opacity-60"
              >
                Or see all bags →
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
            className="order-1 lg:order-2 h-[60svh] lg:h-auto lg:aspect-square relative"
          >
            <HeroBag
              bags={BAGS}
              activeIndex={active}
              pointerRef={pointerRef}
              scrollRef={scrollRef}
            />
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 - scrollProgress }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs uppercase tracking-widest text-[color:var(--color-ink-muted)] flex flex-col items-center gap-2 pointer-events-none z-20"
      >
        <span>Scroll to explore</span>
        <span className="block w-px h-8 bg-[color:var(--color-ink-muted)] animate-pulse" />
      </motion.div>
    </section>
  );
}
