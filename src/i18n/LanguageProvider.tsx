import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { en } from '../data/copy/en'
import { ar } from '../data/copy/ar'
import { LanguageContext, type Lang, type LanguageState } from './context'

const STORAGE_KEY = 'ht-lang'

function readStoredLang(): Lang {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'ar' ? 'ar' : 'en'
  } catch {
    return 'en'
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // English is the default; a previous explicit choice is remembered.
  const [lang, setLang] = useState<Lang>(readStoredLang)

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* storage unavailable: the choice simply is not remembered */
    }
  }, [lang])

  const toggle = useCallback(() => setLang((l) => (l === 'en' ? 'ar' : 'en')), [])

  const value = useMemo<LanguageState>(
    () => ({ lang, dir: lang === 'ar' ? 'rtl' : 'ltr', t: lang === 'ar' ? ar : en, toggle }),
    [lang, toggle],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
