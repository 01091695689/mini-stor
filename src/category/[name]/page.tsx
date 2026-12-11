import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/types/product";

interface CategoryPageProps {
  params: Promise<{ name: string }>;
}

async function getCategoryProducts(name: string): Promise<Product[]> {
  const decoded = decodeURIComponent(name);
  const res = await fetch(
    `https://fakestoreapi.com/products/category/${encodeURIComponent(decoded)}`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    return [];
  }

  return res.json();
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { name } = await params;
  const decodedName = decodeURIComponent(name);
  const products = await getCategoryProducts(name);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C86442]">
            Category
          </p>
          <h1 className="text-3xl font-bold text-zinc-900 capitalize mt-1">
            {decodedName}
          </h1>
        </div>

        <Link
          href="/products"
          className="text-xs font-medium text-zinc-600 hover:text-[#C86442] transition-colors"
        >
          ← Back to all products
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="bg-white rounded-xl border border-stone-200 p-10 text-center space-y-3">
          <p className="text-sm text-zinc-600">
            No products found for &ldquo;{decodedName}&rdquo;.
          </p>
          <Link
            href="/"
            className="inline-block px-4 py-2 rounded-md bg-[#C86442] text-white text-xs font-medium"
          >
            Back to home
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}