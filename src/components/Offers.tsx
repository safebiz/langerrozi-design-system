import { offers, offersNote } from '../data/content'
import { SectionHeading } from './SectionHeading'
import { Button } from './Button'
import { Badge } from './Badge'

/**
 * Langer Rozi — kínálat (online anyagok).
 *
 * ⚠️ PREȚURILE SUNT REALE. Citite din magazinul live (langerrozi.ro/shop),
 * 2026-08-11, inclusiv prețul tăiat („compare to"). NU inventa trepte noi
 * și NU extrapola un preț de abonament Hangtár — Rozi nu l-a stabilit încă,
 * iar locul lui rămâne gol în mod deliberat (vezi `offersNote`).
 */
export function Offers() {
  return (
    <section id="kinalat" className="section section--alt">
      <div className="container">
        <SectionHeading
          eyebrow="Online anyagok"
          title="Saját tempóban végezhető anyagok"
          subtitle="Felvett programok, amelyekhez bármikor visszatérhetsz."
        />
        <div className="grid grid--3 offer">
          {offers.map((o) => (
            <div key={o.name} className={`card plan${o.highlight ? ' plan--highlight' : ''}`}>
              {o.ribbon && (
                <div className="plan__ribbon">
                  <Badge variant="brand">{o.ribbon}</Badge>
                </div>
              )}
              <h4 className="plan__name">{o.name}</h4>
              <p className="plan__tagline">{o.tagline}</p>
              <div className="plan__price">
                {o.price ? (
                  <>
                    <span className="plan__amount">{o.price}</span>
                    <span className="plan__unit">{o.currency}</span>
                    {o.compare && (
                      <span className="plan__compare">
                        {o.compare} {o.currency}
                      </span>
                    )}
                  </>
                ) : (
                  /* Cinstit, nu gol: spune că prețul nu e stabilit, în loc să
                     inventeze o cifră sau să ascundă cardul. */
                  <span className="plan__unit">Az ár még nincs meghatározva.</span>
                )}
              </div>
              <ul className="plan__features">
                {o.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Button variant={o.highlight ? 'primary' : 'secondary'} href="/shop" disabled={!o.price}>
                {o.price ? 'érdekel' : 'Hamarosan'}
              </Button>
            </div>
          ))}
        </div>
        <p className="offer__note">{offersNote}</p>
      </div>
    </section>
  )
}
