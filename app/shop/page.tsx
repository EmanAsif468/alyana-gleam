
import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabase";
import PageHeader from "../../components/PageHeader";
import ProductGrid from "../../components/ProductGrid";
import { categories } from "../../lib/categories";
import BannerMarquee from "../../components/BannerMarquee";
export const metadata: Metadata = {
  title: "Shop Jewellery — Alyana Gleam",
  description: "Browse Alyana Gleam earrings, necklaces, bracelets, rings, anklets and hand cuffs. Cash on Delivery all over Pakistan.",
};

const PAGE_SIZE = 6; // ek page par kitne products

const filters = [{ label: "All Products", value: "" }, ...categories];

function pageHref(category: string, page: number) {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return qs ? `/shop?${qs}` : "/shop";
}

function pageList(current: number, total: number) {
  const set = new Set([1, total, current - 1, current, current + 1]);
  const nums = [...set].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const out: (number | "...")[] = [];
  nums.forEach((n, i) => {
    if (i > 0 && n - nums[i - 1] > 1) out.push("...");
    out.push(n);
  });
  return out;
}

const pageBtn =
  "min-w-10 h-10 px-3 inline-flex items-center justify-center rounded-full border text-sm transition";

async function Collection({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; page?: string }>;
}) {
  const { category, page } = await searchParams;
  const active = filters.find((c) => c.value && c.value === category)?.value ?? "";
  const current = Math.max(1, parseInt(page ?? "1", 10) || 1);
  const from = (current - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  let query = supabase
    .from("products")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(from, to);
  if (active) query = query.eq("category", active);
  const { data: products, count, error } = await query;

  const totalPages = Math.max(1, Math.ceil((count ?? 0) / PAGE_SIZE));

  return (
    <>
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {filters.map((c) => (
          <Link
            key={c.label}
            href={pageHref(c.value, 1)}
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
        <p className="text-center">product cannot be loaded.</p>
      ) : !products || products.length === 0 ? (
        <div className="text-center opacity-80">
          <p>No products available in this category.</p>
          {current > 1 && (
            <Link href={pageHref(active, 1)} className="underline mt-3 inline-block">
              Back to first page
            </Link>
          )}
        </div>
      ) : (
        <>
          <ProductGrid products={products} />

          {totalPages > 1 && (
            <nav
              className="mt-12 flex flex-wrap items-center justify-center gap-2"
              aria-label="Pagination"
            >
              {current > 1 && (
                <Link
                  href={pageHref(active, current - 1)}
                  className={`${pageBtn} border-[#f3e9d8]/50 hover:bg-[#f3e9d8]/10`}
                >
                  ← Prev
                </Link>
              )}
              {pageList(current, totalPages).map((n, i) =>
                n === "..." ? (
                  <span key={`dots-${i}`} className="px-2">
                    ...
                  </span>
                ) : (
                  <Link
                    key={n}
                    href={pageHref(active, n)}
                    className={`${pageBtn} ${
                      n === current
                        ? "bg-[#f3e9d8] text-[#3b4226] border-[#f3e9d8]"
                        : "border-[#f3e9d8]/50 hover:bg-[#f3e9d8]/10"
                    }`}
                  >
                    {n}
                  </Link>
                )
              )}
              {current < totalPages && (
                <Link
                  href={pageHref(active, current + 1)}
                  className={`${pageBtn} border-[#f3e9d8]/50 hover:bg-[#f3e9d8]/10`}
                >
                  Next →
                </Link>
              )}
            </nav>
          )}
        </>
      )}
    </>
  );
}

export default function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; page?: string }>;
}) {
  return (
    <main className="flex-1 pattern-bg text-[#f3e9d8]">
      <PageHeader
        eyebrow="THE COLLECTION"
        title="SHOP"
        subtitle="Earrings, necklaces, bracelets, rings, anklets and hand cuffs — pick a category and find your gleam."
      />
       <BannerMarquee />
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <Suspense fallback={<p className="text-center">Loading...</p>}>
          <Collection searchParams={searchParams} />
        </Suspense>
      </section>
    </main>
  );
}