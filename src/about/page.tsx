import Link from "next/link";

export default function AboutPage() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center bg-white rounded-xl border border-stone-200 p-6 sm:p-10">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C86442]">
            About Mini Store
          </p>
          <h1 className="text-3xl font-bold text-zinc-900">
            Built to practice Next.js routing and live API fetching.
          </h1>
          <p className="text-sm text-zinc-600 leading-relaxed">
            Mini Store demonstrates shared layouts, static and dynamic routes,
            navigation with Next.js Link, and fetching products from the Fake Store API.
          </p>
          <div className="pt-2">
            <Link
              href="/products"
              className="inline-block px-5 py-2.5 rounded-md bg-[#C86442] text-white text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              Explore Products
            </Link>
          </div>
        </div>

        <div className="bg-[#F3EFEA] rounded-lg p-6 flex items-center justify-center min-h-64">
          <img
            src="/about-store.jpg"
            alt="Mini Store"
            className="max-h-60 w-full object-cover rounded-md"
          />
        </div>
      </div>
    </section>
  );
}