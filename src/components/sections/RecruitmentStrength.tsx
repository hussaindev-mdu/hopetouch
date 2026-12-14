import { Link } from 'react-router-dom'
import { ArrowRight, Building2, FileCheck2, ListChecks, Plane, Radar, Search } from 'lucide-react'
import { company } from '../../data/company'
import { useLanguage } from '../../i18n/useLanguage'
import { Counter } from '../ui/Counter'
import { Reveal } from '../ui/Reveal'

const icons = [Radar, Building2, Search, FileCheck2, Plane, ListChecks]

export function RecruitmentStrength({ showMoreLink = false }: { showMoreLink?: boolean }) {
  const { t } = useLanguage()
  const s = t.strength
  return (
    <section className="section section--dark strength on-dark" aria-labelledby="strength-title">
      <div className="strength__glow" aria-hidden="true" />
      <div className="container">
        <div className="strength__top">
          <div>
            <h2 id="strength-title" className="strength__headline">
              <span className="sr-only">{s.title}: </span>
              {s.big} <Counter to={company.monthlyCapacity} className="strength__num" /> {s.unit}
            </h2>
          </div>
          <Reveal className="strength__aside" delay={0.1}>
            <p className="lead">{s.lead}</p>
            <p className="strength__note">{s.note}</p>
            {showMoreLink ? (
              <Link to="/recruitment" className="text-link">
                {t.cta.recruitmentMore}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            ) : null}
          </Reveal>
        </div>

        <ul className="strength__list">
          {s.items.map((item, i) => {
            const Icon = icons[i]
            return (
              <Reveal as="li" className="strength__item" key={item.title} delay={(i % 3) * 0.08} y={24}>
                <Icon size={26} aria-hidden="true" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
