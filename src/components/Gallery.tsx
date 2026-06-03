import { facilities } from './content'

const galleryImages = [
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=82',
  'https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=900&q=82',
  'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=82',
  'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=900&q=82',
  'https://images.unsplash.com/photo-1564429238817-393bd4286b2d?auto=format&fit=crop&w=900&q=82',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=82',
]

export function Gallery() {
  return (
    <section id="gallery" className="bg-cream px-5 py-14 md:px-12 lg:px-[72px] lg:py-24">
      <div className="mb-9 max-w-4xl">
        <p className="section-eyebrow">Fasilitas</p>
        <h2 className="section-title">
          Ruang klinik yang dibuat nyaman untuk pasien dan keluarga.
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {facilities.map((item, index) => (
          <figure
            className="overflow-hidden rounded-lg border border-gold/20 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            key={item}
          >
            <img
              src={galleryImages[index]}
              alt={item}
              className="aspect-[16/11] w-full bg-luxury-white object-cover"
            />
            <figcaption className="border-t border-line/70 p-4 font-bold text-ink">
              {item}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
