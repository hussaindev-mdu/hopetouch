import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import { Layout } from './components/layout/Layout'
import { LanguageProvider } from './i18n/LanguageProvider'
import HomePage from './pages/HomePage'

// Every page except Home is its own chunk, loaded on first visit.
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ServicesPage = lazy(() => import('./pages/ServicesPage'))
const RecruitmentPage = lazy(() => import('./pages/RecruitmentPage'))
const WhyChooseUsPage = lazy(() => import('./pages/WhyChooseUsPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

export default function App() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <LazyMotion features={domAnimation} strict>
          {/* BASE_URL is "/" locally and "/<repo>/" on GitHub Pages. */}
          <BrowserRouter basename={import.meta.env.BASE_URL}>
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="services" element={<ServicesPage />} />
                <Route path="recruitment" element={<RecruitmentPage />} />
                <Route path="why-choose-us" element={<WhyChooseUsPage />} />
                <Route path="contact" element={<ContactPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </LazyMotion>
      </MotionConfig>
    </LanguageProvider>
  )
}
