"use client";

import Link from "next/link";
import { useCart } from "../../lib/cart";

export default function CartPage() {
  const { items, setQty, remove, total } = useCart();

  return (
    <main className="min-h-screen bg-[#4a5233] text-[#f3e9d8] p-6 md:p-10">
      <div className="max-w-3xl mx-auto">
        <Link href="/shop" className="text-sm opacity-80">
          ← Continue shopping
        </Link>
        <h1 className="text-2xl tracking-[0.2em] mt-4 mb-8">YOUR CART</h1>

        {items.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            <div className="space-y-3">
              {items.map((i) => (
                <div
                  key={i.id}
                  className="flex items-center gap-4 bg-[#f3e9d8] text-[#3b4226] rounded-lg p-3"
                >
                  {i.image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={i.image_url} alt={i.name} className="w-16 h-16 object-cover rounded" />
                  ) : (
                    <div className="w-16 h-16 bg-[#e4d6bb] rounded" />
                  )}
                  <div className="flex-1">
                    <p className="font-semibold">{i.name}</p>
                    <p className="text-sm">Rs. {i.price}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setQty(i.id, i.qty - 1)} className="border border-[#3b4226] rounded w-8 h-8">
                      -
                    </button>
                    <span className="w-6 text-center">{i.qty}</span>
                    <button onClick={() => setQty(i.id, i.qty + 1)} className="border border-[#3b4226] rounded w-8 h-8">
                      +
                    </button>
                  </div>
                  <button onClick={() => remove(i.id)} className="text-sm text-red-700">
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between">
              <p className="text-xl">Total: Rs. {total}</p>
              <Link href="/checkout" className="bg-[#f3e9d8] text-[#3b4226] rounded px-6 py-2">
                Checkout
              </Link>
            </div>
          </>
        )}
      </div>
    </main>
  );
}