import { services } from './content'
import { Card, CardContent } from './ui/card'

export function Services() {
  return (
    <section id="services" className="px-5 py-14 md:px-12 lg:px-[72px] lg:py-24">
      <div className="mb-9 max-w-4xl">
        <p className="section-eyebrow">Layanan</p>
        <h2 className="section-title">
          Treatment sesuai kebutuhan kulit dan bentuk tubuh.
        </h2>
      </div>

      <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2 xl:grid-cols-5">
        {services.map((service, index) => (
          <Card className="min-h-72 rounded-none border-0 shadow-none" key={service.title}>
            <CardContent className="flex h-full flex-col p-6">
              <span className="font-serif text-3xl text-gold-deep">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="mt-auto pt-10">
                <h3 className="text-xl font-bold leading-tight text-ink">
                  {service.title}
                </h3>
                <p className="mt-3 leading-7 text-muted">{service.text}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
