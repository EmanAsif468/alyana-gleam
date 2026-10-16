"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "../../lib/supabase";
import { categories } from "../../lib/categories";

type Product = {
  id: string;
  name: string;
  price: number;
  description: string | null;
  image_url: string | null;
};

type SubmitLike = { preventDefault: () => void };

function Dashboard({ session }: { session: Session }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("earrings");
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function loadProducts() {
    const { data } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });
    setProducts((data as Product[]) ?? []);
  }

  useEffect(() => {
    loadProducts();
  }, []);

  async function handleAdd(e: SubmitLike) {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    let imageUrl: string | null = null;

    if (file) {
      const safeName = file.name.replace(/[^a-zA-Z0-9.]/g, "-");
      const path = `${Date.now()}-${safeName}`;
      const { error: uploadError } = await supabase.storage
        .from("product-images")
        .upload(path, file);
      if (uploadError) {
        setMessage("Photo upload fail: " + uploadError.message);
        setSaving(false);
        return;
      }
      imageUrl = supabase.storage.from("product-images").getPublicUrl(path).data.publicUrl;
    }

    const { error } = await supabase.from("products").insert({
      name,
      price: Number(price),
      description,
      image_url: imageUrl,
      category,
    });

    if (error) {    } else {
      setMessage("Product add ho gaya!");
      setName("");
      setPrice("");
      setDescription("");
      setFile(null);
      (document.getElementById("photo") as HTMLInputElement).value = "";
      loadProducts();
    }
    setSaving(false);
  }

  async function handleDelete(id: string) {
    if (!confirm("Is product ko delete karna hai?")) return;
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) setMessage("Delete fail: " + error.message);
    else loadProducts();
  }

  const input = "w-full border border-[#c9b98f] rounded px-3 py-2 bg-white";

  return (
    <main className="min-h-screen bg-[#4a5233] text-[#f3e9d8] p-6 md:p-10">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl tracking-[0.2em]">ADMIN PANEL</h1>
          <button
            onClick={() => supabase.auth.signOut()}
            className="border border-[#f3e9d8] rounded px-4 py-1 text-sm"
          >
            Logout
          </button>
        </div>
        <p className="text-sm opacity-70 mt-1">{session.user.email}</p>
        <Link href="/admin/orders" className="inline-block mt-3 border border-[#f3e9d8] rounded px-4 py-1 text-sm">
  View orders
</Link>
<Link href="/admin/messages" className="inline-block mt-3 ml-3 border border-[#f3e9d8] rounded px-4 py-1 text-sm">
  View messages
</Link>

        <form onSubmit={handleAdd} className="mt-8 bg-[#f3e9d8] text-[#3b4226] rounded-xl p-6 space-y-4">
          <h2 className="text-lg tracking-[0.15em]">NEW PRODUCT</h2>
          <input className={input} placeholder="Product name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input className={input} type="number" placeholder="Price (Rs.)" value={price} onChange={(e) => setPrice(e.target.value)} required />
          <textarea className={input} placeholder="Description" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
          <select className={input} value={category} onChange={(e) => setCategory(e.target.value)}>
  {categories.map((c) => (
    <option key={c.value} value={c.value}>{c.label}</option>
  ))}
</select>
          <input id="photo" className={input} type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
          {message && <p className="text-sm">{message}</p>}
          <button type="submit" disabled={saving} className="w-full bg-[#4a5233] text-[#f3e9d8] rounded py-2 disabled:opacity-50">
            {saving ? "Saving..." : "Add product"}
          </button>
        </form>

        <h2 className="mt-10 mb-4 tracking-[0.15em]">ALL PRODUCTS ({products.length})</h2>
        <div className="space-y-3">
          {products.map((p) => (
            <div key={p.id} className="flex items-center gap-4 bg-[#f3e9d8] text-[#3b4226] rounded-lg p-3">
              {p.image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.image_url} alt={p.name} className="w-16 h-16 object-cover rounded" />
              ) : (
                <div className="w-16 h-16 bg-[#e4d6bb] rounded" />
              )}
              <div className="flex-1">
                <p className="font-semibold">{p.name}</p>
                <p className="text-sm">Rs. {p.price}</p>
              </div>
              <Link href={`/admin/edit/${p.id}`} className="text-sm underline mr-4">Edit</Link>
<button onClick={() => handleDelete(p.id)} className="text-sm text-red-700">
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  async function handleLogin(e: SubmitLike) {
    e.preventDefault();
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
  }

  if (loading) {
    return <main className="min-h-screen bg-[#4a5233] text-[#f3e9d8] p-10">Loading...</main>;
  }

  if (!session) {
    return (
      <main className="min-h-screen bg-[#4a5233] text-[#f3e9d8] flex items-center justify-center px-6">
        <form onSubmit={handleLogin} className="w-full max-w-sm bg-[#f3e9d8] text-[#3b4226] rounded-xl p-8 space-y-4">
          <h1 className="text-2xl tracking-[0.2em] text-center">ADMIN LOGIN</h1>
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-[#c9b98f] rounded px-3 py-2 bg-white" required />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border border-[#c9b98f] rounded px-3 py-2 bg-white" required />
          {error && <p className="text-red-700 text-sm">{error}</p>}
          <button type="submit" className="w-full bg-[#4a5233] text-[#f3e9d8] rounded py-2">Login</button>
        </form>
      </main>
    );
  }

  return <Dashboard session={session} />;
}