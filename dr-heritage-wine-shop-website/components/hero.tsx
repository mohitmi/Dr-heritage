'use client'

import { MessageCircle, ChevronDown } from 'lucide-react'

const WHATSAPP_URL =
  'https://wa.me/917300347780?text=Hello%20DR%20Heritage%2C%20I%20want%20to%20place%20an%20order'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center
                 bg-[#111111] overflow-hidden hero-grain"
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 45%, rgba(212,175,55,0.07) 0%, transparent 70%)',
        }}
      />

      {/* Corner ornaments */}
      <svg
        className="absolute top-20 left-6 md:left-14 text-[#D4AF37]/20 w-16 h-16"
        viewBox="0 0 64 64" fill="none" aria-hidden="true"
      >
        <path d="M0 64 L0 0 L64 0" stroke="currentColor" strokeWidth="1" />
        <circle cx="8" cy="8" r="2" fill="currentColor" />
      </svg>
      <svg
        className="absolute top-20 right-6 md:right-14 text-[#D4AF37]/20 w-16 h-16"
        viewBox="0 0 64 64" fill="none" aria-hidden="true"
      >
        <path d="M64 64 L64 0 L0 0" stroke="currentColor" strokeWidth="1" />
        <circle cx="56" cy="8" r="2" fill="currentColor" />
      </svg>
      <svg
        className="absolute bottom-20 left-6 md:left-14 text-[#D4AF37]/20 w-16 h-16"
        viewBox="0 0 64 64" fill="none" aria-hidden="true"
      >
        <path d="M0 0 L0 64 L64 64" stroke="currentColor" strokeWidth="1" />
        <circle cx="8" cy="56" r="2" fill="currentColor" />
      </svg>
      <svg
        className="absolute bottom-20 right-6 md:right-14 text-[#D4AF37]/20 w-16 h-16"
        viewBox="0 0 64 64" fill="none" aria-hidden="true"
      >
        <path d="M64 0 L64 64 L0 64" stroke="currentColor" strokeWidth="1" />
        <circle cx="56" cy="56" r="2" fill="currentColor" />
      </svg>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto">
        {/* Crown / crest SVG */}
        <svg
          className="w-14 h-14 md:w-20 md:h-20 mb-6 text-[#D4AF37]"
          viewBox="0 0 80 80" fill="none" aria-hidden="true"
        >
          {/* Stylised grape bunch / crest */}
          <circle cx="40" cy="52" r="6" fill="currentColor" opacity="0.9" />
          <circle cx="30" cy="44" r="6" fill="currentColor" opacity="0.85" />
          <circle cx="50" cy="44" r="6" fill="currentColor" opacity="0.85" />
          <circle cx="22" cy="34" r="6" fill="currentColor" opacity="0.75" />
          <circle cx="40" cy="34" r="6" fill="currentColor" opacity="0.8" />
          <circle cx="58" cy="34" r="6" fill="currentColor" opacity="0.75" />
          <circle cx="31" cy="24" r="5" fill="currentColor" opacity="0.65" />
          <circle cx="49" cy="24" r="5" fill="currentColor" opacity="0.65" />
          {/* Stem */}
          <path d="M40 18 C40 12 35 8 40 4" stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" />
          {/* Leaf */}
          <path d="M40 8 C44 4 50 5 48 10 C46 13 40 12 40 8Z"
                fill="currentColor" opacity="0.7" />
        </svg>

        {/* Overline */}
        <p className="text-[#D4AF37] text-[10px] md:text-xs tracking-[0.45em] uppercase mb-4 font-sans">
          — Est. Jahazpur —
        </p>

        {/* Brand name */}
        <h1
          className="font-sans font-black text-[#D4AF37] text-balance leading-none mb-2
                     text-5xl sm:text-6xl md:text-8xl lg:text-9xl tracking-[0.05em]"
          style={{ textShadow: '0 0 80px rgba(212,175,55,0.25)' }}
        >
          DR
        </h1>
        <h1
          className="font-sans font-light text-[#F5EED8] text-balance leading-none mb-8
                     text-3xl sm:text-4xl md:text-6xl lg:text-7xl tracking-[0.3em]"
        >
          HERITAGE
        </h1>

        {/* Ornament line */}
        <div className="ornament-line w-full max-w-xs mb-8 text-[#D4AF37] text-sm">
          ✦
        </div>

        {/* Tagline */}
        <p
          className="text-[#F5EED8]/75 text-sm md:text-base tracking-[0.28em] uppercase
                     mb-2 font-sans"
        >
          Premium Wine Collection
        </p>
        <p className="text-[#8A7A50] text-xs md:text-sm tracking-[0.22em] uppercase mb-12 font-sans">
          Jahazpur, Bhilwara, Rajasthan
        </p>

        {/* CTA */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold flex items-center gap-3 px-8 md:px-12 py-4 md:py-5
                     text-xs md:text-sm tracking-[0.2em] rounded-sm"
        >
          <MessageCircle size={17} />
          Order on WhatsApp
        </a>

        {/* Sub-note */}
        <p className="mt-6 text-[#8A7A50] text-[11px] tracking-[0.2em] uppercase">
          Free Home Delivery · Jahazpur
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10
                      flex flex-col items-center gap-2 text-[#D4AF37]/50 animate-bounce">
        <ChevronDown size={20} />
      </div>
    </section>
  )
}
