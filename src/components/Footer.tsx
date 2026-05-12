export function Footer() {
  return (
    <footer className="border-t mt-32 bg-[color:var(--color-bg)]">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 items-end mb-16">
          <div>
            <h3 className="text-2xl font-display italic mb-3">Stay in the loop</h3>
            <form className="flex gap-2 max-w-sm">
              <input
                type="email"
                placeholder="you@everywhere.com"
                className="flex-1 px-4 py-3 rounded-full border-[1.5px] border-[color:var(--color-ink)] bg-transparent"
              />
              <button type="submit" className="btn-primary">
                Subscribe
              </button>
            </form>
          </div>
          <div className="md:text-center">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 md:justify-center text-sm">
              <li><a href="/products" className="hover:opacity-60">Shop</a></li>
              <li><a href="#" className="hover:opacity-60">About</a></li>
              <li><a href="#" className="hover:opacity-60">Care</a></li>
              <li><a href="#" className="hover:opacity-60">Returns</a></li>
              <li><a href="#" className="hover:opacity-60">Contact</a></li>
            </ul>
          </div>
          <div className="md:text-right">
            <ul className="flex md:justify-end gap-4 text-sm">
              <li><a href="#" className="hover:opacity-60">Instagram</a></li>
              <li><a href="#" className="hover:opacity-60">TikTok</a></li>
              <li><a href="#" className="hover:opacity-60">YouTube</a></li>
            </ul>
          </div>
        </div>

        <div className="select-none -mb-4">
          <p className="font-display italic text-[clamp(4rem,18vw,18rem)] leading-none">
            maysha
          </p>
        </div>

        <div className="flex justify-between text-xs text-[color:var(--color-ink-muted)] mt-8 pt-6 border-t">
          <span>© {new Date().getFullYear()} Maysha. Made for everywhere.</span>
          <span>Built with love · v1.0</span>
        </div>
      </div>
    </footer>
  );
}
