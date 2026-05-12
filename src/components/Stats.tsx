"use client";

import { useEffect, useRef, useState } from "react";

type Stat = { value: number; suffix?: string; label: string; sub?: string };

const STATS: Stat[] = [
  { value: 24_500, suffix: "+", label: "Bags shipped", sub: "Across 38 countries" },
  { value: 4.9, label: "Avg review", sub: "From 1,832 verified buyers" },
  { value: 60, label: "Day returns", sub: "No questions, no fees" },
  { value: 100, suffix: "%", label: "Vegan materials", sub: "Audited end-to-end" },
];

function useInView<T extends Element>(): [React.RefObject<T>, boolean] {
  const ref = useRef<T>(null) as React.RefObject<T>;
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function CountUp({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const [n, setN] = useState(0);
  const [ref, inView] = useInView<HTMLSpanElement>();

  useEffect(() => {
    if (!inView) return;
    const dur = 1400;
    const start = performance.now();
    let raf = 0;
    function tick(now: number) {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setN(to * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {decimals > 0 ? n.toFixed(decimals) : Math.round(n).toLocaleString()}
    </span>
  );
}

export function Stats() {
  return (
    <section className="border-t border-b bg-[color:var(--color-bg)]">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {STATS.map((s) => (
            <div key={s.label} className="border-l-[1.5px] border-[color:var(--color-ink)] pl-4">
              <div className="font-display italic text-5xl md:text-7xl leading-none">
                <CountUp to={s.value} decimals={s.value % 1 !== 0 ? 1 : 0} />
                {s.suffix && <span className="text-[0.6em]">{s.suffix}</span>}
              </div>
              <div className="mt-3 text-sm uppercase tracking-widest font-bold">{s.label}</div>
              {s.sub && (
                <div className="text-xs text-[color:var(--color-ink-muted)] mt-1">{s.sub}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
