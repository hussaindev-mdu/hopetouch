import { AboutOverview } from '../components/sections/AboutOverview'
import { BangladeshOperations } from '../components/sections/BangladeshOperations'
import { CtaBand } from '../components/sections/CtaBand'
import { Hero } from '../components/sections/Hero'
import { RecruitmentStrength } from '../components/sections/RecruitmentStrength'
import { ServicesGrid } from '../components/sections/ServicesGrid'
import { TrustStrip } from '../components/sections/TrustStrip'
import { WhyChooseUs } from '../components/sections/WhyChooseUs'
import { usePageTitle } from '../hooks/usePageTitle'

export default function HomePage() {
  usePageTitle()
  return (
    <>
      <Hero />
      <TrustStrip />
      <AboutOverview />
      <ServicesGrid showAllLink />
      <RecruitmentStrength showMoreLink />
      <WhyChooseUs showMoreLink />
      <BangladeshOperations />
      <CtaBand />
    </>
  )
}
