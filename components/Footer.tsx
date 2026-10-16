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
      <div className="text-center text-xs pb-6 space-y-3">
  <div className="flex justify-center gap-5 text-sm">
    <a
      href="https://instagram.com/https://www.instagram.com/alyana_gleam?vrfl=bDVkbnhtdWIxanBl"
      target="_blank"
      rel="noopener noreferrer"
      className="opacity-80 hover:opacity-100 hover:text-[#c9a45c]"
    >
      Instagram
    </a>
    
  </div>

  <div className="flex flex-wrap justify-center gap-4 opacity-80">
    <Link href="/terms" className="hover:opacity-100 hover:text-[#c9a45c]">
      Terms & Conditions
    </Link>
    <span className="opacity-40">|</span>
    <Link href="/privacy" className="hover:opacity-100 hover:text-[#c9a45c]">
      Privacy Policy
    </Link>
    <span className="opacity-40">|</span>
    <Link href="/shipping-returns" className="hover:opacity-100 hover:text-[#c9a45c]">
      Shipping & Returns
    </Link>
  </div>

  <p className="opacity-60">© Alyana Gleam. All rights reserved.</p>
</div>
    </footer>
  );
}
