import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase } from "../../../lib/supabase";
import { categories } from "../../../lib/categories";
import AddToCart from "../../../components/AddToCart";
import FadeIn from "../../../components/FadeIn";

async function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data: product } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!product) notFound();

  const categoryLabel = categories.find((c) => c.value === product.category)?.label;
  const outOfStock = product.in_stock === false;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <FadeIn>
        {product.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full aspect-square object-cover rounded-2xl"
          />
        ) : (
          <div className="w-full aspect-square bg-[#e4d6bb] rounded-2xl" />
        )}
      </FadeIn>

      <FadeIn delay={0.15}>
        <div>
          {categoryLabel && (
            <Link
              href={`/shop?category=${product.category}`}
              className="text-xs tracking-[0.3em] uppercase text-[#c9a45c]"
            >
              {categoryLabel}
            </Link>
          )}
          <h1 className="font-display text-3xl sm:text-4xl tracking-[0.1em] mt-2">
            {product.name}
          </h1>
          <p className="mt-4 text-2xl font-semibold text-[#c9a45c]">Rs. {product.price}</p>

          {product.description && (
            <p className="mt-6 whitespace-pre-line leading-relaxed opacity-90">
              {product.description}
            </p>
          )}

          <div className="mt-6 border border-[#c9a45c]/30 rounded-xl p-4 text-sm space-y-1 opacity-90">
            <p>Delivery: All over Pakistan · Rs. 200</p>
            <p>Payment: Cash on Delivery or JazzCash</p>
          </div>

          <div className="mt-6 max-w-xs [&_button]:bg-[#f3e9d8] [&_button]:text-[#3b4226]">
            {outOfStock ? (
              <p className="border border-[#f3e9d8]/50 rounded px-4 py-2 text-center">
                Out of stock
              </p>
            ) : (
              <AddToCart
                product={{
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  image_url: product.image_url,
                }}
              />
            )}
          </div>
        </div>
      </FadeIn>
    </div>
  );
}

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <main className="flex-1 pattern-bg text-[#f3e9d8]">
      <section className="max-w-5xl mx-auto px-6 py-10 sm:py-14">
        <Link href="/shop" className="text-sm opacity-80 hover:text-[#c9a45c]">
          ← Back to shop
        </Link>
        <div className="mt-6">
          <Suspense fallback={<p>Loading...</p>}>
            <ProductDetail params={params} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}