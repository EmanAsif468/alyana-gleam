import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "../../components/FadeIn";
import PageHeader from "../../components/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy — Alyana Gleam",
  description: "How Alyana Gleam collects, uses and protects your information.",
};

const sections = [
  {
    title: "Information we collect",
    body: [
      "When you place an order we collect your name, email address, phone number, delivery address and city, along with the items you ordered and your chosen payment method. For JazzCash payments we also store the transaction ID you enter.",
      "If you contact us through the contact form, we collect your name, email, phone number (optional) and your message.",
      "Your shopping cart is saved in your own browser on your device so it is still there when you come back.",
    ],
  },
  {
    title: "How we use your information",
    body: [
      "We use your information to process and deliver your order, to confirm your payment, to contact you about your order, and to reply to your messages.",
    ],
  },
  {
    title: "Sharing your information",
    body: [
      "We do not sell your personal information. We share the details needed for delivery (such as your name, phone number and address) with the courier who delivers your parcel.",
      "Our website and database are run on trusted service providers that store data on our behalf.",
    ],
  },
  {
    title: "Payments",
    body: [
      "JazzCash payments are made in your own JazzCash app to our account. We only store the transaction ID so we can verify your payment. We never ask for your card details, JazzCash PIN or passwords.",
    ],
  },
  {
    title: "Data security",
    body: [
      "We take reasonable steps to keep your information safe and only our admin can view orders and messages. No method of storage or transmission over the internet is completely secure, so we cannot guarantee absolute security.",
    ],
  },
  {
    title: "Your choices",
    body: [
      "You can ask us to correct or delete the personal information we hold about you by contacting us.",
    ],
  },
  {
    title: "Changes to this policy",
    body: [
      "We may update this policy from time to time. The latest version will always be on this page.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="flex-1 pattern-bg text-[#f3e9d8]">
      <PageHeader
        eyebrow="YOUR PRIVACY"
        title="PRIVACY POLICY"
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
              Questions about this policy?{" "}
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