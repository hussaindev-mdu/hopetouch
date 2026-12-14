import { AboutOverview } from '../components/sections/AboutOverview'
import { CtaBand } from '../components/sections/CtaBand'
import { VisionMission } from '../components/sections/VisionMission'
import { PageHero } from '../components/ui/PageHero'
import { images } from '../data/images'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/useLanguage'

export default function AboutPage() {
  const { t } = useLanguage()
  usePageTitle(t.nav.about)
  return (
    <>
      <PageHero
        title={t.pages.about.title}
        lead={t.pages.about.lead}
        image={images.construction}
        imageAlt={t.hero.imgAlt}
        imagePosition="36% center"
      />
      <AboutOverview full />
      <VisionMission />
      <CtaBand />
    </>
  )
}
