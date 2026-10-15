"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "../lib/cart";
import { navLinks } from "../lib/nav";

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

function NavItems({ pathname, onNavigate }: { pathname: string | null; onNavigate?: () => void }) {
  return (
    <>
      {navLinks.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          onClick={onNavigate}
          className={`text-sm tracking-[0.2em] uppercase transition hover:text-[#c9a45c] ${
            isActive(pathname, l.href) ? "text-[#c9a45c]" : ""
          }`}
        >
          {l.label}
        </Link>
      ))}
    </>
  );
}

// usePathname may suspend on routes with unknown dynamic params, so it lives in its own Suspense boundary.
function ActiveNavItems({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return <NavItems pathname={pathname} onNavigate={onNavigate} />;
}

export default function Navbar() {
  const { count } = useCart();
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
          <Suspense fallback={<NavItems pathname={null} onNavigate={close} />}>
            <ActiveNavItems onNavigate={close} />
          </Suspense>
        </div>
      )}
    </header>
  );
}
