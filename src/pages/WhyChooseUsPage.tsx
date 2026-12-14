import { CtaBand } from '../components/sections/CtaBand'
import { WhyChooseUs } from '../components/sections/WhyChooseUs'
import { PageHero } from '../components/ui/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { images } from '../data/images'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/useLanguage'

export default function WhyChooseUsPage() {
  const { t } = useLanguage()
  usePageTitle(t.nav.why)
  return (
    <>
      <PageHero
        title={t.pages.why.title}
        lead={t.pages.why.lead}
        image={images.warehouse}
        imageAlt={t.mission.imgAlt}
        imagePosition="45% center"
      />
      <WhyChooseUs />
      <section className="section section--paper pullquote">
        <div className="container">
          <Reveal>
            <blockquote>{t.about.quote}</blockquote>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
