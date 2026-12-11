import type { Product } from "@/types/product";

export const PRODUCTS: Product[] = [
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
    description:
      "Compact true-wireless earbuds with active noise cancellation, 24-hour battery life with the charging case, and a secure, comfortable fit for all-day listening.",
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

export function getProductById(id: string): Product {
  return PRODUCTS.find((item) => String(item.id) === id) ?? PRODUCTS[0];
}