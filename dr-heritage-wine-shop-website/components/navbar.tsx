'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const WHATSAPP_URL =
  'https://wa.me/917300347780?text=Hello%20DR%20Heritage%2C%20I%20want%20to%20place%20an%20order'

const links = [
  { label: 'Collection', href: '#catalog' },
  { label: 'How to Order', href: '#how-to-order' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'nav-glass py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex flex-col leading-none group">
          <span
            className="text-[#D4AF37] font-sans tracking-[0.28em] text-lg font-semibold
                       group-hover:text-[#EDD87B] transition-colors duration-300"
          >
            DR HERITAGE
          </span>
          <span className="text-[#8A7A50] text-[9px] tracking-[0.35em] uppercase mt-0.5">
            Est. Jahazpur
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[#F5EED8]/70 hover:text-[#D4AF37] text-xs tracking-[0.22em]
                         uppercase transition-colors duration-300 font-sans"
            >
              {l.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold px-5 py-2 text-[10px] tracking-[0.2em] rounded-sm"
          >
            Order Now
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-[#D4AF37] p-1"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden transition-all duration-400 overflow-hidden ${
          open ? 'max-h-72 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="nav-glass flex flex-col items-center gap-6 py-8 px-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-[#F5EED8]/80 hover:text-[#D4AF37] text-sm tracking-[0.22em]
                         uppercase transition-colors duration-300 font-sans"
            >
              {l.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="btn-gold px-8 py-3 text-[11px] tracking-[0.2em] rounded-sm w-full text-center"
          >
            Order on WhatsApp
          </a>
        </nav>
      </div>
    </header>
  )
}
