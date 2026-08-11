import { services, servicesIntro } from '../data/content'
import { SectionHeading } from './SectionHeading'
import { ServiceCard } from './ServiceCard'

/**
 * Langer Rozi — lista de servicii.
 *
 * Rozi a cerut ca fiecare serviciu să aibă pagină proprie, nu totul într-un
 * text lung. Cardul e intrarea către acea pagină.
 *
 * Statusul 'planned' (Együttműködések, Online anyagok) e informație de
 * arhitectură, nu etichetă de vânzare — de aceea nu apare ca badge
 * „În curând" pe card. Nimic pe site nu trebuie să pară în construcție.
 */
export function Services({ onService }: { onService?: (slug: string) => void }) {
  return (
    <section id="szolgaltatasok" className="section">
      <div className="container">
        <SectionHeading eyebrow={servicesIntro.eyebrow} title={servicesIntro.title} subtitle={servicesIntro.subtitle} />
        <div className="grid grid--3">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} onSelect={onService} />
          ))}
        </div>
      </div>
    </section>
  )
}
