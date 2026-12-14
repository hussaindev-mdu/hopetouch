import { ArrowRight } from 'lucide-react'
import { images } from '../../data/images'
import { useLanguage } from '../../i18n/useLanguage'
import { ParallaxFrame } from '../ui/ParallaxFrame'
import { Reveal } from '../ui/Reveal'
import { RouteLine } from '../ui/RouteLine'
import { SplitWords } from '../ui/SplitWords'

export function BangladeshOperations() {
  const { t } = useLanguage()
  const b = t.bangladesh
  return (
    <section className="section section--paper bd" aria-labelledby="bd-title">
      <div className="container">
        <div className="bd__top">
          <div className="stack">
            <h2 id="bd-title" className="bd__title">
              <SplitWords text={b.title} />
            </h2>
            <Reveal>
              <p className="lead">{b.text}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <blockquote className="bd__quote">{b.quote}</blockquote>
            </Reveal>
          </div>
          <ParallaxFrame
            src={images.teamBangladesh}
            alt={b.imgAlt}
            className="frame--leaf bd__photo"
            ratio="4 / 3.4"
          />
        </div>

        <Reveal className="bd__route" y={30}>
          <div className="bd__country">
            <h3>{b.bdLabel}</h3>
            <p className="bd__role">{b.bdRole}</p>
            <ul>
              {b.bdItems.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
          <div className="bd__link" aria-hidden="true">
            <RouteLine />
            <ArrowRight size={20} className="bd__link-arrow flip-rtl" />
          </div>
          <div className="bd__country bd__country--sa">
            <h3>{b.saLabel}</h3>
            <p className="bd__role">{b.saRole}</p>
            <ul>
              {b.saItems.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </Reveal>

        <ParallaxFrame
          src={images.bannerCountries}
          alt={b.bannerAlt}
          className="bd__banner"
          ratio="8 / 3"
          travel={0}
        />
      </div>
    </section>
  )
}
