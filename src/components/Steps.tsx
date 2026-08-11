import { steps } from '../data/content'
import { SectionHeading } from './SectionHeading'

/**
 * Langer Rozi — „A program felépítése".
 *
 * Numărul e mare, serif și pal — e ornament de ritm, nu informație critică.
 * De aceea are `aria-hidden`: cititorul de ecran ar citi „unu, doi, trei"
 * fără niciun folos, iar ordinea reiese oricum din markup.
 */
export function Steps() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading eyebrow="Hogyan zajlik" title="A program felépítése" />
        <ol className="steps" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {steps.map((s, i) => (
            <li key={s.title} className="step">
              <span className="step__num" aria-hidden>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
