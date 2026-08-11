import { useState } from 'react'
import { hangtarCategories, hangtarIntro, hangtarSamples } from '../data/content'
import type { HangtarItem } from '../data/content'
import { SectionHeading } from './SectionHeading'
import { Badge } from './Badge'
import { Icon } from './Icon'

/**
 * Langer Rozi — HANGTÁR: biblioteca audio.
 *
 * ⭐ Componenta-SEMNĂTURĂ a site-ului nou, pe DIRECȚIA C „Csend"
 * (aleasă de client, 2026-08-11, dintre trei propuse).
 *
 * Un RÂND, nu un card: fără fundal, fără umbră, doar o linie de păr și mult
 * aer. Lista se răsfoiește cu degetul, seara — și e exact forma pe care
 * clienta a desenat-o singură în machetele ei.
 *
 * Cerințele ei, din documentul Web-újratervezés, toate acoperite aici:
 *   căutare · filtrare pe categorii · titlu + descriere scurtă + durată în
 *   minute · buton play · gestionarea drepturilor de abonat · descărcare
 *   unde e permis.
 *
 * ⚠️ Materialele din `hangtarSamples` sunt EXEMPLE de structură, nu
 * înregistrări reale. Categoriile, în schimb, sunt cele reale ale clientei.
 */

/**
 * Durata în felul în care o citește un om. „210 perc" e corect și necitibil:
 * peste o oră se citește în ore. Un elvonulás de jumătate de zi trebuie să
 * arate ca jumătate de zi.
 */
function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} perc`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m === 0 ? `${h} óra` : `${h},${Math.round((m / 60) * 10)} óra`
}

function AudioRow({ item }: { item: HangtarItem }) {
  return (
    <article className="audio-row">
      <button className="audio-row__play" type="button" aria-label={`${item.title} lejátszása`}>
        <Icon name="play" size={13} />
      </button>

      <div className="audio-row__body">
        <h4 className="audio-row__title">{item.title}</h4>
        <p className="audio-row__text">{item.text}</p>
      </div>

      <div className="audio-row__side">
        <span className="audio-meta">{formatDuration(item.minutes)}</span>
        <span className="audio-row__access">
          <span className={`audio-access audio-access--${item.access}`}>
            {item.access === 'member' ? 'Előfizetéssel' : 'Ingyenes'}
          </span>
          {/* Descărcarea apare doar unde clienta o permite — cerință
              explicită din documentul ei, nu opțiune globală. */}
          {item.download && (
            <a className="audio-row__download" href="#" aria-label={`${item.title} letöltése`}>
              <Icon name="download" size={16} />
            </a>
          )}
        </span>
      </div>
    </article>
  )
}

export function Hangtar() {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState<string | null>(null)

  const visible = hangtarSamples.filter(
    (s) =>
      (!active || s.category === active) &&
      s.title.toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <section id="hangtar" className="section section--alt">
      <div className="container container--narrow">
        <SectionHeading
          eyebrow={hangtarIntro.eyebrow}
          title={hangtarIntro.title}
          subtitle={hangtarIntro.subtitle}
          align="start"
        />

        {/* Căutare. `font-size: 1rem` e obligatoriu: sub 16px Safari pe iOS dă
            zoom automat la focus și nu revine. */}
        <div className="field">
          <label className="field__label" htmlFor="hangtar-search">
            Keresés
          </label>
          <div className="field__wrap">
            <input
              id="hangtar-search"
              className="field__input field__input--icon"
              type="search"
              value={query}
              placeholder={hangtarIntro.searchPlaceholder}
              onChange={(e) => setQuery(e.target.value)}
            />
            <span className="field__icon" aria-hidden>
              <Icon name="search" size={18} />
            </span>
          </div>
        </div>

        {/* Filtre. Activ vs inactiv se distinge prin varianta de badge —
            plin vs contur — nu doar prin nuanță. */}
        <div className="filterbar" role="group" aria-label="Kategóriák">
          <button type="button" onClick={() => setActive(null)} aria-pressed={active === null}>
            <Badge variant={active === null ? 'brand' : 'outline'}>Mind</Badge>
          </button>
          {hangtarCategories.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => setActive(c.title)}
              aria-pressed={active === c.title}
            >
              <Badge variant={active === c.title ? 'brand' : 'outline'}>{c.title}</Badge>
            </button>
          ))}
        </div>

        <div className="audio-list">
          {visible.map((item) => (
            <AudioRow key={item.title} item={item} />
          ))}
        </div>

        {visible.length === 0 && (
          <p className="audio-empty">Ebben a kategóriában még nincs anyag.</p>
        )}

        {/* Categoriile ca listă de răsfoire — vizitatoarea nouă nu știe ce caută.
            Lucrează ALĂTURI de intrarea după stare (StateEntry), nu în locul ei. */}
        <div className="grid grid--3 hangtar__cats">
          {hangtarCategories.map((c) => (
            <article key={c.slug} className="card card--flat">
              <h4>{c.title}</h4>
              <p className="hangtar__cat-text">{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
