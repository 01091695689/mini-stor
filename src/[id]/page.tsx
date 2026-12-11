import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";

const PRODUCTS = [
  {
    id: 1,
    title: "Classic Canvas Tote",
    price: 29.99,
    description: "Everyday durable canvas tote bag.",
    category: "bags",
  },
  {
    id: 2,
    title: "Wireless Earbuds Pro",
    price: 59.0,
    description:
      "Compact true-wireless earbuds with active noise cancellation, 24-hour battery life with the charging case, and a secure, comfortable fit for all-day listening.",
    category: "electronics",
  },
  {
    id: 3,
    title: "Ceramic Pour-Over Set",
    price: 34.5,
    description: "Handcrafted ceramic pour-over coffee set.",
    category: "home",
  },
  {
    id: 4,
    title: "Minimal Leather Wallet",
    price: 42.0,
    description: "Slim leather wallet for everyday carry.",
    category: "accessories",
  },
  {
    id: 5,
    title: "Everyday Backpack",
    price: 68.0,
    description: "Practical backpack for daily commute.",
    category: "bags",
  },
  {
    id: 6,
    title: "Desk Lamp — Warm Light",
    price: 47.25,
    description: "Warm light desk lamp for workspace.",
    category: "home",
  },
];

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product =
    PRODUCTS.find((item) => String(item.id) === id) ?? PRODUCTS[0];

  return (
    <section className="max-w-5xl mx-auto px-4 py-10 space-y-6">
      <Link href="/products" className="text-xs text-zinc-500">
        ← Back to products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="h-80 bg-[#F3EFEA] rounded flex items-center justify-center text-xs text-zinc-400">
          Product image
        </div>

        <div className="space-y-4">
          <p className="text-[11px] uppercase text-zinc-500">
            {product.category}
          </p>
          <h1 className="text-2xl font-bold text-zinc-900">{product.title}</h1>
          <p className="text-lg font-bold text-zinc-900">
            ${product.price.toFixed(2)}
          </p>
          <p className="text-xs text-zinc-600 leading-relaxed">
            {product.description}
          </p>

          <div className="flex items-center gap-3 pt-2">
            <AddToCartButton title={product.title} />
            <span className="text-xs text-emerald-700">In stock</span>
          </div>

          <div className="border-t border-stone-200 pt-3 text-xs space-y-1 max-w-xs">
            <div className="flex justify-between">
              <span className="text-zinc-400">SKU</span>
              <span className="text-zinc-700">MS-10{product.id}34</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Category</span>
              <span className="text-zinc-700 capitalize">
                {product.category}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}