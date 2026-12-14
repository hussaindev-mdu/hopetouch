import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../../i18n/useLanguage'
import { images } from '../../data/images'
import { ParallaxFrame } from '../ui/ParallaxFrame'
import { Reveal } from '../ui/Reveal'
import { SplitWords } from '../ui/SplitWords'

/** Company overview. `full` adds the third paragraph, strengths and the pull quote. */
export function AboutOverview({ full = false }: { full?: boolean }) {
  const { t } = useLanguage()
  const a = t.about
  return (
    <section className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__media">
          <ParallaxFrame
            src={images.teamSaudi}
            alt={a.imgAlt}
            className="about__photo frame--arch"
            ratio="4 / 4.7"
            position="50% 30%"
          />
          {full ? (
            <Reveal className="about__quote" delay={0.2}>
              <blockquote>{a.quote}</blockquote>
            </Reveal>
          ) : null}
        </div>

        <div className="about__copy stack">
          <h2 id="about-title" className="about__title">
            <SplitWords text={a.title} />
          </h2>
          <Reveal>
            <p className="lead">{a.p1}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <p>{a.p2}</p>
          </Reveal>
          {full ? (
            <Reveal delay={0.12}>
              <p>{a.p3}</p>
            </Reveal>
          ) : null}

          {full ? (
            <Reveal delay={0.1}>
              <h3 className="about__strengths-title">{a.strengthsTitle}</h3>
              <dl className="strengths">
                {a.strengths.map((s) => (
                  <div key={s.title}>
                    <dt>{s.title}</dt>
                    <dd>{s.text}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ) : (
            <Reveal delay={0.12}>
              <p>{a.p3}</p>
              <Link to="/about" className="text-link about__more">
                {t.cta.aboutMore}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
