"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabase";
import { useCart } from "../../lib/cart";

type SubmitLike = { preventDefault: () => void };

const DELIVERY_CHARGE = 200;
const JAZZCASH_NUMBER = "03034317670"; // yahan apna JazzCash number likho
const JAZZCASH_NAME = "Malik Muhammad Ali"; // yahan JazzCash account ka naam likho

export default function CheckoutPage() {
  const { items, total: subtotal, clear } = useCart();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [method, setMethod] = useState<"COD" | "JazzCash">("COD");
  const [reference, setReference] = useState("");
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const grandTotal = subtotal + DELIVERY_CHARGE;

  async function handleOrder(e: SubmitLike) {
    e.preventDefault();
    setPlacing(true);
    setError("");

    const { error } = await supabase.from("orders").insert({
      customer_name: name,
      email,
      phone,
      address,
      city,
      items: items.map((i) => ({ id: i.id, name: i.name, price: i.price, qty: i.qty })),
      total: grandTotal,
      delivery_charge: DELIVERY_CHARGE,
      payment_method: method,
      payment_reference: method === "JazzCash" ? reference : null,
    });

    if (error) {
      setError("Order nahi ho saka: " + error.message);
      setPlacing(false);
      return;
    }

    clear();
    setDone(true);
    setPlacing(false);
  }

  const input = "w-full border border-[#c9b98f] rounded px-3 py-2 bg-white";

  if (done) {
    return (
      <main className="min-h-screen bg-[#4a5233] text-[#f3e9d8] flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-3xl tracking-[0.2em]">THANK YOU ✨</h1>
        <p className="mt-4">order is placed successfully.</p>
        <Link href="/shop" className="mt-8 bg-[#f3e9d8] text-[#3b4226] rounded px-6 py-2">
          Back to shop
        </Link>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-[#4a5233] text-[#f3e9d8] p-10">
        <p>Aap ka cart khali hai.</p>
        <Link href="/" className="underline">
          back to shop
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#4a5233] text-[#f3e9d8] p-6 md:p-10">
      <div className="max-w-3xl mx-auto">
        <Link href="/cart" className="text-sm opacity-80">
          ← Back to cart
        </Link>
        <h1 className="text-2xl tracking-[0.2em] mt-4 mb-8">CHECKOUT</h1>

        <form onSubmit={handleOrder} className="bg-[#f3e9d8] text-[#3b4226] rounded-xl p-6 space-y-4">
          <input className={input} placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input className={input} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input className={input} type="tel" placeholder="Phone number (03xx xxxxxxx)" value={phone} onChange={(e) => setPhone(e.target.value)} required />
          <textarea className={input} rows={3} placeholder="Complete address" value={address} onChange={(e) => setAddress(e.target.value)} required />
          <input className={input} placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} required />

          <div className="border-t border-[#c9b98f] pt-4 space-y-3">
            <p className="font-semibold">Payment method</p>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="method" checked={method === "COD"} onChange={() => setMethod("COD")} />
              Cash on Delivery
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="method" checked={method === "JazzCash"} onChange={() => setMethod("JazzCash")} />
              JazzCash
            </label>

            {method === "JazzCash" && (
              <div className="bg-white border border-[#c9b98f] rounded p-4 space-y-3 text-sm">
                <p>
                  Rs. {grandTotal} send on this JazzCash number: <span className="font-semibold">{JAZZCASH_NUMBER}</span>
                </p>
                <p className="text-lg font-semibold">{JAZZCASH_NUMBER}</p>
                <p>Account name: {JAZZCASH_NAME}</p>
                <p>write your transaction ID below:</p>
                <input
                  className={input}
                  placeholder="JazzCash Transaction ID"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  required
                />
              </div>
            )}
          </div>

          <div className="border-t border-[#c9b98f] pt-4">
            <p className="font-semibold">Order summary</p>
            {items.map((i) => (
              <p key={i.id} className="text-sm mt-1">
                {i.name} × {i.qty} — Rs. {i.price * i.qty}
              </p>
            ))}
            <p className="text-sm mt-3">Subtotal: Rs. {subtotal}</p>
            <p className="text-sm">Delivery charges: Rs. {DELIVERY_CHARGE}</p>
            <p className="mt-2 text-lg font-semibold">Total: Rs. {grandTotal}</p>
          </div>

          {error && <p className="text-red-700 text-sm">{error}</p>}
          <button type="submit" disabled={placing} className="w-full bg-[#4a5233] text-[#f3e9d8] rounded py-2 disabled:opacity-50">
            {placing ? "Placing order..." : "Place order"}
          </button>
        </form>
      </div>
    </main>
  );
}