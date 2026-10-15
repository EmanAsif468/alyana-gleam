"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../../lib/supabase";

type OrderItem = { id: string; name: string; price: number; qty: number };

type Order = {
  id: string;
  customer_name: string;
  phone: string;
  address: string;
  city: string;
  items: OrderItem[];
  total: number;
  payment_method: string;
  status: string;
  email: string | null;
delivery_charge: number;
payment_reference: string | null;
  created_at: string;
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [message, setMessage] = useState("");

  async function loadOrders() {
    const { data } = await supabase.auth.getSession();
    if (!data.session) {
      setLoggedIn(false);
      setLoading(false);
      return;
    }
    setLoggedIn(true);
    const res = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });
    if (res.error) setMessage("order load fail: " + res.error.message);
    setOrders((res.data as Order[]) ?? []);
    setLoading(false);
  }

  useEffect(() => {
    loadOrders();
  }, []);
  async function handleDelete(id: string) {
  if (!confirm("Delete this order permanently?")) return;
  const { data, error } = await supabase
    .from("orders")
    .delete()
    .eq("id", id)
    .select();
  if (error) setMessage("Delete fail: " + error.message);
  else if (!data || data.length === 0)
    setMessage("delete fail.login again and try again.");
  else loadOrders();
}

  async function changeStatus(id: string, status: string) {
    const { error } = await supabase.from("orders").update({ status }).eq("id", id);
    if (error) setMessage("Status update fail: " + error.message);
    else loadOrders();
  }

  if (loading) {
    return <main className="min-h-screen bg-[#4a5233] text-[#f3e9d8] p-10">Loading...</main>;
  }

  if (!loggedIn) {
    return (
      <main className="min-h-screen bg-[#4a5233] text-[#f3e9d8] p-10">
        <p>Pehle admin login karo.</p>
        <Link href="/admin" className="underline">
          Login page
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#4a5233] text-[#f3e9d8] p-6 md:p-10">
      <div className="max-w-3xl mx-auto">
        <Link href="/admin" className="text-sm opacity-80">
          ← Back to admin
        </Link>
        <h1 className="text-2xl tracking-[0.2em] mt-4 mb-8">ORDERS ({orders.length})</h1>
        {message && <p className="mb-4 text-sm">{message}</p>}

        <div className="space-y-4">
          {orders.map((o) => (
            <div key={o.id} className="bg-[#f3e9d8] text-[#3b4226] rounded-xl p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold">{o.customer_name}</p>
                  <p className="text-sm">{o.phone}</p>
                  {o.email && <p className="text-sm">{o.email}</p>}
                  <p className="text-sm">
                    {o.address}, {o.city}
                  </p>
                </div>
                <p className="text-xs opacity-70">{new Date(o.created_at).toLocaleString()}</p>
              </div>

              <div className="mt-3 border-t border-[#c9b98f] pt-3">
                {o.items.map((i) => (
                  <p key={i.id} className="text-sm">
                    {i.name} × {i.qty} — Rs. {i.price * i.qty}
                  </p>
                ))}
                {o.payment_reference && (
  <p className="text-sm mt-2">
    JazzCash Transaction ID: <b>{o.payment_reference}</b>
  </p>
)}
                <p className="mt-2 font-semibold">
                  Total: Rs. {o.total} (delivery Rs. {o.delivery_charge} shamil) — {o.payment_method}
                </p>
              </div>

              <div className="mt-3 flex items-center gap-2">
                <span className="text-sm">Status:</span>
                <select
                  value={o.status}
                  onChange={(e) => changeStatus(o.id, e.target.value)}
                  className="border border-[#c9b98f] rounded px-2 py-1 bg-white text-sm"
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                <button
  onClick={() => handleDelete(o.id)}
  className="ml-auto text-sm text-red-700"
>
  Delete
</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}