/**
 * Langer Rozi — titlu de secțiune + motivul-semnătură: linia scurtă de 48px.
 *
 * UNDE MERGE linia: sub titlul unei secțiuni majore de pagină și sub h1-ul din
 * hero. Centrată când titlul e centrat, la stânga când titlul e la stânga.
 * Maximum 3–4 pe pagină.
 *
 * UNDE NU MERGE: sub titluri de card · sub fiecare paragraf · în rândurile
 * Hangtár-ului · în liste · în subsol · în „momentul de oprire" (ar transforma
 * oprirea în titlu de secțiune) · pe fundal verde pal, unde contrastul cade la
 * 3,21:1. Dacă apare peste tot, încetează să mai însemne ceva — atunci se
 * SCOATE (`rule={false}`), nu se micșorează.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  rule = true,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'center' | 'start'
  rule?: boolean
}) {
  return (
    <div className={`section-heading${align === 'start' ? ' section-heading--start' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {rule && <hr className={`rule${align === 'center' ? ' rule--center' : ''}`} />}
      {subtitle && <p>{subtitle}</p>}
    </div>
  )
}
