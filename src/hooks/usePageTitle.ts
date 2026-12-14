import { useEffect } from 'react'
import { useLanguage } from '../i18n/useLanguage'

/** Sets the browser tab title for the current route. */
export function usePageTitle(page?: string) {
  const { t } = useLanguage()
  useEffect(() => {
    document.title = page ? `${page} | ${t.brand.name}` : `${t.brand.name} | ${t.brand.tagline}`
  }, [page, t])
}
