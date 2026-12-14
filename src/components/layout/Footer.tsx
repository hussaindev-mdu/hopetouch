import { Link } from 'react-router-dom'
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { company } from '../../data/company'
import { navItems } from '../../data/nav'
import { services } from '../../data/services'
import { useLanguage } from '../../i18n/useLanguage'
import { mailHref, telHref, whatsappHref } from '../../utils/links'
import { Logo } from '../ui/Logo'

const YEAR = new Date().getFullYear()

export function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="footer on-dark">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo size={64} onDark />
          <p>{t.footer.intro}</p>
        </div>

        <nav aria-label={t.a11y.footerNav}>
          <h2 className="footer__head">{t.footer.explore}</h2>
          <ul>
            {navItems.map((n) => (
              <li key={n.to}>
                <Link to={n.to}>{t.nav[n.key]}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="footer__head">{t.footer.servicesHead}</h2>
          <ul>
            {services.map((s) => (
              <li key={s.id}>
                <Link to={`/services#${s.id}`}>{t.services.items[s.id].title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="footer__head">{t.footer.contactHead}</h2>
          <ul className="footer__contact">
            <li>
              <Phone size={17} aria-hidden="true" />
              <a href={telHref} dir="ltr">
                {company.phoneDisplay}
              </a>
            </li>
            <li>
              <Mail size={17} aria-hidden="true" />
              <a href={mailHref}>{company.email}</a>
            </li>
            <li>
              <MessageCircle size={17} aria-hidden="true" />
              <a href={whatsappHref(t.contact.whatsappMsg)} target="_blank" rel="noopener noreferrer">
                {t.contact.whatsapp}
              </a>
            </li>
            <li>
              <MapPin size={17} aria-hidden="true" />
              <span>
                {t.footer.operating} {t.contact.countriesValue}
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer__legal">
        <p>
          © {YEAR} {t.brand.name}. {t.footer.rights}
        </p>
        <a href={company.websiteUrl} target="_blank" rel="noopener noreferrer">
          {company.websiteDisplay}
        </a>
      </div>
    </footer>
  )
}
