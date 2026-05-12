"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { formatPrice } from "@/lib/utils";

export type HeroBagOption = {
  hex: string;
  name: string;
  product: string;
  href: string;
  src: string;
  alt: string;
  priceCents: number;
  category: string;
};

type Props = {
  bags: HeroBagOption[];
  activeIndex: number;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollRef: React.MutableRefObject<number>;
};

export function HeroBag({ bags, activeIndex, pointerRef, scrollRef }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState<Record<number, boolean>>({});
  const active = bags[activeIndex];

  useEffect(() => {
    if (!wrap.current) return;

    let raf = 0;
    let mounted = true;
    const start = performance.now();
    const cur = { tx: 0, ty: 0, rx: 0, ry: 0, rz: -2.5, sc: 1 };

    function loop() {
      if (!mounted) return;
      const now = performance.now();
      const t = (now - start) / 1000;

      const pX = pointerRef.current.x;
      const pY = pointerRef.current.y;
      const sT = scrollRef.current;

      const idleX = Math.sin(t * 0.42) * 4;
      const idleY = Math.sin(t * 0.58 + 1.3) * 6;
      const idleRz = -2.5 + Math.sin(t * 0.3) * 0.7;
      const idleRotY = Math.sin(t * 0.38) * 1.4;
      const idleRotX = Math.sin(t * 0.5 + 0.7) * 1.1;

      const target = {
        tx: pX * 14 + idleX,
        ty: pY * 10 + idleY - sT * 70,
        ry: pX * 9 + idleRotY,
        rx: -pY * 6 + idleRotX,
        rz: idleRz,
        sc: Math.max(0.78, 1 - sT * 0.18),
      };

      const k = 0.085;
      cur.tx += (target.tx - cur.tx) * k;
      cur.ty += (target.ty - cur.ty) * k;
      cur.rx += (target.rx - cur.rx) * k;
      cur.ry += (target.ry - cur.ry) * k;
      cur.rz += (target.rz - cur.rz) * k;
      cur.sc += (target.sc - cur.sc) * k;

      if (wrap.current) {
        wrap.current.style.transform = `translate3d(${cur.tx.toFixed(2)}px, ${cur.ty.toFixed(2)}px, 0) rotateX(${cur.rx.toFixed(2)}deg) rotateY(${cur.ry.toFixed(2)}deg) rotateZ(${cur.rz.toFixed(2)}deg) scale(${cur.sc.toFixed(3)})`;
      }

      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
    return () => {
      mounted = false;
      cancelAnimationFrame(raf);
    };
  }, [pointerRef, scrollRef]);

  return (
    <div
      ref={stage}
      className="relative w-full h-full flex items-center justify-center pointer-events-none"
      style={{ perspective: "1600px" }}
    >
      <div
        aria-hidden
        className="absolute pointer-events-none rounded-full"
        style={{
          width: "min(48vmin, 560px)",
          height: "min(48vmin, 560px)",
          background: `radial-gradient(circle at 50% 55%, ${active.hex}99 0%, ${active.hex}22 45%, transparent 75%)`,
          filter: "blur(40px)",
          transition: "background 0.6s ease",
        }}
      />

      <div
        ref={wrap}
        className="relative will-change-transform"
        style={{
          width: "min(38vmin, 420px)",
          transformStyle: "preserve-3d",
        }}
      >
        <div
          className="relative rounded-[28px] border-[1.5px] border-[color:var(--color-ink)] p-3 sm:p-4 bg-[color:var(--color-surface)]"
          style={{
            boxShadow: "16px 18px 0 0 var(--color-ink)",
          }}
        >
          <div className="absolute -top-3 -right-3 z-20 rotate-6">
            <span className="sticker text-xs">{active.category}</span>
          </div>

          <div
            className="relative aspect-[4/5] overflow-hidden rounded-[18px] border-[1.5px] border-[color:var(--color-ink)]"
            style={{ background: active.hex }}
          >
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                background: `linear-gradient(135deg, ${active.hex} 0%, ${active.hex}cc 60%, ${active.hex}88 100%)`,
                opacity: loaded[activeIndex] ? 0 : 1,
                transition: "opacity 0.3s ease",
              }}
            />
            <AnimatePresence mode="popLayout">
              <motion.img
                key={activeIndex}
                src={active.src}
                alt={active.alt}
                draggable={false}
                onLoad={() => setLoaded((s) => ({ ...s, [activeIndex]: true }))}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                className="absolute inset-0 w-full h-full object-cover select-none"
              />
            </AnimatePresence>

            <div
              aria-hidden
              className="absolute inset-0 mix-blend-multiply opacity-[0.18]"
              style={{ background: active.hex }}
            />

            <div className="absolute top-3 left-3 z-10">
              <span className="text-[10px] uppercase tracking-widest font-bold bg-[color:var(--color-surface)] px-2 py-1 rounded-full border-[1.5px] border-[color:var(--color-ink)]">
                Vol. 26
              </span>
            </div>
          </div>

          <div className="px-2 pt-4 pb-1 flex items-end justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[10px] uppercase tracking-widest text-[color:var(--color-ink-muted)]">
                Now showing
              </div>
              <div className="font-display italic text-2xl leading-tight truncate">
                {active.name}
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="font-bold tabular-nums">{formatPrice(active.priceCents)}</div>
              <a
                href={active.href}
                className="text-[10px] uppercase tracking-widest underline pointer-events-auto hover:opacity-60"
              >
                Shop →
              </a>
            </div>
          </div>

          <div className="px-2 pb-1 flex items-center gap-1.5 mt-2">
            {bags.map((b, i) => (
              <span
                key={b.hex + i}
                className="w-2 h-2 rounded-full border border-[color:var(--color-ink)]"
                style={{
                  background: i === activeIndex ? b.hex : "transparent",
                  transform: i === activeIndex ? "scale(1.4)" : "scale(1)",
                  transition: "transform 0.3s ease",
                }}
              />
            ))}
          </div>
        </div>

        <div
          aria-hidden
          className="absolute -bottom-3 left-[8%] right-[8%] h-3 rounded-full bg-[color:var(--color-ink)] opacity-25 blur-md -z-10"
        />
      </div>
    </div>
  );
}
