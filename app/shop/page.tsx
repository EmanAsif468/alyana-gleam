import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabase";
import PageHeader from "../../components/PageHeader";
import ProductGrid from "../../components/ProductGrid";
import { categories } from "../../lib/categories";

export const metadata: Metadata = {
  title: "Shop Jewellery — Alyana Gleam",
  description: "Browse Alyana Gleam earrings, necklaces, bracelets, rings, anklets and hand cuffs. Cash on Delivery all over Pakistan.",
};

const filters = [{ label: "All Products", value: "" }, ...categories];

async function Collection({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const active = filters.find((c) => c.value && c.value === category)?.value ?? "";

  let query = supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });
  if (active) query = query.eq("category", active);
  const { data: products, error } = await query;

  return (
    <>
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {filters.map((c) => (
          <Link
            key={c.label}
            href={c.value ? `/shop?category=${c.value}` : "/shop"}
            scroll={false}
            className={`px-3 py-1.5 sm:px-5 sm:py-2 rounded-full border text-xs sm:text-sm tracking-[0.05em] sm:tracking-[0.15em] transition ${
              active === c.value
                ? "bg-[#f3e9d8] text-[#3b4226] border-[#f3e9d8]"
                : "border-[#f3e9d8]/50 hover:bg-[#f3e9d8]/10"
            }`}
          >
            {c.label}
          </Link>
        ))}
      </div>

      {error ? (
        <p className="text-center">Products load nahi ho sakay.</p>
      ) : !products || products.length === 0 ? (
        <p className="text-center opacity-80">Is category mein abhi koi product nahi hai.</p>
      ) : (
        <ProductGrid products={products} />
      )}
    </>
  );
}

export default function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <main className="flex-1 pattern-bg text-[#f3e9d8]">
      <PageHeader
        eyebrow="THE COLLECTION"
        title="SHOP"
        subtitle="Earrings, necklaces, bracelets, rings, anklets and hand cuffs — pick a category and find your gleam."
      />
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <Suspense fallback={<p className="text-center">Loading...</p>}>
          <Collection searchParams={searchParams} />
        </Suspense>
      </section>
    </main>
  );
}
