"use client";

import { useState } from "react";
import Link from "next/link";

const CARDS = [
  { id: 1, title: "Classic Canvas Tote", price: 29.99, category: "bags" },
  { id: 2, title: "Wireless Earbuds Pro", price: 59.0, category: "electronics" },
  { id: 3, title: "Ceramic Pour-Over Set", price: 34.5, category: "home" },
  { id: 4, title: "Minimal Leather Wallet", price: 42.0, category: "accessories" },
  { id: 5, title: "Everyday Backpack", price: 68.0, category: "bags" },
  { id: 6, title: "Desk Lamp — Warm Light", price: 47.25, category: "home" },
];

export default function SixCardsGrid() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {CARDS.map((item) => {
        const isHovered = hoveredId === item.id;
        const isSelected = selectedId === item.id;

        return (
          <div
            key={item.id}
            onMouseEnter={() => setHoveredId(item.id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() =>
              setSelectedId((prev) => (prev === item.id ? null : item.id))
            }
            style={{
              transform: isHovered ? "translateY(-6px)" : "translateY(0)",
              boxShadow: isSelected
                ? "0 14px 28px rgba(200, 100, 66, 0.22)"
                : isHovered
                  ? "0 12px 24px rgba(0, 0, 0, 0.10)"
                  : "0 2px 6px rgba(0, 0, 0, 0.04)",
              borderColor: isSelected
                ? "#C86442"
                : isHovered
                  ? "#d6b8ac"
                  : "#e4e4e7",
            }}
            className="rounded-lg border bg-white p-4 cursor-pointer transition-all duration-200 space-y-3 select-none"
          >
            <div className="h-36 rounded bg-[#F3EFEA] flex items-center justify-center text-xs text-zinc-400">
              {item.title}
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase text-zinc-500">
                {item.category}
              </span>
              <span className="text-sm font-bold text-zinc-900">
                ${item.price.toFixed(2)}
              </span>
            </div>

            <h3 className="text-sm font-semibold text-zinc-900">
              {item.title}
            </h3>

            {isSelected && (
              <div className="pt-2 border-t border-zinc-100 flex items-center justify-between text-xs">
                <span className="text-emerald-700 font-medium">
                  Selected card
                </span>
                <Link
                  href={`/products/${item.id}`}
                  onClick={(e) => e.stopPropagation()}
                  className="text-[#C86442] underline font-medium"
                >
                  Open details →
                </Link>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}