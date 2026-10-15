"use client";

import { useState } from "react";
import { useCart } from "../lib/cart";

type Props = {
  product: { id: string; name: string; price: number; image_url: string | null };
};

export default function AddToCart({ product }: Props) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  function handleClick() {
    add(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <button
      onClick={handleClick}
      className="mt-3 w-full bg-[#4a5233] text-[#f3e9d8] rounded py-1.5 text-sm sm:py-2 sm:text-base"
    >
      {added ? "Added ✓" : "Add to cart"}
    </button>
  );
}