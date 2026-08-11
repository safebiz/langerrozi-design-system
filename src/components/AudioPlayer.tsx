import { Icon } from './Icon'
import { formatDuration } from '../lib/duration'

/**
 * Langer Rozi — bara de redare a Hangtár-ului.
 *
 * Extensia direcției C dincolo de listă: aceleași mijloace — linie de păr,
 * alb pe crem, inel de play desenat cu o singură linie — și nimic în plus.
 *
 * ⚠️ NU adăuga: vizualizator de undă, ecualizator animat, viteză de redare,
 * „acum se aude". Un player care se agită contrazice exact motivul pentru
 * care cineva deschide Hangtár-ul seara.
 *
 * E **singurul element lipit** din tot sistemul. Restul regulii rămâne în
 * picioare: fără antet lipicios, fără buton flotant, fără banner permanent.
 * Excepția se justifică fiindcă altfel nu știi ce se aude cât răsfoiești
 * lista — iar lista e lungă prin natura ei.
 */

function clock(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

export function AudioPlayer({
  title,
  minutes = 0,
  elapsed = 0,
  playing = false,
  download = false,
  onToggle,
  onSeek,
  onClose,
}: {
  title: string
  minutes?: number
  elapsed?: number
  playing?: boolean
  download?: boolean
  onToggle?: () => void
  onSeek?: (seconds: number) => void
  onClose?: () => void
}) {
  const total = minutes * 60
  const pct = total ? Math.max(0, Math.min(100, (elapsed / total) * 100)) : 0

  return (
    <div className="audio-player" role="region" aria-label="Lejátszó">
      <button
        className="audio-player__play"
        type="button"
        onClick={onToggle}
        aria-label={playing ? 'Megállítás' : 'Lejátszás'}
      >
        <Icon name={playing ? 'pause' : 'play'} size={14} />
      </button>

      <div className="audio-player__body">
        <p className="audio-player__title">{title}</p>
        {/* Zona de derulare are 44px; linia desenată are 1px. */}
        <div
          className="audio-player__seek"
          role="slider"
          tabIndex={0}
          aria-label="Pozíció"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={Math.round(elapsed)}
          onClick={(e) => {
            if (!onSeek) return
            const r = e.currentTarget.getBoundingClientRect()
            onSeek(((e.clientX - r.left) / r.width) * total)
          }}
        >
          <div className="audio-player__track">
            <span className="audio-player__fill" style={{ width: `${pct}%` }} />
          </div>
          <div className="audio-player__times">
            <span>{clock(elapsed)}</span>
            <span>{formatDuration(minutes)}</span>
          </div>
        </div>
      </div>

      <div className="audio-player__side">
        {download && (
          <a className="audio-player__icon" href="#" aria-label={`${title} letöltése`}>
            <Icon name="download" size={18} />
          </a>
        )}
        {onClose && (
          <button className="audio-player__icon" type="button" onClick={onClose} aria-label="Lejátszó bezárása">
            <Icon name="close" size={18} />
          </button>
        )}
      </div>
    </div>
  )
}
