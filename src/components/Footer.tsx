import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-[#FAF8F5] mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs
       text-zinc-500">
        <p>© 2026 Mini Store — Built with Next.js</p>
        <div className="flex items-center gap-5">
          <Link href="/" className="hover:text-[#C86442] transition-colors">
            Home
          </Link>
          <Link href="/products" className="hover:text-[#C86442] transition-colors">
            Products
          </Link>
          <Link href="/about" className="hover:text-[#C86442] transition-colors">
            About
          </Link>
        </div>
      </div>
    </footer>
  );
}