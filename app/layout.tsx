import { CartProvider } from "../lib/cart";
import type { Metadata } from "next";
import { Cormorant_Garamond, Geist, Geist_Mono } from "next/font/google";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./globals.css";
import WhatsAppButton from "../components/WhatsAppButton";
import { WishlistProvider } from "../lib/wishlist";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Alyana Gleam — Artificial Jewellery in Pakistan",
  description:
    "Shop elegant earrings, necklaces, bracelets, rings, anklets and hand cuffs at Alyana Gleam. Cash on Delivery and JazzCash, delivered all over Pakistan.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  
return (
  <html
    lang="en"
    className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} h-full antialiased`}
  >
    <body className="min-h-full flex flex-col">
      <CartProvider>
        <WishlistProvider>
          <WhatsAppButton />
          <Navbar />
          {children}
          <Footer />
        </WishlistProvider>
      </CartProvider>
    </body>
  </html>
);

}
