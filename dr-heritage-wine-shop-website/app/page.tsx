import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import Catalog from '@/components/catalog'
import HowToOrder from '@/components/how-to-order'
import Contact from '@/components/contact'
import Footer from '@/components/footer'

export default function Page() {
  return (
    <main className="bg-[#111111] min-h-screen">
      <Navbar />
      <Hero />
      <Catalog />
      <HowToOrder />
      <Contact />
      <Footer />
    </main>
  )
}
