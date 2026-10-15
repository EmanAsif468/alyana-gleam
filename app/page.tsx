import { Suspense } from "react";
import Link from "next/link";
import { supabase } from "../lib/supabase";
import AddToCart from "../components/AddToCart";
import CartLink from "../components/CartLink";
import FadeIn from "../components/FadeIn";

const categories = [
  { label: "All Products", value: "" },
  { label: "Earrings", value: "earrings" },
  { label: "Necklaces", value: "necklaces" },
  { label: "Bracelets", value: "bracelets" },
];

async function Collection({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const active = categories.find((c) => c.value && c.value === category)?.value ?? "";

  let query = supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });
  if (active) query = query.eq("category", active);
  const { data: products, error } = await query;

  return (
    <>
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {categories.map((c) => (
          <Link
            key={c.label}
            href={c.value ? `/?category=${c.value}` : "/"}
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
      ) : products && products.length === 0 ? (
        <p className="text-center opacity-80">Is category mein abhi koi product nahi hai.</p>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8">
          {products?.map((p, index) => (
            <FadeIn key={p.id} delay={(index % 3) * 0.12} className="h-full">
              <div className="bg-[#f3e9d8] text-[#3b4226] rounded-xl p-3 sm:p-6 h-full flex flex-col flex flex-col transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
                {p.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.image_url} alt={p.name} className="aspect-square w-full object-cover rounded-lg mb-4" />
                ) : (
                  <div className="aspect-square bg-[#e4d6bb] rounded-lg mb-4" />
                )}
                <h3 className="text-sm sm:text-xl">{p.name}</h3>
                <p className="text-xs sm:text-sm opacity-80 mt-1">{p.description}</p>
                <p className="mt-2 text-sm sm:text-base font-semibold text-[#9a7a35]">Rs. {p.price}</p>
                <div className="mt-auto">
  <AddToCart product={{ id: p.id, name: p.name, price: p.price, image_url: p.image_url }} />
</div>
              </div>
            </FadeIn>
          ))}
        </div>
      )}
    </>
  );
}

export default function Home({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <main className="min-h-screen pattern-bg text-[#f3e9d8]">
      <CartLink />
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
          <p className="tracking-[0.4em] text-sm text-[#c9a45c]">JEWELLERY</p>
        </FadeIn>
        <FadeIn delay={0.2}>
          <h1 className="text-5xl md:text-7xl tracking-[0.2em] mt-4">ALYANA</h1>
        </FadeIn>
        <FadeIn delay={0.4}>
          <h2 className="text-2xl md:text-3xl tracking-[0.5em] mt-2">GLEAM</h2>
        </FadeIn>
        <FadeIn delay={0.7}>
          <p className="mt-8 italic text-lg">A little gleam, made for you ✨</p>
        </FadeIn>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <FadeIn>
          <h2 className="text-2xl tracking-[0.3em] text-center mb-10">COLLECTION</h2>
        </FadeIn>
        <Suspense fallback={<p className="text-center">Loading...</p>}>
          <Collection searchParams={searchParams} />
        </Suspense>
      </section>
    </main>
  );
}