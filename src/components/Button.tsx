import type { ReactNode } from 'react'

/**
 * Langer Rozi — Buton.
 *
 * Copy-ul e reacția cititoarei („Meghallgatom", „érdekel"), nu un ordin către
 * ea. Interzis: „Vásárolj most", „Kattints ide", „Ne maradj le".
 *
 * Hover-ul merge pe verde ÎNCHIS, niciodată pe verde pal: alb pe #bfd3c9 dă
 * 1,57:1, adică text invizibil. Site-ul live face exact greșeala asta.
 */
type Variant = 'primary' | 'secondary' | 'ghost' | 'on-dark'

export function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  block = false,
  disabled = false,
  type = 'button',
}: {
  children: ReactNode
  variant?: Variant
  href?: string
  onClick?: () => void
  block?: boolean
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}) {
  const cls = `btn btn--${variant}${block ? ' btn--block' : ''}`

  if (href) {
    return (
      <a className={cls} href={href} aria-disabled={disabled || undefined} onClick={onClick}>
        {children}
      </a>
    )
  }

  return (
    <button className={cls} type={type} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}
