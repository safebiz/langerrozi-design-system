import { pause } from '../data/content'

/**
 * Langer Rozi — „Momentul de oprire".
 *
 * SINGURA secțiune din sistem care NU cere nimic: fără buton, fără link,
 * fără formular. Vine direct din machetele lui Rozi
 * („Mielőtt továbbgörgetnél, állj meg egy pillanatra.").
 *
 * ⚠️ Dacă cineva adaugă aici un CTA, componenta și-a pierdut rostul. E
 * demonstrația vizuală a poziționării: brandul vinde oprire, nu grabă.
 */
export function Pause() {
  return (
    <section className="section pause">
      <div className="container pause__inner">
        <h2>{pause.title}</h2>
        <hr className="rule rule--center" />
        {pause.lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
        <p className="pause__closing">{pause.closing}</p>
      </div>
    </section>
  )
}
