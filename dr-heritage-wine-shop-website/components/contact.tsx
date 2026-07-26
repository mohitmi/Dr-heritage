import { MapPin, MessageCircle, Clock, Phone } from 'lucide-react'

const WHATSAPP_URL =
  'https://wa.me/917300347780?text=Hello%20DR%20Heritage%2C%20I%20want%20to%20place%20an%20order'

const details = [
  {
    icon: <MapPin size={18} className="text-[#D4AF37]" />,
    label: 'Location',
    value: 'Jahazpur, Bhilwara',
    sub: 'Rajasthan, India',
  },
  {
    icon: <Phone size={18} className="text-[#D4AF37]" />,
    label: 'WhatsApp',
    value: '+91 73003 47780',
    sub: 'Chat to place your order',
  },
  {
    icon: <Clock size={18} className="text-[#D4AF37]" />,
    label: 'Hours',
    value: 'Mon – Sat: 10am – 9pm',
    sub: 'Sunday: 11am – 7pm',
  },
  {
    icon: <MessageCircle size={18} className="text-[#D4AF37]" />,
    label: 'Home Delivery',
    value: 'Jahazpur & Nearby Areas',
    sub: 'Fast & Reliable Delivery',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-[#111111] relative">
      {/* top rule */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />

      {/* Ambient glow */}
      <div
        className="absolute bottom-0 inset-x-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 100%, rgba(212,175,55,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-20">
          <p className="text-[#D4AF37] text-[10px] tracking-[0.45em] uppercase mb-4 font-sans">
            — Find Us —
          </p>
          <h2 className="font-sans font-bold text-[#F5EED8] text-3xl md:text-5xl tracking-[0.08em] text-balance mb-5">
            CONTACT US
          </h2>
          <div className="ornament-line w-40 text-[#D4AF37] text-xs">✦</div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left — detail cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {details.map((d, i) => (
              <div
                key={i}
                className="wine-card bg-[#1A1A1A] border border-[rgba(212,175,55,0.18)]
                           rounded-sm p-6 flex flex-col gap-3"
              >
                <div
                  className="w-10 h-10 rounded-sm flex items-center justify-center"
                  style={{ background: 'rgba(212,175,55,0.08)' }}
                >
                  {d.icon}
                </div>
                <div>
                  <p className="text-[#D4AF37] text-[9px] tracking-[0.35em] uppercase mb-1 font-sans">
                    {d.label}
                  </p>
                  <p className="text-[#F5EED8] font-sans text-sm tracking-wide leading-snug">
                    {d.value}
                  </p>
                  <p
                    className="text-[#8A7A50] text-xs mt-0.5"
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                  >
                    {d.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right — call-to-action panel */}
          <div
            className="relative border border-[rgba(212,175,55,0.25)] rounded-sm p-10
                       flex flex-col items-center text-center overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #1A1A1A 0%, #141000 100%)' }}
          >
            {/* Corner ornaments */}
            {['top-0 left-0', 'top-0 right-0', 'bottom-0 left-0', 'bottom-0 right-0'].map((pos, i) => (
              <span
                key={i}
                className={`absolute ${pos} w-4 h-4 border-[#D4AF37]/40`}
                style={{
                  borderTopWidth: i < 2 ? '1px' : '0',
                  borderBottomWidth: i >= 2 ? '1px' : '0',
                  borderLeftWidth: i % 2 === 0 ? '1px' : '0',
                  borderRightWidth: i % 2 === 1 ? '1px' : '0',
                }}
              />
            ))}

            {/* Wine glass icon */}
            <svg
              viewBox="0 0 48 72" fill="none" className="w-12 h-16 mb-6 text-[#D4AF37]"
              aria-hidden="true"
            >
              <path d="M8 8 Q8 36 24 42 Q40 36 40 8Z" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.6"/>
              <line x1="24" y1="42" x2="24" y2="62" stroke="currentColor" strokeWidth="1.5" opacity="0.6"/>
              <ellipse cx="24" cy="62" rx="12" ry="2.5" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.5"/>
              <path d="M12 20 Q18 28 24 28 Q30 28 36 20" stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.4"/>
            </svg>

            <p className="text-[#D4AF37] text-[10px] tracking-[0.4em] uppercase mb-3 font-sans">
              Ready to Order?
            </p>
            <h3
              className="text-[#F5EED8] font-sans font-semibold text-2xl md:text-3xl
                         tracking-[0.06em] mb-4 text-balance leading-tight"
            >
              Experience Premium
              <br />
              <span className="text-[#D4AF37]">DR Heritage</span> Wines
            </h3>
            <p
              className="text-[#8A7A50] text-sm leading-relaxed mb-8 max-w-xs"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Message us on WhatsApp and have your favourite wines delivered
              anywhere in Jahazpur, Bhilwara.
            </p>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold flex items-center gap-3 px-10 py-4
                         text-[11px] tracking-[0.22em] rounded-sm w-full justify-center"
            >
              <MessageCircle size={17} />
              Chat on WhatsApp
            </a>

            <p className="mt-4 text-[#8A7A50] text-[10px] tracking-[0.2em] uppercase">
              Free Home Delivery · Jahazpur
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
