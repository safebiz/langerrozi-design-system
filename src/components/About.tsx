import { about, brand } from '../data/content'

/**
 * Langer Rozi — Rólam.
 *
 * Textul e verbatim de pe pagina Rólam. Fotografia are lumină laterală și
 * mult spațiu gol — semnătura fotografică a brandului. Textul suprapus, dacă
 * apare, stă pe zona de perete, niciodată peste subiect.
 */
export function About() {
  return (
    <section id="rolam" className="section">
      <div className="container hero__grid">
        <figure className="hero__figure">
          <img src={about.image} alt={about.imageAlt} />
        </figure>
        <div>
          <span className="eyebrow">{about.eyebrow}</span>
          <h2>{about.title}</h2>
          <hr className="rule" />
          <p style={{ fontFamily: 'var(--font-label)', fontSize: 'var(--fs-small)', color: 'var(--text-muted)' }}>
            {brand.name} — {about.role}
          </p>
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
