import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [count, featuredCount, recent, lowStock] = await Promise.all([
    prisma.product.count(),
    prisma.product.count({ where: { featured: true } }),
    prisma.product.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.product.findMany({ where: { stock: { lt: 10 } }, take: 5 }),
  ]);

  return (
    <div>
      <div className="mb-10">
        <h1 className="font-display italic text-5xl md:text-6xl">Dashboard.</h1>
        <p className="mt-2 text-[color:var(--color-ink-muted)]">
          A snapshot of the store. Add or edit products from the Products tab.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        <Stat label="Products" value={count.toString()} />
        <Stat label="Featured" value={featuredCount.toString()} />
        <Stat label="Low stock (<10)" value={lowStock.length.toString()} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Panel title="Recently added">
          {recent.length === 0 ? (
            <p className="text-[color:var(--color-ink-muted)]">
              Nothing yet —{" "}
              <Link href="/admin/products/new" className="underline">
                add your first product
              </Link>
              .
            </p>
          ) : (
            <ul className="divide-y">
              {recent.map((p) => (
                <li key={p.id} className="py-3 flex items-center gap-4">
                  <span
                    className="w-8 h-8 rounded-full border-[1.5px] border-[color:var(--color-ink)]"
                    style={{ background: p.color }}
                  />
                  <Link
                    href={`/admin/products/${p.id}/edit`}
                    className="flex-1 font-display italic text-xl hover:underline"
                  >
                    {p.name}
                  </Link>
                  <span className="text-sm font-bold">{formatPrice(p.priceCents)}</span>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Needs restocking">
          {lowStock.length === 0 ? (
            <p className="text-[color:var(--color-ink-muted)]">All stocked up.</p>
          ) : (
            <ul className="divide-y">
              {lowStock.map((p) => (
                <li key={p.id} className="py-3 flex items-center gap-4">
                  <span
                    className="w-8 h-8 rounded-full border-[1.5px] border-[color:var(--color-ink)]"
                    style={{ background: p.color }}
                  />
                  <Link
                    href={`/admin/products/${p.id}/edit`}
                    className="flex-1 font-display italic text-xl hover:underline"
                  >
                    {p.name}
                  </Link>
                  <span className="sticker">{p.stock} left</span>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="card p-6 hover:!translate-y-0 hover:!shadow-none">
      <div className="text-xs uppercase tracking-widest text-[color:var(--color-ink-muted)]">
        {label}
      </div>
      <div className="font-display italic text-5xl mt-2">{value}</div>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card p-6 hover:!translate-y-0 hover:!shadow-none">
      <h2 className="font-display italic text-2xl mb-2">{title}</h2>
      <div className="mt-3">{children}</div>
    </div>
  );
}
