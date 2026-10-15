"use client";

import Link from "next/link";
import { useCart } from "../lib/cart";

export default function CartLink() {
  const { count } = useCart();
  return (
    <Link
      href="/cart"
      className="fixed top-4 right-4 z-50 bg-[#f3e9d8] text-[#3b4226] rounded-full px-4 py-2 text-sm shadow"
    >
      Cart ({count})
    </Link>
  );
}