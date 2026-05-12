const ITEMS = ["Totes", "Backpacks", "Crossbody", "Weekenders", "Pouches", "Belt Bags"];

export function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <section className="relative bg-[color:var(--color-lime)] border-y overflow-hidden py-8">
      <div className="marquee">
        {row.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-8 px-8 font-display italic text-[clamp(3rem,8vw,8rem)] leading-none whitespace-nowrap"
          >
            {item}
            <Star />
          </span>
        ))}
      </div>
    </section>
  );
}

function Star() {
  return (
    <svg viewBox="0 0 100 100" width="0.7em" height="0.7em" aria-hidden>
      <path
        d="M50 5 L60 40 L95 50 L60 60 L50 95 L40 60 L5 50 L40 40 Z"
        fill="#0a0a0f"
      />
    </svg>
  );
}
