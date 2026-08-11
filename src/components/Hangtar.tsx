import { useState } from 'react'
import { hangtarCategories, hangtarIntro, hangtarSamples } from '../data/content'
import type { HangtarItem } from '../data/content'
import { SectionHeading } from './SectionHeading'
import { Badge } from './Badge'
import { Button } from './Button'
import { Icon } from './Icon'
import { AudioPlayer } from './AudioPlayer'
import { formatDuration } from '../lib/duration'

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
/**
 * Rândul are patru stări, toate lizibile FĂRĂ culoare — din inel și din text.
 * În lumina de seară, pe telefon, o diferență de nuanță nu se vede.
 *
 *   implicit  — inel de play desenat cu o linie
 *   playing   — inelul se aprinde + o linie de progres sub rând
 *   locked    — material cu abonament la care nu ai acces
 *   done      — ascultat până la capăt: o bifă de linie, nu o insignă
 */
export function AudioRow({
  item,
  playing = false,
  locked = false,
  done = false,
  progress = 0,
  onPlay,
  gateHref = '/hangtar-elofizetes',
  gateLabel = 'Előfizetéssel hallgatható',
}: {
  item: HangtarItem
  playing?: boolean
  locked?: boolean
  done?: boolean
  progress?: number
  onPlay?: () => void
  gateHref?: string
  gateLabel?: string
}) {
  const cls = ['audio-row', playing ? 'audio-row--playing' : '', locked ? 'audio-row--locked' : '']
    .filter(Boolean)
    .join(' ')

  return (
    <article className={cls}>
      <button
        className="audio-row__play"
        type="button"
        onClick={locked ? undefined : onPlay}
        aria-disabled={locked || undefined}
        aria-label={`${item.title} ${playing ? 'megállítása' : 'lejátszása'}`}
      >
        <Icon name={playing ? 'pause' : 'play'} size={13} />
      </button>

      <div className="audio-row__body">
        <h4 className="audio-row__title">{item.title}</h4>
        <p className="audio-row__text">{item.text}</p>
      </div>

      <div className="audio-row__side">
        <span className="audio-meta">{formatDuration(item.minutes)}</span>
        <span className="audio-row__access">
          {done && (
            <span className="audio-row__done" title="Végighallgatva">
              <Icon name="check" size={15} />
            </span>
          )}
          <span className={`audio-access audio-access--${item.access}`}>
            {item.access === 'member' ? 'Előfizetéssel' : 'Ingyenes'}
          </span>
          {/* Descărcarea apare doar unde clienta o permite — cerință explicită
              din documentul ei, nu opțiune globală. Când rândul e blocat,
              dispare: n-are sens să oferi descărcarea a ceva ce nu poți asculta. */}
          {item.download && !locked && (
            <a className="audio-row__download" href="#" aria-label={`${item.title} letöltése`}>
              <Icon name="download" size={16} />
            </a>
          )}
        </span>
      </div>

      {/* Nota de acces stă pe rândul ei, sub titlu — NU lângă durată, unde ar
          împinge coloana a treia peste marginea ecranului la 320px. */}
      {locked && (
        <p className="audio-row__note">
          {gateLabel} — <a href={gateHref}>megnézem, mit tartalmaz</a>
        </p>
      )}

      {playing && (
        <div className="audio-row__progress" role="presentation">
          <i style={{ width: `${Math.max(0, Math.min(100, progress))}%` }} />
        </div>
      )}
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

        {/* Numărul de materiale — informație, nu scor. */}
        <span className="audio-count">
          {visible.length} hanganyag
        </span>

        <div className="audio-list">
          {visible.map((item, i) => (
            <AudioRow
              key={item.title}
              item={item}
              /* Stările sunt demonstrate pe rânduri diferite, ca manualul să
                 le arate pe toate. Într-un site real vin din starea reală de
                 redare și din drepturile utilizatoarei. */
              playing={i === 0}
              progress={i === 0 ? 38 : 0}
              done={i === 1}
              locked={item.access === 'member' && i === 3}
              onPlay={() => undefined}
            />
          ))}
        </div>

        {visible.length === 0 && (
          <p className="audio-empty">Ebben a kategóriában még nincs anyag.</p>
        )}

        {/* Poarta de abonament: o notă la piciorul listei, nu un card și nu o
            ofertă. Fără preț — nu e stabilit — fără urgență, fără insignă. */}
        <div className="gate">
          <p>
            A hangtár egy része előfizetéssel érhető el. A havi ingyenes meditáció mindig
            mindenkinek szól.
          </p>
          <Button variant="secondary" href="/hangtar-elofizetes">
            Megnézem, mit tartalmaz
          </Button>
        </div>

        {/* Bara de redare — singurul element lipit din sistem. */}
        <AudioPlayer
          title={visible[0]?.title ?? 'Csendes megérkezés'}
          minutes={visible[0]?.minutes ?? 12}
          elapsed={274}
          playing
          download={visible[0]?.download}
          onToggle={() => undefined}
          onSeek={() => undefined}
          onClose={() => undefined}
        />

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
