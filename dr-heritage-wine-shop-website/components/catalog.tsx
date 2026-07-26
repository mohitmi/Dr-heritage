'use client'

import { MessageCircle } from 'lucide-react'

const BASE_WA = 'https://wa.me/917300347780?text=Hello%20DR%20Heritage%2C%20I%20want%20to%20order%20'
// General (non-product) WhatsApp URL
const WHATSAPP_URL = 'https://wa.me/917300347780?text=Hello%20DR%20Heritage%2C%20I%20want%20to%20place%20an%20order'

const categories = [
  {
    id: 1,
    name: 'Red Wines',
    subtitle: 'Bold & Full-Bodied',
    description:
      'Rich Cabernet Sauvignons, velvety Merlots, and robust Shirazes — deep tannins for the discerning palate.',
    icon: (
      <svg viewBox="0 0 48 72" fill="none" className="w-14 h-20" aria-hidden="true">
        <ellipse cx="24" cy="56" rx="14" ry="10" fill="#8B1A1A" opacity="0.9"/>
        <path d="M10 40 Q10 20 18 10 L24 4 L30 10 Q38 20 38 40 Q38 52 24 66 Q10 52 10 40Z"
              fill="#6B0000" opacity="0.85"/>
        <path d="M16 14 Q20 8 24 4 Q28 8 32 14" stroke="#D4AF37" strokeWidth="0.8" fill="none" opacity="0.5"/>
      </svg>
    ),
    tag: 'Bestseller',
    waText: 'Red%20Wine',
  },
  {
    id: 2,
    name: 'White Wines',
    subtitle: 'Crisp & Elegant',
    description:
      'Refreshing Chardonnays, zesty Sauvignon Blancs, and floral Rieslings with delicate mineral notes.',
    icon: (
      <svg viewBox="0 0 48 72" fill="none" className="w-14 h-20" aria-hidden="true">
        <ellipse cx="24" cy="56" rx="14" ry="10" fill="#D4C07A" opacity="0.6"/>
        <path d="M10 40 Q10 20 18 10 L24 4 L30 10 Q38 20 38 40 Q38 52 24 66 Q10 52 10 40Z"
              fill="#C8A84B" opacity="0.55"/>
        <path d="M16 14 Q20 8 24 4 Q28 8 32 14" stroke="#D4AF37" strokeWidth="0.8" fill="none" opacity="0.5"/>
      </svg>
    ),
    tag: 'Popular',
    waText: 'White%20Wine',
  },
  {
    id: 3,
    name: 'Rosé Wines',
    subtitle: 'Light & Romantic',
    description:
      'Provençal-style rosés and fruit-forward blushes — the perfect balance of freshness and charm.',
    icon: (
      <svg viewBox="0 0 48 72" fill="none" className="w-14 h-20" aria-hidden="true">
        <ellipse cx="24" cy="56" rx="14" ry="10" fill="#D4789A" opacity="0.75"/>
        <path d="M10 40 Q10 20 18 10 L24 4 L30 10 Q38 20 38 40 Q38 52 24 66 Q10 52 10 40Z"
              fill="#C4567A" opacity="0.7"/>
        <path d="M16 14 Q20 8 24 4 Q28 8 32 14" stroke="#D4AF37" strokeWidth="0.8" fill="none" opacity="0.5"/>
      </svg>
    ),
    tag: 'New Arrival',
    waText: 'Ros%C3%A9%20Wine',
  },
  {
    id: 4,
    name: 'Sparkling Wines',
    subtitle: 'Effervescent & Festive',
    description:
      'Fine Proseccos, Cavas, and Champagne-method sparklings — elevate every celebration.',
    icon: (
      <svg viewBox="0 0 48 80" fill="none" className="w-14 h-20" aria-hidden="true">
        <rect x="18" y="2" width="12" height="8" rx="2" fill="#D4AF37" opacity="0.6"/>
        <path d="M14 10 Q10 14 10 22 L10 58 Q10 70 24 70 Q38 70 38 58 L38 22 Q38 14 34 10Z"
              fill="#B8D4E8" opacity="0.5"/>
        <ellipse cx="24" cy="58" rx="14" ry="8" fill="#8EB8D0" opacity="0.5"/>
        {/* bubbles */}
        <circle cx="20" cy="45" r="1.5" fill="#D4AF37" opacity="0.5"/>
        <circle cx="26" cy="38" r="1"   fill="#D4AF37" opacity="0.4"/>
        <circle cx="22" cy="30" r="1.5" fill="#D4AF37" opacity="0.45"/>
        <circle cx="28" cy="50" r="1"   fill="#D4AF37" opacity="0.4"/>
      </svg>
    ),
    tag: 'Premium',
    waText: 'Sparkling%20Wine',
  },
  {
    id: 5,
    name: 'Dessert Wines',
    subtitle: 'Sweet & Luscious',
    description:
      'Late-harvest Rieslings, honeyed Sauternes, and fortified Ports for an indulgent finish.',
    icon: (
      <svg viewBox="0 0 64 60" fill="none" className="w-16 h-16" aria-hidden="true">
        <path d="M10 10 L32 50 L54 10 Z" fill="#8B6914" opacity="0.7"/>
        <path d="M16 10 L32 42 L48 10 Z" fill="#D4AF37" opacity="0.4"/>
        <line x1="32" y1="50" x2="32" y2="58" stroke="#D4AF37" strokeWidth="2"/>
        <ellipse cx="32" cy="58" rx="10" ry="2" fill="#D4AF37" opacity="0.3"/>
      </svg>
    ),
    tag: 'Signature',
    waText: 'Dessert%20Wine',
  },
  {
    id: 6,
    name: 'Gift Collections',
    subtitle: 'Curated Gift Sets',
    description:
      'Beautifully packaged selections for weddings, corporate gifts, and special occasions delivered to your door.',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-16 h-16" aria-hidden="true">
        <rect x="8" y="24" width="48" height="36" rx="2" fill="#2A1F00" opacity="0.9"/>
        <rect x="8" y="24" width="48" height="36" rx="2" stroke="#D4AF37" strokeWidth="1"/>
        <rect x="6" y="20" width="52" height="8" rx="1" fill="#1A1200" stroke="#D4AF37" strokeWidth="1"/>
        {/* ribbon vertical */}
        <rect x="28" y="20" width="8" height="40" fill="#D4AF37" opacity="0.35"/>
        {/* ribbon horizontal */}
        <rect x="8" y="28" width="48" height="6" fill="#D4AF37" opacity="0.35"/>
        {/* bow */}
        <path d="M32 20 C28 14 20 14 22 20 C24 22 28 20 32 20Z" fill="#D4AF37" opacity="0.7"/>
        <path d="M32 20 C36 14 44 14 42 20 C40 22 36 20 32 20Z" fill="#D4AF37" opacity="0.7"/>
        <circle cx="32" cy="20" r="3" fill="#D4AF37"/>
      </svg>
    ),
    tag: 'Gift Ready',
    waText: 'Gift%20Collection',
  },
]

