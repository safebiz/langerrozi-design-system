import type { Service } from '../data/content'

/**
 * Langer Rozi — card de serviciu.
 *
 * Eticheta de format (KIZÁRÓLAG ONLINE / SZEMÉLYES ÉS ONLINE) e preluată
 * verbatim de pe site — e felul ei de a spune „cum se întâmplă", înainte de
 * a spune „ce e".
 *
 * Butonul e scris ca reacția cititoarei („érdekel" = mă interesează), nu ca
 * ordin către ea. Vezi voice.ts → buttons.
 */
export function ServiceCard({ service, onSelect }: { service: Service; onSelect?: (slug: string) => void }) {
  const inner = (
    <>
      <span className="service-card__format">{service.format}</span>
      <h4>{service.title}</h4>
      <p>{service.text}</p>
      <span className="link">érdekel →</span>
    </>
  )

  if (onSelect) {
    return (
      <button type="button" className="card service-card service-card--btn" onClick={() => onSelect(service.slug)}>
        {inner}
      </button>
    )
  }

  return <article className="card service-card">{inner}</article>
}
