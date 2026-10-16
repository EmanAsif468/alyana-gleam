import type { Metadata } from "next";
import PageHeader from "../../components/PageHeader";

export const metadata: Metadata = {
  title: "Shipping & Returns — Alyana Gleam",
  description: "Delivery time, charges, Cash on Delivery and return policy of Alyana Gleam.",
};

const sections = [
  {
    title: "Delivery",
    text: "We deliver all over Pakistan. Orders are usually dispatched within 1–2 working days and reach you in 3–5 working days.",
  },
  {
    title: "Delivery charges",
    text: "Delivery charges are Rs. 200 per order. (Apni asli charges yahan likho.)",
  },
  {
    title: "Cash on Delivery",
    text: "Cash on Delivery is available nationwide. Please keep the exact amount ready when the rider arrives.",
  },
  {
    title: "Returns & exchange",
    text: "If you receive a damaged or wrong item, contact us within 48 hours of delivery with photos and we will replace it. Used items cannot be returned.",
  },
  {
    title: "Contact us",
    text: "For any question about your order, message us on WhatsApp or use the Contact page.",
  },
];

export default function ShippingReturnsPage() {
  return (
    <main className="flex-1 pattern-bg text-[#f3e9d8]">
      <PageHeader
        eyebrow="YOUR ORDER"
        title="SHIPPING & RETURNS"
        subtitle="Everything you need to know about delivery and returns."
      />
      <section className="max-w-3xl mx-auto px-6 pb-20 space-y-6">
        {sections.map((s) => (
          <div key={s.title} className="rounded-3xl bg-[#f3e9d8] text-[#3b4226] p-8">
            <h2 className="font-display text-2xl tracking-wide">{s.title}</h2>
            <p className="mt-3 leading-relaxed">{s.text}</p>
          </div>
        ))}
      </section>
    </main>
  );
}