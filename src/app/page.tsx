import ProductCard from "@/components/ProductCard";
import type { Product } from "@/types/product";

const ITEMS: Product[] = [
  {
    id: 1,
    title: "Classic Canvas Tote",
    price: 29.99,
    description: "Everyday durable canvas tote bag.",
    category: "bags",
    image: "",
  },
  {
    id: 2,
    title: "Wireless Earbuds Pro",
    price: 59.0,
    description: "Compact true-wireless earbuds with active noise cancellation, 24-hour battery life with the charging case, and a secure, comfortable fit for all-day listening.",
    category: "electronics",
    image: "",
  },
  {
    id: 3,
    title: "Ceramic Pour-Over Set",
    price: 34.5,
    description: "Handcrafted ceramic pour-over coffee set.",
    category: "home",
    image: "",
  },
  {
    id: 4,
    title: "Minimal Leather Wallet",
    price: 42.0,
    description: "Slim leather wallet for everyday carry.",
    category: "accessories",
    image: "",
  },
  {
    id: 5,
    title: "Everyday Backpack",
    price: 68.0,
    description: "Practical backpack for daily commute.",
    category: "bags",
    image: "",
  },
  {
    id: 6,
    title: "Desk Lamp — Warm Light",
    price: 47.25,
    description: "Warm light desk lamp for workspace.",
    category: "home",
    image: "",
  },
];

async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch("https://fakestoreapi.com/products?limit=6", {
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return ITEMS;
    const data = (await res.json()) as Product[];
    return Array.isArray(data) && data.length ? data.slice(0, 6) : ITEMS;
  } catch {
    return ITEMS;
  }
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <section className="max-w-5xl mx-auto px-4 py-10 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-zinc-900">All Products</h1>
        <p className="text-xs text-zinc-500 mt-1">
          Browse the full catalog, pulled live from the store&apos;s API.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}