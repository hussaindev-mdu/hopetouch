import { BangladeshOperations } from '../components/sections/BangladeshOperations'
import { CtaBand } from '../components/sections/CtaBand'
import { RecruitmentProcess } from '../components/sections/RecruitmentProcess'
import { RecruitmentStrength } from '../components/sections/RecruitmentStrength'
import { PageHero } from '../components/ui/PageHero'
import { images } from '../data/images'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/useLanguage'

export default function RecruitmentPage() {
  const { t } = useLanguage()
  usePageTitle(t.nav.recruitment)
  return (
    <>
      <PageHero
        title={t.pages.recruitment.title}
        lead={t.pages.recruitment.lead}
        image={images.professionals}
        imageAlt={t.services.items.manpower.alt}
      />
      <RecruitmentStrength />
      <RecruitmentProcess />
      <BangladeshOperations />
      <CtaBand />
    </>
  )
}
