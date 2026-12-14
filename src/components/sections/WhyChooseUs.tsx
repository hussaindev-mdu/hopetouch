import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { images } from '../../data/images'
import { useLanguage } from '../../i18n/useLanguage'
import { ParallaxFrame } from '../ui/ParallaxFrame'
import { Reveal } from '../ui/Reveal'
import { SplitWords } from '../ui/SplitWords'

export function WhyChooseUs({ showMoreLink = false }: { showMoreLink?: boolean }) {
  const { t } = useLanguage()
  return (
    <section className="section why" aria-labelledby="why-title">
      <div className="container why__grid">
        <div className="why__media">
          <ParallaxFrame
            src={images.loading}
            alt={t.why.imgAlt}
            className="frame--leaf"
            ratio="4 / 5"
            position="55% 30%"
          />
        </div>
        <div className="why__copy">
          <h2 id="why-title" className="why__title">
            <SplitWords text={t.why.title} />
          </h2>
          <ul className="why__list">
            {t.why.items.map((item, i) => (
              <Reveal as="li" key={item} delay={i * 0.06} y={22}>
                <span className="why__check">
                  <Check size={18} strokeWidth={3} aria-hidden="true" />
                </span>
                <span>{item}</span>
              </Reveal>
            ))}
          </ul>
          {showMoreLink ? (
            <Link to="/why-choose-us" className="text-link why__more">
              {t.cta.whyMore}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  )
}
