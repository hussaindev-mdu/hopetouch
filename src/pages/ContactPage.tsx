import { ContactSection } from '../components/sections/ContactSection'
import { PageHero } from '../components/ui/PageHero'
import { images } from '../data/images'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/useLanguage'

export default function ContactPage() {
  const { t } = useLanguage()
  usePageTitle(t.nav.contact)
  return (
    <>
      <PageHero
        title={t.pages.contact.title}
        lead={t.pages.contact.lead}
        image={images.teamSaudi}
        imageAlt={t.about.imgAlt}
        imagePosition="50% 25%"
      />
      <ContactSection />
    </>
  )
}
