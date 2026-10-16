import ProductCard, { type CardProduct } from "./ProductCard";

export default function ProductSlider({ products }: { products: CardProduct[] }) {
  // kam products hon to list ko dohra dete hain taake slider khali na lage
  const base =
    products.length >= 6
      ? products
      : Array.from({ length: Math.ceil(6 / products.length) }, () => products).flat();
  const loop = [...base, ...base];
  const duration = Math.max(30, base.length * 6);

  return (
    <div className="marquee overflow-hidden">
      <div
        className="animate-marquee flex w-max"
        style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      >
        {loop.map((p, i) => (
          <div key={`${p.id}-${i}`} className="flex w-[180px] sm:w-[250px] shrink-0 pr-3 sm:pr-5">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </div>
  );
}