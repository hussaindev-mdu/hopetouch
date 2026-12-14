import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { services, type ServiceMeta } from '../../data/services'
import { useLanguage } from '../../i18n/useLanguage'
import { Reveal } from '../ui/Reveal'
import { SplitWords } from '../ui/SplitWords'

function ServiceTile({ service, index }: { service: ServiceMeta; index: number }) {
  const { t } = useLanguage()
  const copy = t.services.items[service.id]
  const Icon = service.icon
  const hasImage = Boolean(service.image)
  return (
    <Reveal className={`service-cell span-${service.span}`} delay={(index % 3) * 0.07} y={36}>
      <article id={service.id} className={`service ${hasImage ? 'service--photo' : 'service--icon'}`}>
        {hasImage ? (
          <img src={service.image} alt={copy.alt} loading="lazy" decoding="async" className="service__img" />
        ) : (
          <Icon className="service__ghost" aria-hidden="true" strokeWidth={1} />
        )}
        <div className="service__body">
          <span className="service__icon">
            <Icon size={24} aria-hidden="true" />
          </span>
          <div className="service__text">
            <h3>{copy.title}</h3>
            <p>{copy.text}</p>
            <Link to={`/contact?service=${service.id}#request`} className="service__link">
              {t.cta.requestThis}
              <ArrowUpRight size={16} aria-hidden="true" className="flip-rtl" />
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

/** The nine services as an editorial grid: image-led tiles and icon tiles. */
export function ServicesGrid({ showAllLink = false }: { showAllLink?: boolean }) {
  const { t } = useLanguage()
  return (
    <section className="section section--paper services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head">
          <h2 id="services-title">
            <SplitWords text={t.services.title} />
          </h2>
          <Reveal>
            <p className="lead">{t.services.intro}</p>
            {showAllLink ? (
              <Link to="/services" className="text-link services__all">
                {t.cta.allServices}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            ) : null}
          </Reveal>
        </div>
        <div className="services__grid">
          {services.map((s, i) => (
            <ServiceTile key={s.id} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
