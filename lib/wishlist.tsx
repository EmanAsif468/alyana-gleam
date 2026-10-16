"use client";

import { createContext, useContext, useEffect, useState } from "react";

type WishlistContextType = {
  ids: string[];
  has: (id: string) => boolean;
  toggle: (id: string) => void;
};

const WishlistContext = createContext<WishlistContextType | null>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  // page khulne par saved list wapas lo
  useEffect(() => {
    try {
      const saved = localStorage.getItem("wishlist");
      if (saved) setIds(JSON.parse(saved));
    } catch {}
    setLoaded(true);
  }, []);

  // har change par save karo
  useEffect(() => {
    if (loaded) localStorage.setItem("wishlist", JSON.stringify(ids));
  }, [ids, loaded]);

  const has = (id: string) => ids.includes(id);
  const toggle = (id: string) =>
    setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <WishlistContext.Provider value={{ ids, has, toggle }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used inside WishlistProvider");
  return ctx;
}