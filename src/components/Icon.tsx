import type { CSSProperties, ReactNode } from 'react'

/**
 * Setul de iconițe.
 *
 * Repo-ul lui Rozi nu conținea niciun set — foloseam caracterul „▶" pentru play
 * și literele „F"/„I" în locul siglelor de social. Astea sunt glife desenate
 * pentru sistemul ăsta, în geometria obișnuită a iconițelor de linie:
 * casetă de 24, stroke 1.6, capete și îmbinări rotunde.
 *
 * Reguli:
 * - iconițele sunt LINII, nu forme pline. Umplerea dă greutate și grabă, adică
 *   exact ce brandul evită. Singura excepție e `play`: pe fotografie conturul
 *   dispare.
 * - culoarea vine din `currentColor`, niciodată hardcodată
 * - stroke 1.6, nu 2 — linia subțire se potrivește cu ductul logo-ului
 * - fără emoji, nicăieri; marcajul de listă e en dash „–"
 * - nu desena SVG-uri ad-hoc în componente: adaugă glifa aici
 *
 * Cele șase glife de STARE (`calm`, `overload`, `thoughts`, `tired`, `feelings`,
 * `self`) însoțesc tiparul „Most mire van szükséged?" — vezi StateEntry.tsx.
 */

export type IconName =
  | 'play' | 'pause' | 'search' | 'download' | 'clock' | 'check'
  | 'plus' | 'minus' | 'arrowRight' | 'menu' | 'close' | 'mail'
  | 'facebook' | 'instagram'
  | 'calm' | 'overload' | 'thoughts' | 'tired' | 'feelings' | 'self'

const glyphs: Record<IconName, ReactNode> = {
  play: <polygon points="6 3 20 12 6 21" />,
  pause: (
    <>
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v12" />
      <path d="m7 11 5 5 5-5" />
      <path d="M4 20h16" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5.5l3.5 2" />
    </>
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  plus: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  minus: <path d="M5 12h14" />,
  arrowRight: (
    <>
      <path d="M4 12h15" />
      <path d="m12 5 7 7-7 7" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </>
  ),
  mail: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  facebook: <path d="M17 3h-2.5A4.5 4.5 0 0 0 10 7.5V10H7.5v4H10v7h4v-7h2.5l.5-4H14V7.5a.5.5 0 0 1 .5-.5H17z" />,
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </>
  ),

  /* ---- Stările din „Most mire van szükséged?" ---------------------------
     Fiecare e o formă simplă, nu o ilustrație. Sensul îl duce textul de sub
     ea; glifa e doar ancoră vizuală și punct de reper la scanare. */
  calm: (
    <>
      <path d="M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
      <path d="M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
    </>
  ),
  overload: (
    <>
      <path d="m12 3 9 4.5-9 4.5-9-4.5z" />
      <path d="m3 12 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </>
  ),
  thoughts: (
    <>
      <circle cx="12" cy="10.5" r="7" />
      <path d="M8 20.5h.01" />
      <path d="M11 22h.01" />
    </>
  ),
  tired: (
    <>
      <rect x="2.5" y="7" width="16" height="10" rx="2.5" />
      <path d="M21.5 10.5v3" />
      <path d="M6 12h3" />
    </>
  ),
  feelings: <path d="M12 20.5 4.5 13a4.7 4.7 0 0 1 0-6.7 4.7 4.7 0 0 1 6.7 0l.8.8.8-.8a4.7 4.7 0 0 1 6.7 0 4.7 4.7 0 0 1 0 6.7z" />,
  self: (
    <>
      <path d="M12 21v-7" />
      <path d="M12 14c0-3.3 2.7-6 6-6 0 3.3-2.7 6-6 6z" />
      <path d="M12 14c0-2.8-2.2-5-5-5 0 2.8 2.2 5 5 5z" />
    </>
  ),
}

export function Icon({
  name,
  size = 20,
  strokeWidth = 1.6,
  className = '',
  style,
}: {
  name: IconName
  size?: number
  strokeWidth?: number
  className?: string
  style?: CSSProperties
}) {
  const filled = name === 'play'
  return (
    <svg
      className={className}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {glyphs[name]}
    </svg>
  )
}
