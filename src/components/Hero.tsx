import { Button } from './Button'
import { brand, hero } from '../data/content'

/**
 * Langer Rozi — Hero.
 *
 * O SINGURĂ componentă care se reflowează: pe telefon fotografia stă deasupra
 * textului, de la 900px trece alături. Nu două variante paralele — separarea
 * se justifică doar acolo unde reflow-ul chiar nu poate arăta bine.
 *
 * Fundalul e crem, nu o bandă colorată: brandul vinde oprire, iar un hero
 * cu gradient saturat contrazice exact asta.
 */
export function Hero() {
  return (
    <section className="hero">
      <div className="container hero__grid">
        <div>
          <span className="eyebrow">{brand.tagline}</span>
          <h1>{hero.headline}</h1>
          <hr className="rule" />
          <p className="hero__lead">{hero.subheadline}</p>
          <div className="hero__actions">
            <Button href="/szolgaltatasok">{hero.ctaPrimary}</Button>
            <Button variant="secondary" href="#szolgaltatasok">
              {hero.ctaSecondary}
            </Button>
          </div>
        </div>
        <figure className="hero__figure">
          <img src={hero.image} alt={hero.imageAlt} />
        </figure>
      </div>
    </section>
  )
}
