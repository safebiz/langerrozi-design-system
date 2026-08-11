import { emailTemplate as E } from '../data/content'
import { SectionHeading } from './SectionHeading'

/**
 * Langer Rozi — șablon de HÍRLEVÉL (mockup de brand).
 *
 * În producție se traduce în HTML table-based cu stiluri inline, pentru
 * FluentCRM. Aici e mockup vizual pentru manualul de brand.
 *
 * Logo: verde pe antetul crem, alb pe subsolul închis.
 * Banda de titlu e verde PAL cu text verde închis (6,18:1) — nu verde pal cu
 * text alb, care ar da 1,57:1, adică text invizibil.
 */
export function EmailTemplate({
  logoColor = '/logo/logo-horizontal-color.png',
  logoWhite = '/logo/logo-horizontal-white.png',
}: {
  logoColor?: string
  logoWhite?: string
}) {
  return (
    <section className="section section--alt">
      <div className="container container--narrow">
        <SectionHeading
          eyebrow="Hírlevél"
          title="Levélsablon"
          subtitle="Így néz ki egy hírlevél Rozitól. Éles működésben táblázatos HTML lesz belőle, FluentCRM-hez."
        />

        <div className="email-meta">
          <div>
            <span>Tárgy:</span> {E.subject}
          </div>
          <div>
            <span>Előnézet:</span> {E.preheader}
          </div>
        </div>

        <div className="email">
          <div className="email__header">
            <img src={logoColor} alt="Langer Rozi" style={{ height: 34 }} />
          </div>

          <div className="email__hero">
            <span className="email__eyebrow">{E.eyebrow}</span>
            <h2 className="email__headline">{E.headline}</h2>
          </div>

          <div className="email__body">
            <p>{E.greeting}</p>
            {E.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <ul className="email__bullets">
              {E.bullets.map((b) => (
                <li key={b}>
                  <span aria-hidden>–</span>
                  {b}
                </li>
              ))}
            </ul>
            <p>{E.closing}</p>
            <div className="email__cta-wrap">
              <a className="btn btn--primary" href="#">
                {E.cta}
              </a>
            </div>
            <p className="email__sig">{E.signature}</p>
          </div>

          <div className="email__footer">
            <img src={logoWhite} alt="Langer Rozi" style={{ height: 26, marginBottom: 10 }} />
            <p>{E.footerAddress}</p>
            <p className="email__unsub">
              {E.unsubscribe} · <a href="#">Leiratkozás</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
