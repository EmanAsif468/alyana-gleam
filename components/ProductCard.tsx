import Link from "next/link";
import AddToCart from "./AddToCart";
import { categories } from "../lib/categories";

export type CardProduct = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  category?: string | null;
  in_stock?: boolean | null;
};

export default function ProductCard({ product: p }: { product: CardProduct }) {
  const categoryLabel = categories.find((c) => c.value === p.category)?.label;
  const outOfStock = p.in_stock === false;

  return (
    <div className="group w-full h-full flex flex-col bg-[#f3e9d8] text-[#3b4226] rounded-2xl overflow-hidden border border-[#c9a45c]/30 transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <Link href={`/product/${p.id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-[#e4d6bb]">
          {p.image_url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={p.image_url}
              alt={p.name}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          )}
          {categoryLabel && (
            <span className="absolute top-2 left-2 bg-[#3b4226]/85 text-[#f3e9d8] text-[10px] sm:text-xs tracking-[0.15em] uppercase rounded-full px-2.5 py-1">
              {categoryLabel}
            </span>
          )}
          {outOfStock && (
            <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-white text-sm tracking-[0.2em]">
              SOLD OUT
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-col flex-1 p-3 sm:p-5">
        <Link href={`/product/${p.id}`}>
          <h3 className="font-display text-sm sm:text-lg tracking-[0.05em] line-clamp-1 hover:underline">
            {p.name}
          </h3>
        </Link>
        <p className="text-xs sm:text-sm opacity-75 mt-1 line-clamp-2 min-h-[2rem] sm:min-h-[2.5rem]">
          {p.description}
        </p>
        <p className="mt-2 text-base sm:text-lg font-semibold text-[#9a7a35]">Rs. {p.price}</p>
        <div className="mt-auto pt-3">
          {outOfStock ? (
            <p className="text-center text-sm border border-[#3b4226]/30 rounded py-1.5 opacity-70">
              Out of stock
            </p>
          ) : (
            <AddToCart
              product={{ id: p.id, name: p.name, price: p.price, image_url: p.image_url }}
            />
          )}
        </div>
      </div>
    </div>
  );
}