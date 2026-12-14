import { useLanguage } from '../../i18n/useLanguage'
import { images } from '../../data/images'
import { Button } from '../ui/Button'
import { ParallaxFrame } from '../ui/ParallaxFrame'
import { Reveal } from '../ui/Reveal'
import { RouteLine } from '../ui/RouteLine'
import { SplitWords } from '../ui/SplitWords'

export function Hero() {
  const { t } = useLanguage()
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__ring hero__ring--a" />
        <span className="hero__ring hero__ring--b" />
        <span className="hero__glow" />
      </div>

      <div className="container hero__grid">
        <div className="hero__copy">
          <h1 id="hero-title" className="hero__title">
            <span className="hero__line">
              <SplitWords text={t.hero.line1} immediate delay={0.1} />
            </span>
            <span className="hero__line hero__line--accent">
              <SplitWords text={t.hero.line2} immediate delay={0.35} />
            </span>
          </h1>
          <Reveal delay={0.7} y={18}>
            <p className="hero__sub">{t.hero.sub}</p>
          </Reveal>
          <Reveal delay={0.82} y={18}>
            <p className="hero__desc">{t.hero.desc}</p>
          </Reveal>
          <Reveal delay={0.95} y={18} className="hero__actions">
            <Button to="/contact#request">{t.cta.request}</Button>
            <Button to="/services" variant="ghost">
              {t.cta.explore}
            </Button>
          </Reveal>
        </div>

        <div className="hero__visual">
          <ParallaxFrame
            src={images.construction}
            alt={t.hero.imgAlt}
            className="hero__main frame--leaf"
            eager
            travel={5}
            position="36% center"
          />
          <Reveal className="hero__inset" delay={0.6} y={34}>
            <img
              src={images.cleaning}
              alt={t.hero.imgAlt2}
              width={420}
              height={280}
              loading="eager"
              decoding="async"
            />
          </Reveal>
        </div>
      </div>

      <div className="container">
        <Reveal className="hero__ops" delay={1.1} y={12}>
          <p className="hero__ops-label">
            <span className="pulse" aria-hidden="true" />
            {t.hero.operating}
          </p>
          <p className="hero__ops-route" aria-hidden="true">
            <span className="is-bd">{t.hero.from}</span>
            <RouteLine />
            <span>{t.hero.to}</span>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
