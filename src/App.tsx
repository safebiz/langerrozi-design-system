import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Pause } from './components/Pause'
import { Services } from './components/Services'
import { StateEntry, QuickHelp } from './components/StateEntry'
import { Hangtar } from './components/Hangtar'
import { Steps } from './components/Steps'
import { Offers } from './components/Offers'
import { LeadMagnet } from './components/LeadMagnet'
import { About } from './components/About'
import { Testimonials } from './components/Testimonials'
import { FAQ } from './components/FAQ'
import { EmailTemplate } from './components/EmailTemplate'
import { Footer } from './components/Footer'
import { SectionHeading } from './components/SectionHeading'
import { Button } from './components/Button'
import { Badge } from './components/Badge'

/**
 * Vitrina design system-ului Langer Rozi.
 *
 * NU e site-ul. E vocabularul din care se compune site-ul (faza B/C).
 * Ordinea de aici e o ilustrare a motivelor, nu arhitectura paginii
 * principale — aceea e în `redesign/VIZIUNE-ROZI-2026-08.md`.
 */

const palette = [
  { name: 'Márkazöld (logó)', hex: '#5c755f', note: 'gombok, ikonok, akcentus' },
  { name: 'Sötétzöld', hex: '#2a4b3a', note: 'címsorok, sötét háttér' },
  { name: 'Halványzöld', hex: '#bfd3c9', note: 'szakaszháttér, kártya' },
  { name: 'Bézs', hex: '#e8dfd4', note: 'meleg akcentus' },
  { name: 'Krém', hex: '#f8f5f1', note: 'az oldal háttere' },
  { name: 'Menta', hex: '#f5faf7', note: 'nagyon halvány háttér' },
  { name: 'Antracit', hex: '#2b2d2f', note: 'folyószöveg' },
  { name: 'Fehér', hex: '#ffffff', note: 'kártya, kontraszt' },
]

const logos = [
  { src: '/logo/logo-horizontal-color.png', label: 'Alapváltozat — márkazöld', bg: 'var(--color-cream)' },
  { src: '/logo/logo-horizontal-white.png', label: 'Sötét háttéren', bg: 'var(--color-brand-deep)' },
  { src: '/logo/logo-horizontal-ink.png', label: 'Antracit — nyomtatás', bg: 'var(--color-white)' },
  { src: '/logo/logo-mark-color.png', label: 'Színes jel (favicon, avatar)', bg: 'var(--color-white)' },
]

export function App() {
  return (
    <>
      <Header />
      <Hero />
      <Pause />
      <Services />
      <Steps />
      {/* Cele două intrări în Hangtár, înaintea bibliotecii propriu-zise:
          după STARE și după MOMENT. Vizitatoarea nu știe ce categorie caută. */}
      <StateEntry />
      <QuickHelp />
      <Hangtar />
      <Offers />
      <LeadMagnet />
      <About />
      <Testimonials />
      <FAQ />
      <EmailTemplate />

      {/* ---- STYLE GUIDE (referință pentru Claude Design) ---- */}
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Design system" title="Stíluskészlet" />

          <h3>Logó</h3>
          <p style={{ color: 'var(--text-muted)' }}>
            A logót <strong>nem rajzoljuk újra</strong> — képfájlként használjuk. A színes jelben lévő rózsaszín
            kikerült a palettából, ezért a felületen az egyszínű zöld változat az alapértelmezett.
          </p>
          <div className="logo-strip" style={{ marginBottom: '3rem' }}>
            {logos.map((l) => (
              <figure key={l.src} style={{ background: l.bg }}>
                <img src={l.src} alt={l.label} />
                <figcaption style={{ color: l.bg === 'var(--color-brand-deep)' ? 'rgba(255,255,255,0.8)' : undefined }}>
                  {l.label}
                </figcaption>
              </figure>
            ))}
          </div>

          <h3>Színek</h3>
          <div className="swatches" style={{ marginBottom: '3rem' }}>
            {palette.map((c) => (
              <div className="swatch" key={c.hex}>
                <div className="swatch__color" style={{ background: c.hex }} />
                <div className="swatch__meta">
                  <strong>{c.name}</strong>
                  <code>{c.hex}</code>
                  <div style={{ color: 'var(--text-muted)' }}>{c.note}</div>
                </div>
              </div>
            ))}
          </div>

          <h3>Tipográfia</h3>
          <div style={{ marginBottom: '3rem' }}>
            <h1>Címsor H1 — Cormorant Garamond</h1>
            <h2>Címsor H2 — Cormorant Garamond</h2>
            <h3>Címsor H3 — Cormorant Garamond</h3>
            <h4>Kártyacím H4 — Roboto Medium (nem serif: 22px alatt a serif törékeny)</h4>
            <span className="eyebrow">Címke — Montserrat</span>
            <p style={{ fontSize: 'var(--fs-lead)', color: 'var(--text-muted)' }}>
              Bevezető — Roboto Light. Magyar ékezetek: ő ű á é í ó ö ú ü. Egészségmegőrzés, ítélkezésmentes.
            </p>
            <p>Folyószöveg — Roboto Light, 1,7 sorköz, legfeljebb 68 karakter soronként.</p>
          </div>

          <h3>Gombok és címkék</h3>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <Button variant="primary">érdekel</Button>
            <Button variant="secondary">Megnézem</Button>
            <Badge>Elcsendesedések</Badge>
            <Badge variant="brand">Aktív szűrő</Badge>
            <Badge variant="outline">Inaktív szűrő</Badge>
            <Badge variant="warm">Ingyenes</Badge>
            <Badge variant="deep">Előfizetés</Badge>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
