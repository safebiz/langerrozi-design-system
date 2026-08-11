import { useState } from 'react'
import { Button } from './Button'
import { Icon } from './Icon'
import { nav, contact } from '../data/content'

/**
 * Langer Rozi — Header MOBILE-FIRST.
 *
 * Mobil  : bară de 64px — logo + buton „Menü". Navigația se desfășoară
 *          dedesubt la apăsare, cu rânduri de minimum 44px.
 * Desktop: de la 900px totul pe un rând; butonul dispare, panoul e mereu
 *          vizibil (din CSS, nu din starea React).
 *
 * ⚠️ Un meniu ascuns pe telefon CERE un înlocuitor. Fără el, site-ul rămâne
 * pur și simplu fără navigație pe mobil — publicul lui Rozi e majoritar pe
 * telefon, deci ar fi cea mai scumpă greșeală posibilă aici.
 *
 * Logo: varianta MONO VERDE, nu cea color. Rozul din marcă e scos din brand
 * (decizie 2026-08-11), deci în interfață apare logo-ul verde.
 */
export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="header">
      <div className="header__bar">
        <a href="/" aria-label="Langer Rozi — főoldal">
          <img className="header__logo" src="/logo/logo-horizontal-color.png" alt="Langer Rozi — lelki egészségmegőrzés" />
        </a>
        <button
          className="header__toggle"
          type="button"
          aria-expanded={open}
          aria-controls="lr-nav"
          onClick={() => setOpen((v) => !v)}
        >
          Menü
        </button>
      </div>

      <div className="header__panel" id="lr-nav" data-open={open}>
        <nav className="header__nav">
          {nav.primary.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <Button href={nav.primaryCta.href}>{nav.primaryCta.label}</Button>
          <div className="header__social">
            {contact.social.map((s) => (
              <a key={s.href} href={s.href} aria-label={s.label} title={s.label}>
                <Icon name={s.label.toLowerCase() === 'facebook' ? 'facebook' : 'instagram'} size={18} />
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  )
}
