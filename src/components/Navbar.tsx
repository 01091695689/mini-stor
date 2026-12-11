import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-zinc-900">
          <span className="w-2.5 h-2.5 rounded-full bg-[#C86442]" />
          <span>Mini Store</span>
        </Link>

        <nav className="flex items-center gap-6 text-sm font-medium text-zinc-600">
          <Link href="/" className="hover:text-[#C86442] transition-colors">
            Home
          </Link>
          <Link href="/products" className="hover:text-[#C86442] transition-colors">
            Products
          </Link>
          <Link href="/about" className="hover:text-[#C86442] transition-colors">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}