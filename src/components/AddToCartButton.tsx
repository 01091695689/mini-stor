"use client";

import { useState } from "react";

export default function AddToCartButton({ title }: { title: string }) {
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setAdded((prev) => !prev)}
      className={`px-4 py-2 rounded text-white text-xs font-medium cursor-pointer transition-all duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 ${
        added
          ? "bg-emerald-700 hover:bg-emerald-800"
          : "bg-[#C86442] hover:bg-[#b25536]"
      }`}
    >
      {added ? `Added (${title})` : "Add to cart"}
    </button>
  );
}