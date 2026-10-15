import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "../../components/ContactForm";
import FadeIn from "../../components/FadeIn";
import PageHeader from "../../components/PageHeader";

export const metadata: Metadata = {
  title: "Contact Us — Alyana Gleam",
  description: "Get in touch with Alyana Gleam for orders, custom requests or any questions.",
};

export default function ContactPage() {
  return (
    <main className="flex-1 pattern-bg text-[#f3e9d8]">
      <PageHeader
        eyebrow="GET IN TOUCH"
        title="CONTACT US"
        subtitle="Questions about a product, your order or bulk/gift orders? We'd love to hear from you."
      />
      <section className="max-w-5xl mx-auto px-6 pb-20 grid gap-8 md:grid-cols-5">
        <FadeIn className="md:col-span-2">
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl tracking-[0.15em] text-[#c9a45c]">We&apos;re here to help</h2>
              <p className="mt-3 opacity-90 leading-relaxed">
                Fill in the form and our team will reply as soon as possible.
              </p>
            </div>
            <div>
              <p className="text-sm tracking-[0.3em] text-[#c9a45c]">DELIVERY</p>
              <p className="mt-2 opacity-90">All over Pakistan · Rs. 200 flat delivery charge</p>
            </div>
            <div>
              <p className="text-sm tracking-[0.3em] text-[#c9a45c]">PAYMENT</p>
              <p className="mt-2 opacity-90">Cash on Delivery or JazzCash</p>
            </div>
            <p className="opacity-90">
              Quick answers are on our{" "}
              <Link href="/faq" className="underline text-[#c9a45c]">
                FAQ page
              </Link>
              .
            </p>
          </div>
        </FadeIn>
        <FadeIn delay={0.15} className="md:col-span-3">
          <div className="bg-[#f3e9d8] text-[#3b4226] rounded-2xl p-6 sm:p-8">
            <ContactForm />
          </div>
        </FadeIn>
      </section>
    </main>
  );
}
