import Link from "next/link";
import { PRODUCTS } from "@/data/products";

export default function NotFound() {
  const product = PRODUCTS[0];

  return (
    <section className="max-w-5xl mx-auto px-4 py-10 space-y-6">
      <div className="flex items-center gap-4 text-xs text-zinc-500">
        <Link href="/products" className="hover:text-[#C86442]">
          ← Back to products
        </Link>
        <Link href="/" className="hover:text-[#C86442]">
          Back to home
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="h-80 bg-[#F3EFEA] rounded flex items-center justify-center text-xs text-zinc-400">
          Product image
        </div>

        <div className="space-y-4">
          <p className="text-[11px] uppercase text-zinc-500">{product.category}</p>
          <h1 className="text-2xl font-bold text-zinc-900">{product.title}</h1>
          <p className="text-lg font-bold text-zinc-900">${product.price.toFixed(2)}</p>
          <p className="text-xs text-zinc-600 leading-relaxed">{product.description}</p>
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              className="px-4 py-2 rounded bg-[#C86442] text-white text-xs font-medium"
            >
              Add to cart
            </button>
            <span className="text-xs text-emerald-700">In stock</span>
          </div>
          <div className="border-t border-stone-200 pt-3 text-xs space-y-1 max-w-xs">
            <div className="flex justify-between">
              <span className="text-zinc-400">SKU</span>
              <span className="text-zinc-700">MS-10{product.id}34</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Category</span>
              <span className="text-zinc-700 capitalize">{product.category}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}