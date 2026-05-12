import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import { deleteProduct, toggleFeatured } from "../actions";

export const dynamic = "force-dynamic";

export default async function AdminProducts() {
  const products = await prisma.product.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <div className="flex items-end justify-between mb-8 flex-wrap gap-3">
        <h1 className="font-display italic text-5xl">All products.</h1>
        <Link href="/admin/products/new" className="btn-primary">
          + New product
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="card p-16 text-center hover:!translate-y-0 hover:!shadow-none">
          <p className="font-display italic text-3xl">No products yet.</p>
          <p className="mt-2 text-[color:var(--color-ink-muted)]">Add your first one.</p>
          <Link href="/admin/products/new" className="btn-primary mt-6 inline-flex">
            + New product
          </Link>
        </div>
      ) : (
        <div className="card overflow-hidden hover:!translate-y-0 hover:!shadow-none">
          <table className="w-full text-sm">
            <thead className="text-left bg-[color:var(--color-bg)] border-b">
              <tr>
                <th className="px-4 py-3">Color</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3 text-right">Price</th>
                <th className="px-4 py-3 text-right">Stock</th>
                <th className="px-4 py-3 text-center">Featured</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-[color:var(--color-bg)]">
                  <td className="px-4 py-3">
                    <span
                      className="inline-block w-6 h-6 rounded-full border-[1.5px] border-[color:var(--color-ink)]"
                      style={{ background: p.color }}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <Link href={`/admin/products/${p.id}/edit`} className="font-bold hover:underline">
                      {p.name}
                    </Link>
                    <div className="text-xs text-[color:var(--color-ink-muted)]">/{p.slug}</div>
                  </td>
                  <td className="px-4 py-3">{p.category}</td>
                  <td className="px-4 py-3 text-right font-bold">{formatPrice(p.priceCents)}</td>
                  <td className="px-4 py-3 text-right">{p.stock}</td>
                  <td className="px-4 py-3 text-center">
                    <form action={toggleFeatured}>
                      <input type="hidden" name="id" value={p.id} />
                      <button
                        type="submit"
                        className={`text-xs font-bold px-3 py-1 rounded-full border-[1.5px] border-[color:var(--color-ink)] ${
                          p.featured
                            ? "bg-[color:var(--color-lime)]"
                            : "bg-transparent opacity-50"
                        }`}
                      >
                        {p.featured ? "ON" : "OFF"}
                      </button>
                    </form>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-2">
                      <Link
                        href={`/admin/products/${p.id}/edit`}
                        className="text-xs px-3 py-1.5 rounded-full border-[1.5px] border-[color:var(--color-ink)] hover:bg-[color:var(--color-ink)] hover:text-[color:var(--color-bg)] transition"
                      >
                        Edit
                      </Link>
                      <form action={deleteProduct}>
                        <input type="hidden" name="id" value={p.id} />
                        <button
                          type="submit"
                          className="text-xs px-3 py-1.5 rounded-full border-[1.5px] border-[color:var(--color-ink)] hover:bg-[color:var(--color-ink)] hover:text-[color:var(--color-bg)] transition"
                        >
                          Delete
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
