import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="card p-3 mb-8 flex items-center justify-between hover:!translate-y-0 hover:!shadow-none flex-wrap gap-3">
        <div className="flex items-center gap-3 px-2">
          <span className="sticker">Admin</span>
          <span className="font-display italic text-2xl">control panel</span>
        </div>
        <nav className="flex items-center gap-2 text-sm">
          <Link
            href="/admin"
            className="px-4 py-2 rounded-full hover:bg-[color:var(--color-ink)] hover:text-[color:var(--color-bg)] transition"
          >
            Dashboard
          </Link>
          <Link
            href="/admin/products"
            className="px-4 py-2 rounded-full hover:bg-[color:var(--color-ink)] hover:text-[color:var(--color-bg)] transition"
          >
            Products
          </Link>
          <Link href="/admin/products/new" className="btn-primary text-sm py-2 px-4">
            + New product
          </Link>
        </nav>
      </div>
      {children}
    </div>
  );
}
