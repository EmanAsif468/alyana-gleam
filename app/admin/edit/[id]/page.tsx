"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "../../../../lib/supabase";
import { categories } from "../../../../lib/categories";

type SubmitLike = { preventDefault: () => void };

function EditProductForm() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params.id;

  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("earrings");
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function load() {
      const { data: sessionData } = await supabase.auth.getSession();
      if (!sessionData.session) {
        setLoading(false);
        return;
      }
      setLoggedIn(true);
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", id)
        .single();
      if (error || !data) {
        setMessage("Product nahi mila.");
      } else {
        setName(data.name);
        setPrice(String(data.price));
        setDescription(data.description ?? "");
        setCategory(data.category ?? "earrings");
        setCurrentImage(data.image_url);
      }
      setLoading(false);
    }
    load();
  }, [id]);

  async function handleSave(e: SubmitLike) {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    let imageUrl = currentImage;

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

    const { data, error } = await supabase
      .from("products")
      .update({
        name,
        price: Number(price),
        description,
        category,
        image_url: imageUrl,
      })
      .eq("id", id)
      .select();

    if (error) {
      setMessage("Save fail: " + error.message);
      setSaving(false);
      return;
    }
    if (!data || data.length === 0) {
      setMessage("Save nahi hua. Dobara login karke try karo.");
      setSaving(false);
      return;
    }

    router.push("/admin");
  }

  const input = "w-full border border-[#c9b98f] rounded px-3 py-2 bg-white";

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
        <h1 className="text-2xl tracking-[0.2em] mt-4 mb-8">EDIT PRODUCT</h1>

        <form onSubmit={handleSave} className="bg-[#f3e9d8] text-[#3b4226] rounded-xl p-6 space-y-4">
          <input className={input} placeholder="Product name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input className={input} type="number" placeholder="Price (Rs.)" value={price} onChange={(e) => setPrice(e.target.value)} required />
          <textarea className={input} placeholder="Description" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
          <select className={input} value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>

          <div>
            <p className="text-sm mb-2">Current photo</p>
            {currentImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={currentImage} alt={name} className="w-24 h-24 object-cover rounded" />
            ) : (
              <div className="w-24 h-24 bg-[#e4d6bb] rounded" />
            )}
            <p className="text-sm mt-3 mb-1">Nayi photo lagani ho to chuno (warna khali chhor do)</p>
            <input className={input} type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
          </div>

          {message && <p className="text-sm text-red-700">{message}</p>}
          <button type="submit" disabled={saving} className="w-full bg-[#4a5233] text-[#f3e9d8] rounded py-2 disabled:opacity-50">
            {saving ? "Saving..." : "Save changes"}
          </button>
        </form>
      </div>
    </main>
  );
}
export default function EditProductPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#4a5233] text-[#f3e9d8] p-10">Loading...</main>
      }
    >
      <EditProductForm />
    </Suspense>
  );
}