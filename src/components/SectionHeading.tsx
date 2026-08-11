/**
 * Langer Rozi — titlu de secțiune.
 *
 * Linia scurtă de sub titlu (48px, verde de brand) e motivul-semnătură din
 * machetele lui Rozi. Se folosește la titlurile de secțiune, nu peste tot —
 * dacă apare la fiecare paragraf, încetează să mai însemne ceva.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
}) {
  return (
    <div className="section-heading">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      <hr className="rule rule--center" />
      {subtitle && <p>{subtitle}</p>}
    </div>
  )
}
