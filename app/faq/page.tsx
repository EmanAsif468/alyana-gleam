import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "../../components/FadeIn";
import PageHeader from "../../components/PageHeader";

export const metadata: Metadata = {
  title: "FAQ & Shipping — Alyana Gleam",
  description: "Answers about ordering, delivery, payment and jewellery care at Alyana Gleam.",
};

const faqs = [
  {
    q: "What do you sell?",
    a: "Alyana Gleam sells artificial (fashion) jewellery — earrings, necklaces, bracelets, rings, anklets and hand cuffs for everyday wear, parties and gifting.",
  },
  {
    q: "How do I place an order?",
    a: "Browse the Shop page, add the pieces you like to your cart, then go to checkout and fill in your name, phone number and delivery address.",
  },
  {
    q: "Which payment methods do you accept?",
    a: "You can pay with Cash on Delivery (COD) or send the payment through JazzCash. JazzCash details are shown at checkout.",
  },
  {
    q: "Do you deliver all over Pakistan?",
    a: "Yes, we deliver to cities all across Pakistan. A flat delivery charge of Rs. 200 is added to every order.",
  },
  {
    q: "How will I know my order is confirmed?",
    a: "You'll see a confirmation as soon as your order is placed. If we need to double-check anything, we'll reach out on the phone number you provided.",
  },
  {
    q: "How should I take care of my jewellery?",
    a: "Keep your pieces away from water, perfume and lotions, wipe them gently with a soft dry cloth, and store them in a pouch or box to keep them gleaming longer.",
  },
  {
    q: "I have another question. How can I reach you?",
    a: "Send us a message from the Contact Us page and we'll get back to you as soon as possible.",
  },
];

export default function FaqPage() {
  return (
    <main className="flex-1 pattern-bg text-[#f3e9d8]">
      <PageHeader
        eyebrow="HELP"
        title="FAQ"
        subtitle="Everything you need to know about ordering, payment and delivery."
      />
      <section className="max-w-3xl mx-auto px-6 pb-20 space-y-4">
        {faqs.map((f, i) => (
          <FadeIn key={f.q} delay={Math.min(i, 4) * 0.05}>
            <details className="group bg-[#f3e9d8] text-[#3b4226] rounded-xl p-5 sm:p-6" open={i === 0}>
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold">
                {f.q}
                <span className="text-[#9a7a35] text-xl transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm sm:text-base opacity-90 leading-relaxed">{f.a}</p>
            </details>
          </FadeIn>
        ))}
        <p className="pt-6 text-center">
          Still have questions?{" "}
          <Link href="/contact" className="underline text-[#c9a45c]">
            Contact us
          </Link>
        </p>
      </section>
    </main>
  );
}