export default function Catalog() {
  return (
    <section id="catalog" className="py-24 md:py-32 bg-[#111111] relative">
      {/* top rule */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-20">
          <p className="text-[#D4AF37] text-[10px] tracking-[0.45em] uppercase mb-4 font-sans">
            — Our Collection —
          </p>
          <h2 className="font-sans font-bold text-[#F5EED8] text-3xl md:text-5xl tracking-[0.08em] text-balance mb-5">
            WINE CATALOG
          </h2>
          <div className="ornament-line w-40 text-[#D4AF37] text-xs">✦</div>
          <p
            className="mt-5 text-[#8A7A50] text-sm md:text-base leading-relaxed max-w-xl"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Meticulously selected from the world&apos;s finest vineyards, each bottle curated
            for the connoisseur within you.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="wine-card group relative flex flex-col bg-[#1A1A1A] border
                         border-[rgba(212,175,55,0.18)] rounded-sm overflow-hidden"
            >
              {/* Tag */}
              <span
                className="absolute top-4 right-4 text-[9px] tracking-[0.25em] uppercase
                           border border-[#D4AF37]/50 text-[#D4AF37] px-2 py-0.5 font-sans"
              >
                {cat.tag}
              </span>

              {/* Icon area */}
              <div
                className="relative flex items-center justify-center pt-12 pb-6"
                style={{
                  background:
                    'radial-gradient(ellipse 60% 70% at 50% 50%, rgba(212,175,55,0.06) 0%, transparent 70%)',
                }}
              >
                {cat.icon}
              </div>

              {/* Divider */}
              <div className="mx-8 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />

              {/* Info */}
              <div className="flex flex-col flex-1 p-7">
                <p className="text-[#D4AF37] text-[10px] tracking-[0.35em] uppercase mb-1 font-sans">
                  {cat.subtitle}
                </p>
                <h3 className="text-[#F5EED8] font-sans font-semibold text-xl tracking-[0.08em] mb-3">
                  {cat.name}
                </h3>
                <p
                  className="text-[#8A7A50] text-sm leading-relaxed flex-1 mb-6"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {cat.description}
                </p>

                <a
                  href={`${BASE_WA}${cat.waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold flex items-center justify-center gap-2 py-3
                             text-[10px] tracking-[0.2em] rounded-sm w-full"
                >
                  <MessageCircle size={14} />
                  Order via WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* bottom rule */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
    </section>
  )
}
