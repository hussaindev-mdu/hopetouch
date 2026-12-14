import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { useLanguage } from '../../i18n/useLanguage'
import { Header } from '../navigation/Header'
import { Footer } from './Footer'
import { ScrollManager } from './ScrollManager'

export function Layout() {
  const { t } = useLanguage()
  return (
    <>
      <a href="#main" className="skip-link">
        {t.a11y.skip}
      </a>
      <ScrollManager />
      <Header />
      <main id="main">
        <Suspense fallback={<div className="route-loading" aria-hidden="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
