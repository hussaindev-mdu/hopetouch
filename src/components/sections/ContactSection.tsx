import { Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { company } from '../../data/company'
import { useLanguage } from '../../i18n/useLanguage'
import { mailHref, telHref, whatsappHref } from '../../utils/links'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { ContactForm } from './ContactForm'

export function ContactSection() {
  const { t } = useLanguage()
  const c = t.contact
  return (
    <section className="section contact" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <Reveal className="contact__details on-dark">
          <div id="details" className="contact__anchor" />
          <h2 id="contact-title">{c.detailsTitle}</h2>
          <ul className="contact__list">
            <li>
              <Phone size={22} aria-hidden="true" />
              <div>
                <span>{c.phone}</span>
                <a href={telHref} dir="ltr">
                  {company.phoneDisplay}
                </a>
              </div>
            </li>
            <li>
              <Mail size={22} aria-hidden="true" />
              <div>
                <span>{c.email}</span>
                <a href={mailHref}>{company.email}</a>
              </div>
            </li>
            <li>
              <Globe size={22} aria-hidden="true" />
              <div>
                <span>{c.website}</span>
                <a href={company.websiteUrl} target="_blank" rel="noopener noreferrer">
                  {company.websiteDisplay}
                </a>
              </div>
            </li>
            <li>
              <MapPin size={22} aria-hidden="true" />
              <div>
                <span>{c.countries}</span>
                <strong>{c.countriesValue}</strong>
              </div>
            </li>
          </ul>
          <div className="contact__wa">
            <p>{c.whatsappHint}</p>
            <Button href={whatsappHref(c.whatsappMsg)} external variant="lime" arrow={false}>
              <MessageCircle size={20} aria-hidden="true" /> {c.whatsapp}
            </Button>
            <span className="sr-only">{t.a11y.whatsappOpens}</span>
          </div>
        </Reveal>

        <Reveal className="contact__form" delay={0.1}>
          <div id="request" className="contact__anchor" />
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
