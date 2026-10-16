import Link from "next/link";

const banners = [
  { src: "/banners/1.jpeg", alt: "Earrings collection", href: "/shop?category=earrings" },
  { src: "/banners/2.jpeg", alt: "Necklaces collection", href: "/shop?category=necklaces" },
  { src: "/banners/3.jpeg", alt: "Bracelets collection", href: "/shop?category=bracelets" },
  { src: "/banners/4.jpeg", alt: "Rings collection", href: "/shop?category=rings" },
];

export default function BannerMarquee() {
  // list ko 2 dafa repeat karte hain taake loop seamless ho
  const items = [...banners, ...banners];

  return (
    
    <div className="marquee overflow-hidden py-4">
      <div className="marquee-track flex w-max">
        {items.map((b, i) => (
          <Link
            key={i}
            href={b.href}
            className="shrink-0 mr-4 block w-72 h-40 sm:w-96 sm:h-52 overflow-hidden rounded-2xl border border-[#c9a45c]/30"
          >
            <img src={b.src} alt={b.alt} className="w-full h-full object-cover" />
          </Link>
        ))}
      </div>
    </div>
  );
}