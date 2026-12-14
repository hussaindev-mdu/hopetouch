import { Globe, Handshake, ShieldCheck, Users } from 'lucide-react'
import { useLanguage } from '../../i18n/useLanguage'

const icons = [Users, ShieldCheck, Handshake, Globe]

/** The four values printed on the company profile banner. */
export function TrustStrip() {
  const { t } = useLanguage()
  return (
    <section className="trust on-dark" aria-label={t.brand.tagline}>
      <ul className="container trust__list">
        {t.strip.map((label, i) => {
          const Icon = icons[i]
          return (
            <li key={label}>
              <Icon size={22} aria-hidden="true" />
              <span>{label}</span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
