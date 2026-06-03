import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react'
import { buildWhatsappUrl } from './content'
import { ButtonLink } from './ui/button'

const quickFacts = [
  'Dokter edukatif',
  'Kids friendly',
  'No overclaim skincare',
  'Perlu janji temu',
]

const directMessage = buildWhatsappUrl(
  'Halo EmGlow Clinic Bandung, saya ingin reservasi treatment dan konsultasi.',
)

const heroImg =
  'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=85'

export function Hero() {
  return (
    <section
      id="home"
      className="grid min-h-[calc(100svh-76px)] items-center gap-9 bg-[radial-gradient(circle_at_86%_8%,rgba(212,175,55,0.2),transparent_32%),linear-gradient(115deg,rgba(255,253,248,0.96),rgba(255,246,226,0.82))] px-5 py-12 md:grid-cols-[1.04fr_0.96fr] md:px-12 lg:px-[72px] lg:py-20"
    >
      <div className="max-w-3xl">
        <p className="section-eyebrow">Klinik kecantikan premium di Bandung</p>
        <h1 className="font-serif text-5xl font-bold leading-[1.04] tracking-normal text-ink sm:text-6xl lg:text-8xl">
          EmGlow Clinic Bandung
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted md:text-xl">
          Perawatan kulit dan estetika yang nyaman, bersih, ramah keluarga,
          dan didukung dokter yang edukatif.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={directMessage} target="_blank" rel="noreferrer" size="lg">
            Reservasi Treatment Sekarang
            <ArrowRight size={18} aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="#services" variant="secondary" size="lg">
            Lihat Layanan
          </ButtonLink>
        </div>

        <div className="mt-8 flex flex-wrap gap-2.5" aria-label="Keunggulan klinik">
          {quickFacts.map((item) => (
            <span
              className="rounded-full border border-gold/25 bg-white/70 px-3 py-2 text-xs font-bold text-muted"
              key={item}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-lg border border-gold/25 bg-cream shadow-[0_30px_70px_rgba(83,65,28,0.18)]">
        <img
          src={heroImg}
          alt="Interior klinik kecantikan premium yang bersih dan modern"
          className="aspect-[4/3] h-full min-h-[390px] w-full object-cover md:min-h-[520px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/20 via-transparent to-white/10" />
        <div className="absolute bottom-6 right-6 z-20 grid max-w-[calc(100%-48px)] gap-1 rounded-lg bg-white/95 p-4 shadow-xl">
          <span className="inline-flex items-center gap-2 text-sm font-bold text-ink">
            <ShieldCheck size={17} aria-hidden="true" />
            Customer care
          </span>
          <span className="inline-flex items-center gap-2 font-extrabold text-gold-deep">
            <Sparkles size={17} aria-hidden="true" />
            0812 1488 0078
          </span>
        </div>
      </div>
    </section>
  )
}
