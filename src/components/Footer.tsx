import { MapPin, MessageCircle } from 'lucide-react'
import { buildWhatsappUrl } from './content'
import { ButtonLink } from './ui/button'

const directMessage = buildWhatsappUrl(
  'Halo EmGlow Clinic Bandung, saya ingin reservasi treatment dan konsultasi.',
)

const mapsUrl =
  'https://maps.app.goo.gl/ymKrEMHv7HSFS4Ev6'

export function Footer() {
  return (
    <footer
      id="contact"
      className="grid gap-8 bg-luxury-white px-5 py-12 md:grid-cols-[0.86fr_1fr] md:px-12 lg:px-[72px] lg:py-[72px]"
    >
      <div className="grid content-start gap-5">
        <a className="inline-flex items-center gap-2.5 font-extrabold text-ink no-underline" href="#home">
          <span className="grid size-10 place-items-center rounded-full border border-gold/35 bg-gold/15 font-serif text-sm text-gold-deep">
            EG
          </span>
          <span>EmGlow Clinic Bandung</span>
        </a>
        <p className="text-lg leading-8 text-muted">
          Komplek Ruko, Jl. Pasir Kaliki No.23 Blok F1 D-E, Kb. Jeruk,
          Kec. Andir, Kota Bandung, Jawa Barat 40171.
        </p>
        <ul className="grid gap-2 pl-5 leading-7 text-muted">
          <li>WhatsApp: 0812 1488 0078</li>
          <li>Layanan di tempat dan perlu janji temu</li>
          <li>Menerima kartu debit, kartu kredit, dan mobile NFC</li>
        </ul>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={directMessage} target="_blank" rel="noreferrer" variant="secondary">
            <MessageCircle size={18} aria-hidden="true" />
            Hubungi WhatsApp
          </ButtonLink>
          <ButtonLink
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            variant="secondary"
          >
            <MapPin size={18} aria-hidden="true" />
            Buka Google Maps
          </ButtonLink>
        </div>
        <small className="text-muted">Copyright 2026 EmGlow Clinic Bandung.</small>
      </div>

      <iframe
        title="Lokasi EmGlow Clinic Bandung"
        src="https://www.google.com/maps?q=EmGlow%20Clinic%20Bandung%20%40-6.9148469%2C107.5952459&output=embed"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="min-h-[380px] w-full rounded-lg border-0 bg-cream"
      />
    </footer>
  )
}
