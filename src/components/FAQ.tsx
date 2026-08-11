import { useState } from 'react'
import { faqs } from '../data/content'
import { SectionHeading } from './SectionHeading'

/**
 * Langer Rozi — GYIK (întrebări frecvente).
 *
 * Rozi a cerut GYIK pe pagina principală. Întrebările din content.ts sunt
 * MATERIAL DE TEST scris în vocea ei, sprijinit pe texte reale de pe
 * paginile de servicii — site-ul nu are încă o pagină GYIK.
 *
 * Butonul are minimum 44px înălțime: pe telefon se apasă rândul, nu semnul „+".
 */
export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="gyik" className="section">
      <div className="container container--narrow">
        <SectionHeading eyebrow="GYIK" title="Gyakori kérdések" />
        <div className="faq">
          {faqs.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={item.q} className={`faq__item${isOpen ? ' is-open' : ''}`}>
                <button className="faq__q" type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}>
                  <span>{item.q}</span>
                  <span className="faq__icon" aria-hidden>
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && <p className="faq__a">{item.a}</p>}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
