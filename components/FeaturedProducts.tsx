import { Suspense } from "react";
import Link from "next/link";
import { supabase } from "../lib/supabase";
import ProductSlider from "./ProductSlider";
import FadeIn from "./FadeIn";

async function Latest() {
  const { data: products } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(12);

  if (!products || products.length === 0) return null;
  return <ProductSlider products={products} />;
}

export default function FeaturedProducts() {
  return (
    <section className="py-14">
      <FadeIn>
        <div className="text-center px-6 mb-10">
          <p className="text-xs tracking-[0.4em] text-[#c9a45c]">NEW ARRIVALS</p>
          <h2 className="font-display text-3xl sm:text-4xl tracking-[0.2em] mt-3">OUR COLLECTION</h2>
        </div>
      </FadeIn>

      <Suspense fallback={<p className="text-center">Loading...</p>}>
        <Latest />
      </Suspense>

      <div className="text-center mt-10">
        <Link
          href="/shop"
          className="inline-block border border-[#f3e9d8]/60 rounded-full px-8 py-2.5 text-sm tracking-[0.2em] hover:bg-[#f3e9d8] hover:text-[#3b4226] transition"
        >
          VIEW ALL PRODUCTS
        </Link>
      </div>
    </section>
  );
}