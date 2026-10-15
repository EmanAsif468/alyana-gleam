import Link from "next/link";
import { categories } from "../lib/categories";
import { navLinks } from "../lib/nav";

export default function Footer() {
  return (
    <footer className="bg-[#2f351e] text-[#f3e9d8] border-t border-[#c9a45c]/30">
      <div className="max-w-6xl mx-auto px-6 py-12 grid gap-10 sm:grid-cols-3">
        <div>
          <p className="font-display text-xl tracking-[0.25em]">ALYANA GLEAM</p>
          <p className="mt-3 text-sm opacity-80 leading-relaxed">
            Elegant, affordable artificial jewellery — earrings, necklaces, bracelets, rings, anklets and hand cuffs for everyday
            wear and special occasions. Delivered all over Pakistan.
          </p>
        </div>
        <div>
          <p className="text-sm tracking-[0.3em] text-[#c9a45c]">PAGES</p>
          <ul className="mt-3 space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="opacity-80 hover:opacity-100 hover:text-[#c9a45c]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm tracking-[0.3em] text-[#c9a45c]">SHOP BY CATEGORY</p>
          <ul className="mt-3 space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.value}>
                <Link href={`/shop?category=${c.value}`} className="opacity-80 hover:opacity-100 hover:text-[#c9a45c]">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm opacity-80">Cash on Delivery available nationwide.</p>
        </div>
      </div>
      <p className="text-center text-xs opacity-60 pb-6">© Alyana Gleam. All rights reserved.</p>
    </footer>
  );
}
