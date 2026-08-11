import { useState } from 'react'
import { hangtarCategories, hangtarIntro, hangtarSamples } from '../data/content'
import { SectionHeading } from './SectionHeading'
import { Badge } from './Badge'
import { Icon } from './Icon'

/**
 * Langer Rozi — HANGTÁR: biblioteca audio.
 *
 * ⭐ Componenta-SEMNĂTURĂ a site-ului nou. Nu există încă pe langerrozi.ro —
 * se construiește în faza C, ca tip de conținut propriu (`hangtar_anyag`),
 * cu acces prin abonament (SureMembers).
 *
 * Cerințele lui Rozi, din documentul Web-újratervezés:
 *   căutare · filtrare pe categorii · titlu + descriere scurtă + durată în
 *   minute · buton play · gestionarea drepturilor de abonat · descărcare
 *   unde e permis.
 *
 * ⚠️ Materialele din `hangtarSamples` sunt EXEMPLE de structură, nu
 * înregistrări reale. Categoriile, în schimb, sunt cele reale ale lui Rozi.
 *
 * Butonul de play are 44×44px — pe telefon se apasă cu degetul, adesea în
 * mers. Sub pragul ăsta rata de ratare crește vizibil.
 */
/**
 * Durata în felul în care o citește un om. „210 perc" e corect și
 * neciteț: peste o oră se citește în ore. Un elvonulás de jumătate de zi
 * trebuie să arate ca jumătate de zi.
 */
function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} perc`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m === 0 ? `${h} óra` : `${h},${Math.round((m / 60) * 10)} óra`
}

export function Hangtar() {
  const [active, setActive] = useState<string | null>(null)

  const visible = active ? hangtarSamples.filter((s) => s.category === active) : hangtarSamples

  return (
    <section id="hangtar" className="section section--alt">
      <div className="container">
        <SectionHeading eyebrow={hangtarIntro.eyebrow} title={hangtarIntro.title} subtitle={hangtarIntro.subtitle} />

        {/* Căutare — pe mobil ocupă toată lățimea. font-size 1rem obligatoriu:
            sub 16px Safari pe iOS dă zoom la focus și nu revine. */}
        <div className="field" style={{ maxWidth: 480, margin: '0 auto 2rem' }}>
          <label className="field__label" htmlFor="hangtar-search">
            Keresés
          </label>
          <input
            id="hangtar-search"
            className="field__input"
            type="search"
            placeholder={hangtarIntro.searchPlaceholder}
          />
        </div>

        {/* Filtre pe categorii — activ vs inactiv se distinge prin varianta de
            badge, nu doar prin culoare. */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center', marginBottom: '2.5rem' }}>
          <button
            type="button"
            onClick={() => setActive(null)}
            style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', minHeight: 'var(--tap-min)' }}
            aria-pressed={active === null}
          >
            <Badge variant={active === null ? 'brand' : 'outline'}>Mind</Badge>
          </button>
          {hangtarCategories.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => setActive(c.title)}
              style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', minHeight: 'var(--tap-min)' }}
              aria-pressed={active === c.title}
            >
              <Badge variant={active === c.title ? 'brand' : 'outline'}>{c.title}</Badge>
            </button>
          ))}
        </div>

        <div className="grid grid--2">
          {visible.map((item) => (
            <article key={item.title} className="card audio-card">
              <button className="audio-card__play" type="button" aria-label={`${item.title} lejátszása`}>
                <Icon name="play" size={14} />
              </button>
              <div className="audio-card__body">
                <div className="audio-card__meta">
                  <span>{item.category}</span>
                  <span>{formatDuration(item.minutes)}</span>
                </div>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
                <div className="audio-card__foot">
                  <span className="audio-card__lock">
                    {item.access === 'member' ? 'Előfizetéssel érhető el' : 'Ingyenes'}
                  </span>
                  {/* Descărcarea apare doar unde Rozi o permite — cerință
                      explicită din documentul ei, nu opțiune globală. */}
                  {item.download && (
                    <a className="audio-card__download" href="#" aria-label={`${item.title} letöltése`}>
                      <Icon name="download" size={16} />
                      <span>Letöltés</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Categoriile ca listă de răsfoire — vizitatorul nou nu știe ce caută. */}
        <div className="grid grid--3" style={{ marginTop: '3rem' }}>
          {hangtarCategories.map((c) => (
            <article key={c.slug} className="card">
              <h4>{c.title}</h4>
              <p style={{ color: 'var(--text-muted)', margin: 0 }}>{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
