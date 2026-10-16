import FadeIn from "./FadeIn";
import ProductCard, { type CardProduct } from "./ProductCard";
import WishlistButton from "./WishlistButton";

export default function ProductGrid({ products }: { products: CardProduct[] }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8">
      {products.map((p, index) => (
        <FadeIn key={p.id} delay={(index % 3) * 0.1} className="h-full">
          <div className="relative h-full">
            <ProductCard product={p} />
            <div className="absolute top-3 right-3 z-10">
              <WishlistButton id={String(p.id)} />
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}