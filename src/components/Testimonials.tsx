import { testimonials } from '../data/content'
import { SectionHeading } from './SectionHeading'

/**
 * Langer Rozi — visszajelzések.
 *
 * ⚠️ DATELE DIN content.ts SUNT PLACEHOLDER, NU recenzii reale, și NU se
 * completează cu text inventat. Rozi are cliente reale; textele vin de la
 * ele, cu acord scris. Un citat inventat aici ar ajunge pe un site care
 * vinde onestitate.
 *
 * Fără steluțe și fără scoruri: brandul nu are metrici de satisfacție.
 * Citatul e serif, italic, mare — e voce umană, nu dovadă socială.
 */
export function Testimonials() {
  return (
    <section className="section section--band">
      <div className="container">
        <SectionHeading eyebrow="Visszajelzések" title="Amit a kísérésről mondanak" />
        <div className="grid grid--3">
          {testimonials.map((t, i) => (
            <figure key={i} className="card testimonial">
              <blockquote className="testimonial__quote">{t.quote}</blockquote>
              <figcaption className="testimonial__who">
                <strong>{t.name}</strong>
                <span>{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
