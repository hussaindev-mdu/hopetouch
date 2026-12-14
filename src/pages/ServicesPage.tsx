import { CtaBand } from '../components/sections/CtaBand'
import { SelectionNote } from '../components/sections/SelectionNote'
import { ServicesGrid } from '../components/sections/ServicesGrid'
import { PageHero } from '../components/ui/PageHero'
import { images } from '../data/images'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/useLanguage'

export default function ServicesPage() {
  const { t } = useLanguage()
  usePageTitle(t.nav.services)
  return (
    <>
      <PageHero
        title={t.pages.services.title}
        lead={t.pages.services.lead}
        image={images.cleaning}
        imageAlt={t.services.items.cleaning.alt}
        frame="arch"
      />
      <ServicesGrid />
      <SelectionNote />
      <CtaBand />
    </>
  )
}
