"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabase";
import { useWishlist } from "../../lib/wishlist";
import PageHeader from "../../components/PageHeader";
import ProductGrid from "../../components/ProductGrid";

export default function WishlistPage() {
  const { ids } = useWishlist();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (ids.length === 0) {
        setProducts([]);
        setLoading(false);
        return;
      }
      const { data } = await supabase.from("products").select("*").in("id", ids);
      setProducts(data ?? []);
      setLoading(false);
    }
    load();
  }, [ids]);

  return (
    <main className="flex-1 pattern-bg text-[#f3e9d8]">
      <PageHeader
        eyebrow="YOUR FAVOURITES"
        title="WISHLIST"
        subtitle="Pieces you love, saved for later."
      />
      <section className="max-w-6xl mx-auto px-6 pb-20">
        {loading ? (
          <p className="text-center">Loading...</p>
        ) : products.length === 0 ? (
          <div className="text-center opacity-80">
            <p>Your wishlist is empty.</p>
            <Link href="/shop" className="underline mt-3 inline-block">
              Browse the shop
            </Link>
          </div>
        ) : (
          <ProductGrid products={products} />
        )}
      </section>
    </main>
  );
}