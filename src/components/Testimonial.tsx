import { Star } from 'lucide-react'
import { testimonials } from './content'
import { Card, CardContent } from './ui/card'

export function Testimonial() {
  return (
    <section className="bg-white px-5 py-14 md:px-12 lg:px-[72px] lg:py-24">
      <div className="mb-9 max-w-4xl">
        <p className="section-eyebrow">Ulasan pasien</p>
        <h2 className="section-title">
          Keramahan staf dan kenyamanan tempat jadi alasan pasien kembali.
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {testimonials.map((item) => (
          <Card className="bg-luxury-white" key={`${item.name}-${item.period}`}>
            <CardContent className="flex min-h-[300px] flex-col justify-between p-6">
              <div>
                <div className="mb-5 flex gap-1 text-gold-deep" aria-label="Rating 5 dari 5">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star size={16} fill="currentColor" key={index} aria-hidden="true" />
                  ))}
                </div>
                <p className="leading-7 text-muted">{item.text}</p>
              </div>
              <footer className="mt-6 grid gap-1">
                <strong className="text-ink">{item.name}</strong>
                <span className="text-sm text-muted">{item.period}</span>
              </footer>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
