import { MessageCircle } from 'lucide-react'

const WHATSAPP_URL =
  'https://wa.me/917300347780?text=Hello%20DR%20Heritage%2C%20I%20want%20to%20place%20an%20order'

export default function Footer() {
  return (
    <footer className="bg-[#0D0D0D] border-t border-[rgba(212,175,55,0.15)]">
      <div className="max-w-7xl mx-auto px-6 py-14 flex flex-col items-center text-center gap-8">
        {/* Logo */}
        <div className="flex flex-col items-center gap-1">
          <span className="font-sans font-black text-[#D4AF37] text-2xl tracking-[0.3em]">
            DR HERITAGE
          </span>
          <span className="text-[#8A7A50] text-[10px] tracking-[0.35em] uppercase">
            Premium Wine Collection
          </span>
        </div>

        {/* Divider */}
        <div className="ornament-line w-56 text-[#D4AF37] text-xs">✦</div>

        {/* Nav links */}
        <nav className="flex flex-wrap justify-center gap-6 md:gap-10">
          {[
            { label: 'Collection', href: '#catalog' },
            { label: 'How to Order', href: '#how-to-order' },
            { label: 'Contact', href: '#contact' },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[#8A7A50] hover:text-[#D4AF37] text-[10px] tracking-[0.28em]
                         uppercase transition-colors duration-300 font-sans"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* WhatsApp CTA */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold flex items-center gap-2 px-8 py-3
                     text-[10px] tracking-[0.2em] rounded-sm"
        >
          <MessageCircle size={14} />
          Order on WhatsApp
        </a>

        {/* Address */}
        <p
          className="text-[#8A7A50] text-xs leading-relaxed"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          Jahazpur, Bhilwara, Rajasthan, India
          <br />
          Home Delivery Available
        </p>

        {/* Copyright */}
        <div className="ornament-line w-56 text-[#D4AF37]/30 text-xs">·</div>
        <p className="text-[#8A7A50]/50 text-[10px] tracking-[0.2em] font-sans uppercase">
          © {new Date().getFullYear()} DR Heritage · All Rights Reserved
        </p>
      </div>
    </footer>
  )
}
