import { brand, contact, footerLinks } from '../data/content'

/**
 * Langer Rozi — subsol.
 *
 * Fundal verde închis (#2a4b3a): alb pe el dă 9,70:1.
 * Linkurile sunt ținte de atingere reale (44px), nu rânduri de 15px —
 * markup-ul e <div><a>, deci un selector pe `li` ar rata tot.
 */
export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <img className="footer__logo" src="/logo/logo-horizontal-white.png" alt="Langer Rozi — lelki egészségmegőrzés" />
          <p className="footer__motto">{brand.motto}</p>
          <p style={{ maxWidth: 320, fontSize: '0.9rem' }}>{brand.role}</p>
          <div>
            <a href={contact.emailHref}>{contact.email}</a>
          </div>
        </div>
        <div>
          <h4>Szolgáltatások</h4>
          {footerLinks.szolgaltatasok.map((l) => (
            <div key={l.href}>
              <a href={l.href}>{l.label}</a>
            </div>
          ))}
        </div>
        <div>
          <h4>Jogi</h4>
          {footerLinks.legal.map((l) => (
            <div key={l.href}>
              <a href={l.href}>{l.label}</a>
            </div>
          ))}
          <h4 style={{ marginTop: '1.5rem' }}>Közösség</h4>
          {contact.social.map((s) => (
            <div key={s.href}>
              <a href={s.href}>{s.label}</a>
            </div>
          ))}
        </div>
      </div>
      <div className="container footer__bottom">© {new Date().getFullYear()} {brand.name}</div>
    </footer>
  )
}
