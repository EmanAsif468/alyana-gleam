import FadeIn from "./FadeIn";

export default function PageHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <section className="py-16 sm:py-20 px-6 text-center">
      <FadeIn>
        <p className="tracking-[0.4em] text-xs sm:text-sm text-[#c9a45c]">{eyebrow}</p>
      </FadeIn>
      <FadeIn delay={0.15}>
        <h1 className="font-display text-4xl md:text-6xl tracking-[0.15em] mt-4">{title}</h1>
      </FadeIn>
      {subtitle && (
        <FadeIn delay={0.3}>
          <p className="mt-6 italic text-base sm:text-lg max-w-2xl mx-auto opacity-90">{subtitle}</p>
        </FadeIn>
      )}
    </section>
  );
}
