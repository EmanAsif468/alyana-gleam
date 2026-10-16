"use client";

import { useWishlist } from "../lib/wishlist";

export default function WishlistButton({ id }: { id: string }) {
  const { has, toggle } = useWishlist();
  const active = has(String(id));

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault(); // agar card Link ke andar hai to page na khule
        e.stopPropagation();
        toggle(String(id));
      }}
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2f351e]/80 transition hover:scale-110"
    >
      <svg
        viewBox="0 0 24 24"
        className={`h-5 w-5 ${active ? "fill-[#c9a45c] stroke-[#c9a45c]" : "fill-none stroke-[#f3e9d8]"}`}
        strokeWidth="2"
      >
        <path d="M12 21s-7-4.6-9.5-9C.9 8.6 2.6 5 6 5c2 0 3.4 1.1 4 2.3C10.6 6.1 12 5 14 5c3.4 0 5.1 3.6 3.5 7C19 16.4 12 21 12 21z" />
      </svg>
    </button>
  );
}