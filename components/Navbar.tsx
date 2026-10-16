"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "../lib/cart";
import { useWishlist } from "../lib/wishlist";
import { navLinks } from "../lib/nav";
import { categories } from "../lib/categories";

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

const linkClass = "text-sm tracking-[0.2em] uppercase transition hover:text-[#c9a45c]";

function NavItems({
  pathname,
  onNavigate,
  mobile,
}: {
  pathname: string | null;
  onNavigate?: () => void;
  mobile?: boolean;
}) {
  return (
    <>
      {navLinks.map((l) => {
        const active = isActive(pathname, l.href) ? "text-[#c9a45c]" : "";

        if (l.href === "/shop" && mobile) {
          return (
            <div key={l.href} className="flex flex-col gap-3">
              <Link href={l.href} onClick={onNavigate} className={`${linkClass} ${active}`}>
                {l.label}
              </Link>
              <div className="flex flex-col gap-3 pl-4 border-l border-[#c9a45c]/30">
                {categories.map((c) => (
                  <Link
                    key={c.value}
                    href={`/shop?category=${c.value}`}
                    onClick={onNavigate}
                    className="text-sm tracking-[0.15em] opacity-90 hover:text-[#c9a45c]"
                  >
                    {c.label}
                  </Link>
                ))}
              </div>
            </div>
          );
        }

        if (l.href === "/shop") {
          return (
            <div key={l.href} className="relative group">
              <Link href={l.href} className={`${linkClass} ${active}`}>
                {l.label} ▾
              </Link>
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-4 hidden group-hover:block group-focus-within:block">
                <div className="bg-[#3b4226] border border-[#c9a45c]/30 rounded-lg py-2 min-w-[190px] shadow-xl">
                  <Link
                    href="/shop"
                    className="block px-5 py-2 text-sm tracking-[0.15em] hover:text-[#c9a45c]"
                  >
                    All Products
                  </Link>
                  {categories.map((c) => (
                    <Link
                      key={c.value}
                      href={`/shop?category=${c.value}`}
                      className="block px-5 py-2 text-sm tracking-[0.15em] hover:text-[#c9a45c]"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          );
        }

        return (
          <Link
            key={l.href}
            href={l.href}
            onClick={onNavigate}
            className={`${linkClass} ${active}`}
          >
            {l.label}
          </Link>
        );
      })}
    </>
  );
}

// usePathname may suspend on routes with unknown dynamic params, so it lives in its own Suspense boundary.
function ActiveNavItems({ onNavigate, mobile }: { onNavigate?: () => void; mobile?: boolean }) {
  const pathname = usePathname();
  return <NavItems pathname={pathname} onNavigate={onNavigate} mobile={mobile} />;
}

export default function Navbar() {
  const { count } = useCart();
  const { ids } = useWishlist();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-[#3b4226]/95 backdrop-blur text-[#f3e9d8] border-b border-[#c9a45c]/30">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" onClick={close} className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.jpeg" alt="" className="h-10 w-10 rounded-full object-cover" />
          <span className="font-display text-lg sm:text-xl tracking-[0.25em]">ALYANA GLEAM</span>
        </Link>

        <div className="hidden md:flex items-center gap-7">
          <Suspense fallback={<NavItems pathname={null} />}>
            <ActiveNavItems />
          </Suspense>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/wishlist"
            onClick={close}
            aria-label="Wishlist"
            className="relative flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#f3e9d8]/10"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-[#f3e9d8]" strokeWidth="2">
              <path d="M12 21s-7-4.6-9.5-9C.9 8.6 2.6 5 6 5c2 0 3.4 1.1 4 2.3C10.6 6.1 12 5 14 5c3.4 0 5.1 3.6 3.5 7C19 16.4 12 21 12 21z" />
            </svg>
            {ids.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#c9a45c] px-1 text-[11px] font-semibold text-[#2f351e]">
                {ids.length}
              </span>
            )}
          </Link>

          <Link
            href="/cart"
            onClick={close}
            className="bg-[#f3e9d8] text-[#3b4226] rounded-full px-4 py-1.5 text-sm whitespace-nowrap"
          >
            Cart ({count})
          </Link>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span className={`block h-0.5 w-6 bg-[#f3e9d8] transition ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-6 bg-[#f3e9d8] transition ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-6 bg-[#f3e9d8] transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden flex flex-col gap-5 px-6 py-6 border-t border-[#c9a45c]/30">
          <Suspense fallback={<NavItems pathname={null} onNavigate={close} mobile />}>
            <ActiveNavItems onNavigate={close} mobile />
          </Suspense>
        </div>
      )}
    </header>
  );
}