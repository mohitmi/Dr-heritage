import { Search, MessageCircle, Truck } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: <Search size={26} className="text-[#111111]" />,
    title: 'Browse',
    subtitle: 'Explore our Collection',
    description:
      'Peruse our curated selection of premium wines — reds, whites, rosés, sparklings, and exclusive gift sets.',
  },
  {
    number: '02',
    icon: <MessageCircle size={26} className="text-[#111111]" />,
    title: 'WhatsApp',
    subtitle: 'Place Your Order',
    description:
      'Tap the WhatsApp button, share your desired wines and address. Our team responds promptly to confirm your order.',
  },
  {
    number: '03',
    icon: <Truck size={26} className="text-[#111111]" />,
    title: 'Delivery',
    subtitle: 'Delivered to Your Door',
    description:
      'Sit back and relax. Your premium wine selection is carefully packed and delivered straight to your home in Jahazpur.',
  },
]

const WHATSAPP_URL =
  'https://wa.me/917300347780?text=Hello%20DR%20Heritage%2C%20I%20want%20to%20place%20an%20order'

export default function HowToOrder() {
  return (
    <section id="how-to-order" className="py-24 md:py-32 bg-[#0D0D0D] relative overflow-hidden">
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 40% at 50% 50%, rgba(212,175,55,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-20">
          <p className="text-[#D4AF37] text-[10px] tracking-[0.45em] uppercase mb-4 font-sans">
            — Simple Process —
          </p>
          <h2 className="font-sans font-bold text-[#F5EED8] text-3xl md:text-5xl tracking-[0.08em] text-balance mb-5">
            HOW TO ORDER
          </h2>
          <div className="ornament-line w-40 text-[#D4AF37] text-xs">✦</div>
          <p
            className="mt-5 text-[#8A7A50] text-sm md:text-base leading-relaxed max-w-lg"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Three effortless steps stand between you and a glass of the world&apos;s
            finest wine — delivered to your doorstep.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line — desktop */}
          <div
            className="hidden md:block absolute top-14 left-[16.66%] right-[16.66%] h-px z-0"
            style={{
              background: 'linear-gradient(to right, transparent, #D4AF37 20%, #D4AF37 80%, transparent)',
              opacity: 0.25,
            }}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group relative z-10">
                {/* Number */}
                <span className="text-[#D4AF37]/20 font-sans font-black text-6xl leading-none
                                 absolute -top-4 left-1/2 -translate-x-1/2 select-none pointer-events-none">
                  {step.number}
                </span>

                {/* Circle */}
                <div
                  className="step-circle relative w-28 h-28 rounded-full flex items-center
                             justify-center mb-8 mt-4"
                  style={{
                    background: 'linear-gradient(135deg, #D4AF37 0%, #A07C1A 100%)',
                  }}
                >
                  {step.icon}
                  {/* inner ring */}
                  <div
                    className="absolute inset-2 rounded-full border border-[#111111]/30"
                  />
                  {/* step badge */}
                  <span
                    className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-[#111111]
                               border border-[#D4AF37] flex items-center justify-center
                               text-[#D4AF37] text-[10px] font-sans font-bold tracking-wider"
                  >
                    {idx + 1}
                  </span>
                </div>

                {/* Sub-title */}
                <p className="text-[#D4AF37] text-[10px] tracking-[0.35em] uppercase mb-1 font-sans">
                  {step.subtitle}
                </p>

                {/* Title */}
                <h3 className="font-sans font-semibold text-[#F5EED8] text-2xl tracking-[0.1em] mb-4">
                  {step.title}
                </h3>

                {/* Description */}
                <p
                  className="text-[#8A7A50] text-sm leading-relaxed max-w-xs"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {step.description}
                </p>

                {/* Arrow between steps — mobile */}
                {idx < steps.length - 1 && (
                  <div className="md:hidden mt-8 text-[#D4AF37]/30 text-2xl select-none">↓</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center mt-16 md:mt-20">
          <div className="ornament-line w-40 text-[#D4AF37] text-xs mb-10">✦</div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold flex items-center gap-3 px-10 py-4 text-[11px]
                       tracking-[0.22em] rounded-sm"
          >
            <MessageCircle size={17} />
            Start Your Order Now
          </a>
        </div>
      </div>
    </section>
  )
}
