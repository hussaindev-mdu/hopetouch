import { useLanguage } from '../../i18n/useLanguage'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'

export function CtaBand() {
  const { t } = useLanguage()
  return (
    <section className="cta on-dark" aria-labelledby="cta-title">
      <svg className="cta__arcs" viewBox="0 0 600 600" aria-hidden="true">
        <circle cx="300" cy="300" r="120" />
        <circle cx="300" cy="300" r="190" />
        <circle cx="300" cy="300" r="260" />
        <circle cx="300" cy="300" r="330" />
      </svg>
      <div className="container cta__inner">
        <Reveal>
          <h2 id="cta-title">{t.ctaBand.title}</h2>
          <p className="cta__text">{t.ctaBand.text}</p>
        </Reveal>
        <Reveal delay={0.12} className="cta__actions">
          <Button to="/contact#request" variant="lime">
            {t.cta.request}
          </Button>
          <Button to="/contact#details" variant="ghost-light">
            {t.cta.contactTeam}
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
