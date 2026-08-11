import type { CSSProperties, ElementType, ReactNode } from 'react'

/**
 * Langer Rozi — Card. Alb pe crem, colț 24px, contur cald, umbră aproape
 * absentă: cardul se distinge prin contrastul de fundal, nu prin umbră —
 * umbra puternică sugerează grabă și interfață de aplicație.
 *
 * `flat`  — nu se ridică la hover (grile informative, liste de referință)
 * `quiet` — fără fundal și fără contur; rămâne doar spațierea
 */
export function Card({
  children,
  variant = 'default',
  className = '',
  style,
  as: Tag = 'div' as ElementType,
}: {
  children: ReactNode
  variant?: 'default' | 'flat' | 'quiet'
  className?: string
  style?: CSSProperties
  as?: ElementType
}) {
  const v = variant === 'default' ? '' : ` card--${variant}`
  return (
    <Tag className={`card${v}${className ? ' ' + className : ''}`} style={style}>
      {children}
    </Tag>
  )
}
