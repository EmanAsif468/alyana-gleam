import FeaturedProducts from "../components/FeaturedProducts";
import { Suspense } from "react";
import Link from "next/link";
import { supabase } from "../lib/supabase";
import FadeIn from "../components/FadeIn";
import ProductGrid from "../components/ProductGrid";
import { categories } from "../lib/categories";



const promises = [
  { title: "Cash on Delivery", text: "Pay when your parcel arrives, or use JazzCash." },
  { title: "Nationwide Delivery", text: "We deliver to every city in Pakistan." },
  { title: "Carefully Packed", text: "Every piece is checked and packed with love." },
  { title: "Affordable Prices", text: "Elegant jewellery that doesn't break the bank." },
];

async function NewArrivals() {
  const { data: products, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(6);

  if (error) return <p className="text-center">product cannot be loaded.</p>;
  if (!products || products.length === 0)
    return <p className="text-center opacity-80">New pieces coming soon.</p>;
  return <ProductGrid products={products} />;
}

export default function Home() {
  return (
    <main className="flex-1 pattern-bg text-[#f3e9d8]">
      <section className="py-20 px-6 text-center">
        <FadeIn>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.jpeg"
            alt="Alyana Gleam logo"
            className="mx-auto mb-6 h-28 w-28 rounded-full object-cover sm:h-36 sm:w-36"
          />
        </FadeIn>
        <FadeIn>
          <p className="tracking-[0.4em] text-sm text-[#c9a45c]">ARTIFICIAL JEWELLERY</p>
        </FadeIn>
        <FadeIn delay={0.2}>
          <h1 className="font-display text-5xl md:text-7xl tracking-[0.2em] mt-4">ALYANA</h1>
        </FadeIn>
        <FadeIn delay={0.4}>
          <h2 className="font-display text-2xl md:text-3xl tracking-[0.5em] mt-2">GLEAM</h2>
        </FadeIn>
        <FadeIn delay={0.7}>
          <p className="mt-8 italic text-lg">A little gleam, made for you ✨</p>
          <p className="mt-4 max-w-xl mx-auto opacity-90 leading-relaxed">
            Elegant earrings, necklaces, bracelets, rings, anklets and hand cuffs for everyday wear, parties and gifting —
            delivered to your doorstep anywhere in Pakistan.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/shop" className="bg-[#f3e9d8] text-[#3b4226] rounded-full px-8 py-3 tracking-[0.2em] text-sm">
              SHOP NOW
            </Link>
            <Link href="/about" className="border border-[#f3e9d8]/60 rounded-full px-8 py-3 tracking-[0.2em] text-sm hover:bg-[#f3e9d8]/10">
              OUR STORY
            </Link>
          </div>
        </FadeIn>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <FadeIn>
          <h2 className="font-display text-3xl tracking-[0.3em] text-center mb-10">SHOP BY CATEGORY</h2>
        </FadeIn>
        <div className="grid gap-4 sm:gap-6 grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <FadeIn key={c.value} delay={(i % 3) * 0.12} className="h-full">
              <Link
                href={`/shop?category=${c.value}`}
                className="block h-full rounded-xl border border-[#c9a45c]/50 bg-[#3b4226]/60 p-5 sm:p-8 text-center transition hover:-translate-y-1 hover:border-[#c9a45c]"
              >
                <h3 className="font-display text-lg sm:text-2xl tracking-[0.15em] sm:tracking-[0.2em]">{c.label.toUpperCase()}</h3>
                <p className="mt-3 text-xs sm:text-sm opacity-80 leading-relaxed">{c.text}</p>
                <p className="mt-5 text-xs tracking-[0.3em] text-[#c9a45c]">EXPLORE →</p>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <FadeIn>
          <h2 className="font-display text-3xl tracking-[0.3em] text-center mb-10">NEW ARRIVALS</h2>
        </FadeIn>
        <Suspense fallback={<p className="text-center">Loading...</p>}>
          <NewArrivals />
        </Suspense>
        <div className="mt-10 text-center">
          <Link href="/shop" className="inline-block border border-[#f3e9d8]/60 rounded-full px-8 py-3 tracking-[0.2em] text-sm hover:bg-[#f3e9d8]/10">
            VIEW ALL PRODUCTS
          </Link>
        </div>
      </section>

      <section className="bg-[#f3e9d8] text-[#3b4226] py-16 px-6">
        <div className="max-w-6xl mx-auto grid gap-8 grid-cols-2 lg:grid-cols-4 text-center">
          {promises.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.1}>
              <h3 className="font-display text-xl tracking-[0.1em]">{p.title}</h3>
              <p className="mt-2 text-sm opacity-80">{p.text}</p>
            </FadeIn>
          ))}
        </div>
      </section>
    </main>
  );
}
