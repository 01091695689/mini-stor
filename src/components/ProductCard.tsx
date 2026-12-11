import Link from "next/link";

export interface Product {
  id: number | string;
  title: string;
  price: number;
  category?: string;
  description?: string;
  image?: string;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="rounded-lg border border-stone-200/80 bg-white p-4 space-y-3 transition-transform duration-200 ease-out hover:-translate-y-1.5">
      <div className="h-44 rounded bg-[#EFECE6] flex items-center justify-center text-xs text-stone-400">
        Product image
      </div>

      <div className="space-y-1">
        {product.category && (
          <p className="text-[10px] tracking-wider uppercase text-stone-400">
            {product.category}
          </p>
        )}
        <h3 className="text-sm font-semibold text-stone-900">
          {product.title}
        </h3>
      </div>

      <div className="pt-1 flex items-center justify-between">
        <span className="text-sm font-bold text-stone-900">
          ${Number(product.price).toFixed(2)}
        </span>

        <Link
          href={`/products/${product.id}`}
          className="px-3 py-1.5 rounded bg-[#C86442] hover:bg-[#b25536] text-white text-[11px] font-medium transition-colors"
        >
          View details
        </Link>
      </div>
    </div>
  );
}