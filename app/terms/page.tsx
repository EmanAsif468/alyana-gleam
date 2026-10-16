import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "../../components/FadeIn";
import PageHeader from "../../components/PageHeader";

export const metadata: Metadata = {
  title: "Terms & Conditions — Alyana Gleam",
  description: "The terms for ordering and delivery from Alyana Gleam.",
};

const sections = [
  {
    title: "Orders",
    body: [
      "Placing an order on our website is a request to buy. We may contact you by phone or message to confirm it. We can cancel an order if the details are incomplete, the item is out of stock, or a payment cannot be verified.",
    ],
  },
  {
    title: "Prices and payment",
    body: [
      "All prices are in Pakistani Rupees (Rs.). A flat delivery charge of Rs. 200 applies to every order.",
      "You can pay by Cash on Delivery or JazzCash. JazzCash orders are confirmed after we verify the transaction ID and amount. If the transaction ID is wrong or the amount is incorrect, the order may be cancelled.",
    ],
  },
  {
    title: "Delivery",
    body: [
      "We deliver all over Pakistan. Delivery times are estimates and can vary by city and courier. Please give a correct address and an active phone number so the courier can reach you.",
    ],
  },
  {
    title: "Product information",
    body: [
      "Our jewellery is artificial jewellery. Photos are taken with care, but colours may look slightly different on different screens. To keep your jewellery shiny for longer, keep it away from water, perfume and chemicals.",
    ],
  },
  {
    title: "Returns and exchanges",
    body: [
      "If you receive a damaged or wrong item, please contact us as soon as possible with your order details and we will do our best to resolve it.",
    ],
  },
  {
    title: "Our content",
    body: [
      "The Alyana Gleam name, logo, photos and text on this website belong to Alyana Gleam and may not be copied or used without our permission.",
    ],
  },
  {
    title: "Changes to these terms",
    body: [
      "We may update these terms from time to time. The latest version will always be on this page.",
    ],
  },
];

export default function TermsPage() {
  return (
    <main className="flex-1 pattern-bg text-[#f3e9d8]">
      <PageHeader
        eyebrow="GOOD TO KNOW"
        title="TERMS & CONDITIONS"
        subtitle="Last updated: October 2026"
      />
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <FadeIn>
          <div className="bg-[#f3e9d8] text-[#3b4226] rounded-2xl p-6 sm:p-10 space-y-8">
            {sections.map((s) => (
              <div key={s.title}>
                <h2 className="font-display text-xl tracking-[0.1em]">{s.title}</h2>
                {s.body.map((p, i) => (
                  <p key={i} className="mt-3 leading-relaxed opacity-90">
                    {p}
                  </p>
                ))}
              </div>
            ))}
            <p className="opacity-90">
              Questions about these terms?{" "}
              <Link href="/contact" className="underline">
                Contact us
              </Link>
              .
            </p>
          </div>
        </FadeIn>
      </section>
    </main>
  );
}