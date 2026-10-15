import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "../../components/FadeIn";
import PageHeader from "../../components/PageHeader";

export const metadata: Metadata = {
  title: "About Us — Alyana Gleam",
  description: "Alyana Gleam is a Pakistani jewellery brand offering elegant, affordable earrings, necklaces, bracelets, rings, anklets and hand cuffs.",
};

const values = [
  {
    title: "Elegance for Everyone",
    text: "Beautiful jewellery shouldn't be a luxury. We keep our prices friendly so you can shine every day.",
  },
  {
    title: "Handpicked Designs",
    text: "Every piece is chosen for its finish, comfort and timeless style.",
  },
  {
    title: "Made for Gifting",
    text: "Birthdays, Eid, weddings or just because — our pieces make thoughtful gifts for the women you love.",
  },
];

export default function AboutPage() {
  return (
    <main className="flex-1 pattern-bg text-[#f3e9d8]">
      <PageHeader eyebrow="OUR STORY" title="ABOUT US" subtitle="A little gleam, made for you ✨" />

      <section className="max-w-4xl mx-auto px-6 pb-16">
        <FadeIn>
          <div className="bg-[#f3e9d8] text-[#3b4226] rounded-2xl p-8 sm:p-12 space-y-5 leading-relaxed">
            <h2 className="font-display text-3xl tracking-[0.15em]">Who we are</h2>
            <p>
              <strong>Alyana Gleam</strong> is an online jewellery store from Pakistan. We bring you
              elegant artificial jewellery — <strong>earrings, necklaces, bracelets, rings, anklets and hand cuffs</strong> — that
              look graceful, feel light and stay within budget.
            </p>
            <p>
              We started Alyana Gleam with a simple idea: every woman deserves something that makes her
              feel special. Whether you are dressing up for a wedding, heading to college or the office, or
              looking for the perfect gift, there is a little gleam here for you.
            </p>
            <p>
              Ordering is easy — add your favourite pieces to the cart, choose Cash on Delivery or
              JazzCash, and we deliver to your doorstep anywhere in Pakistan.
            </p>
          </div>
        </FadeIn>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <FadeIn>
          <h2 className="font-display text-3xl tracking-[0.3em] text-center mb-10">WHAT WE STAND FOR</h2>
        </FadeIn>
        <div className="grid gap-6 sm:grid-cols-3">
          {values.map((v, i) => (
            <FadeIn key={v.title} delay={i * 0.12} className="h-full">
              <div className="h-full rounded-xl border border-[#c9a45c]/50 bg-[#3b4226]/60 p-8 text-center">
                <h3 className="font-display text-xl tracking-[0.1em] text-[#c9a45c]">{v.title}</h3>
                <p className="mt-3 text-sm opacity-90 leading-relaxed">{v.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/shop" className="inline-block bg-[#f3e9d8] text-[#3b4226] rounded-full px-8 py-3 tracking-[0.2em] text-sm">
            EXPLORE THE COLLECTION
          </Link>
        </div>
      </section>
    </main>
  );
}
