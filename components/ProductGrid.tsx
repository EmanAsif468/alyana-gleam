import AddToCart from "./AddToCart";
import FadeIn from "./FadeIn";

type Product = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
};

export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8">
      {products.map((p, index) => (
        <FadeIn key={p.id} delay={(index % 3) * 0.12} className="h-full">
          <div className="bg-[#f3e9d8] text-[#3b4226] rounded-xl p-3 sm:p-6 h-full flex flex-col transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
            {p.image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.image_url} alt={p.name} className="aspect-square w-full object-cover rounded-lg mb-4" />
            ) : (
              <div className="aspect-square bg-[#e4d6bb] rounded-lg mb-4" />
            )}
            <h3 className="text-sm sm:text-xl">{p.name}</h3>
            <p className="text-xs sm:text-sm opacity-80 mt-1">{p.description}</p>
            <p className="mt-2 text-sm sm:text-base font-semibold text-[#9a7a35]">Rs. {p.price}</p>
            <div className="mt-auto">
              <AddToCart product={{ id: p.id, name: p.name, price: p.price, image_url: p.image_url }} />
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}
