"use client";

import { useMemo, useState } from "react";

type Review = {
  name: string;
  rating: number;
  title: string;
  body: string;
  daysAgo: number;
  verified: boolean;
};

function generateReviews(seed: string): Review[] {
  const pool: Omit<Review, "daysAgo">[] = [
    {
      name: "Maya R.",
      rating: 5,
      title: "Exceeded every expectation",
      body: "Stitching is impeccable, the color is exactly as pictured. I've been carrying it daily for six weeks and there's not a single sign of wear.",
      verified: true,
    },
    {
      name: "Jonah K.",
      rating: 5,
      title: "Worth every dollar",
      body: "Cheap bags fall apart in months. This one feels like it'll last a decade. Hardware is solid, lining is reinforced, every detail thought through.",
      verified: true,
    },
    {
      name: "Ana M.",
      rating: 4,
      title: "Great with one small note",
      body: "Love the size, the color, the build. Wish the strap were two inches longer for crossbody wear on my frame. Otherwise excellent.",
      verified: true,
    },
    {
      name: "Theo W.",
      rating: 5,
      title: "Best purchase this year",
      body: "Replaced three bags I owned with this one. Holds my laptop, gym kit, and groceries with room to spare. Compliments daily.",
      verified: true,
    },
    {
      name: "Priya S.",
      rating: 5,
      title: "Made it through monsoon",
      body: "Two weeks of Mumbai rain, no water inside, no fade outside. The water-resistant coating is real.",
      verified: false,
    },
  ];
  let s = 0;
  for (const c of seed) s = (s * 31 + c.charCodeAt(0)) | 0;
  const arr = pool.map((r, i) => ({ ...r, daysAgo: ((Math.abs(s) + i * 7) % 60) + 2 }));
  return arr.sort(() => 0).slice(0, 4);
}

export function Reviews({ productSlug, color }: { productSlug: string; color: string }) {
  const reviews = useMemo(() => generateReviews(productSlug), [productSlug]);
  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  const breakdown = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
  }));
  const total = reviews.length;

  const [filter, setFilter] = useState<number | null>(null);
  const filtered = filter ? reviews.filter((r) => r.rating === filter) : reviews;

  return (
    <section className="border-t mt-16 pt-12">
      <div className="grid lg:grid-cols-[320px_1fr] gap-12">
        <aside>
          <span className="sticker">Reviews</span>
          <div className="font-display italic text-7xl mt-3 leading-none">{avg.toFixed(1)}</div>
          <div className="flex items-center gap-1 mt-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} filled={i < Math.round(avg)} />
            ))}
          </div>
          <div className="text-sm text-[color:var(--color-ink-muted)] mt-2">
            Based on {total} verified buyers
          </div>

          <ul className="mt-6 space-y-2">
            {breakdown.map((b) => (
              <li key={b.star}>
                <button
                  onClick={() => setFilter((f) => (f === b.star ? null : b.star))}
                  className={`w-full flex items-center gap-3 text-sm group ${
                    filter === b.star ? "font-bold" : ""
                  }`}
                >
                  <span className="w-8">{b.star}★</span>
                  <span className="flex-1 h-2 rounded-full bg-[color:var(--color-ink)]/10 overflow-hidden">
                    <span
                      className="block h-full"
                      style={{
                        width: `${total ? (b.count / total) * 100 : 0}%`,
                        background: color,
                      }}
                    />
                  </span>
                  <span className="w-6 text-right text-[color:var(--color-ink-muted)]">{b.count}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <ul className="space-y-6">
          {filtered.map((r, i) => (
            <li key={i} className="card p-6 hover:!translate-y-0 hover:!shadow-none">
              <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full border-[1.5px] border-[color:var(--color-ink)] inline-flex items-center justify-center font-bold"
                    style={{ background: color }}
                  >
                    {r.name[0]}
                  </div>
                  <div>
                    <div className="font-bold">{r.name}</div>
                    <div className="text-xs text-[color:var(--color-ink-muted)]">
                      {r.daysAgo} days ago{r.verified && " · Verified buyer"}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} filled={i < r.rating} small />
                  ))}
                </div>
              </div>
              <h4 className="font-bold mb-1">{r.title}</h4>
              <p className="text-[color:var(--color-ink-muted)] leading-relaxed">{r.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Star({ filled, small }: { filled: boolean; small?: boolean }) {
  const d = small ? 14 : 18;
  return (
    <svg viewBox="0 0 24 24" width={d} height={d} fill={filled ? "#0a0a0f" : "none"} stroke="#0a0a0f" strokeWidth="2">
      <path d="M12 2 L14.6 8.6 L22 9.3 L16.5 14 L18.2 21 L12 17.3 L5.8 21 L7.5 14 L2 9.3 L9.4 8.6 Z" />
    </svg>
  );
}
