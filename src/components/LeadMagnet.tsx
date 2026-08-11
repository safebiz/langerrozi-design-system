import { leadMagnet } from '../data/content'
import { Button } from './Button'

/**
 * Langer Rozi — „Ingyenes mini tanfolyam" (lead magnet).
 *
 * Pagina există deja pe site. Aici e șablonul de brand pentru orice ofertă
 * gratuită de intrare: havi ingyenes meditáció, írások, podcast.
 *
 * Formularul are consimțământ GDPR ca rând de bifă cu țintă de atingere pe
 * TOT rândul, nu pe căsuța de 13px. Inputul e la 1rem — sub 16px, Safari pe
 * iOS dă zoom la focus și nu revine.
 */
export function LeadMagnet() {
  return (
    <section className="section lead">
      <div className="container lead__grid">
        <div>
          <span className="eyebrow">{leadMagnet.eyebrow}</span>
          <h2>{leadMagnet.headline}</h2>
          <hr className="rule" />
          <p className="lead__text">{leadMagnet.subtext}</p>
          <h4>{leadMagnet.checklistTitle}</h4>
          <ul className="checklist">
            {leadMagnet.checklist.map((item) => (
              <li key={item}>
                <span className="checklist__mark" aria-hidden>
                  –
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <form className="card" onSubmit={(e) => e.preventDefault()}>
          <div className="field">
            <label className="field__label" htmlFor="lm-name">
              Neved
            </label>
            <input id="lm-name" className="field__input" type="text" autoComplete="given-name" />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="lm-email">
              E-mail címed
            </label>
            <input id="lm-email" className="field__input" type="email" autoComplete="email" />
          </div>
          <label className="choice choice--top">
            <input type="checkbox" />
            <span>{leadMagnet.consent}</span>
          </label>
          <Button href="#">{leadMagnet.cta}</Button>
        </form>
      </div>
    </section>
  )
}
