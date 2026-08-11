import { states, stateEntryIntro, moments } from '../data/content'
import { SectionHeading } from './SectionHeading'
import { Icon } from './Icon'

/**
 * „Most mire van szükséged?" — INTRARE DUPĂ STARE.
 *
 * Tiparul cel mai valoros din machetele lui Rozi, transcris ca vocabular (nu
 * copiat ca imagine): vizitatoarea nu știe dacă vrea „elcsendesedés" sau
 * „kapaszkodó", dar știe că e obosită. Grila de stări îi dă un drum fără să
 * învețe taxonomia — funcționează ALĂTURI de categorii, nu în locul lor.
 *
 * ⚠️ Regula de brand care contează aici: starea se scrie la PERSOANA I
 * („Fáradt vagyok"), sublinia la persoana a II-a. Diferența nu e stilistică:
 * „Fáradt vagyok" e recunoaștere; „Fáradt vagy?" e diagnostic pus de altcineva,
 * exact ce brandul refuză să facă.
 *
 * Cardurile NU au preț, insignă sau contor. Sunt uși, nu oferte.
 */
export function StateEntry() {
  return (
    <section id="mire-van-szukseged" className="section">
      <div className="container">
        <SectionHeading
          eyebrow={stateEntryIntro.eyebrow}
          title={stateEntryIntro.title}
          subtitle={stateEntryIntro.subtitle}
        />
        <div className="grid grid--3">
          {states.map((s) => (
            <a key={s.slug} className="card state" href={`/hangtar/${s.slug}`}>
              <span className="state__icon" aria-hidden>
                <Icon name={s.icon} size={22} />
              </span>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
              <span className="state__go" aria-hidden>
                <Icon name="arrowRight" size={18} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

/**
 * „Gyors segítség a nap bármely pillanatában" — INTRARE DUPĂ MOMENT.
 *
 * Al doilea tipar din machete: pentru cine are trei minute, nu o oră. E o
 * punte, nu o secțiune grea — de aceea stă pe banda caldă, fără carduri și
 * fără umbre.
 */
export function QuickHelp() {
  return (
    <section className="section section--warm quick">
      <div className="container">
        <h2>{moments.title}</h2>
        <hr className="rule" />
        <p className="quick__lead">{moments.subtitle}</p>
        <div className="grid grid--3 quick__grid">
          {moments.items.map((m) => (
            <a key={m.title} className="quick__item" href="/hangtar">
              <span className="quick__icon" aria-hidden>
                <Icon name={m.icon} size={22} />
              </span>
              <span className="quick__title">{m.title}</span>
              <span className="quick__text">{m.text}</span>
              <span className="quick__go" aria-hidden>
                <Icon name="arrowRight" size={16} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
