import { MessageCircle } from 'lucide-react'
import { About } from './components/About'
import { buildWhatsappUrl } from './components/content'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { Testimonial } from './components/Testimonial'

const directMessage = buildWhatsappUrl(
  'Halo EmGlow Clinic Bandung, saya ingin reservasi treatment dan konsultasi.',
)

function App() {
  return (
    <main>
      <header className="sticky top-0 z-30 flex items-center justify-between gap-6 border-b border-gold/20 bg-luxury-white/95 px-5 py-4 backdrop-blur md:px-12 lg:px-[72px]">
        <a
          className="inline-flex items-center gap-2.5 font-extrabold text-ink no-underline"
          href="#home"
          aria-label="EmGlow Clinic Bandung"
        >
          <span className="grid size-10 place-items-center rounded-full border border-gold/35 bg-gold/15 font-serif text-sm text-gold-deep">
            EG
          </span>
          <span>EmGlow Clinic Bandung</span>
        </a>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
          {[
            { label: 'Layanan', href: '#services' },
            { label: 'Fasilitas', href: '#gallery' },
            { label: 'Booking', href: directMessage, external: true },
            { label: 'Kontak', href: '#contact' },
          ].map((item) => (
            <a
              className="rounded-full px-3 py-2 text-sm font-bold text-muted no-underline transition hover:bg-cream hover:text-ink"
              href={item.href}
              key={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <Hero />
      <About />
      <Services />
      <Gallery />
      <Testimonial />
      <Footer />

      <a
        className="fixed bottom-5 right-5 z-40 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#1f8f52] px-5 font-black text-white no-underline shadow-[0_18px_36px_rgba(21,83,49,0.28)]"
        href={directMessage}
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircle size={19} aria-hidden="true" />
        <span className="hidden text-sm sm:inline">Booking</span>
      </a>
    </main>
  )
}

export default App
