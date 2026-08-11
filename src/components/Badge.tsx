import type { ReactNode } from 'react'

/**
 * Langer Rozi — Badge.
 * Pastilă mică de etichetă, Montserrat UPPERCASE.
 *
 * ⚠️ Nu reduce lista de variante. `brand` vs `outline` e distincția
 * activ/inactiv din banda de filtre a Hangtár-ului; o variantă lipsă nu dă
 * eroare — cade tăcut pe `default`, iar filtrele își pierd complet starea.
 *
 * Nu există variantă roz: rozul e scos din brand (decizie 2026-08-11).
 */
export type BadgeVariant = 'default' | 'brand' | 'warm' | 'deep' | 'outline'

export function Badge({ children, variant = 'default' }: { children: ReactNode; variant?: BadgeVariant }) {
  return <span className={variant === 'default' ? 'badge' : `badge badge--${variant}`}>{children}</span>
}
