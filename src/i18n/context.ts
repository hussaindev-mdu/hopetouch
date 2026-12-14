import { createContext } from 'react'
import type { Copy } from '../data/copy/en'

export type Lang = 'en' | 'ar'

export interface LanguageState {
  lang: Lang
  dir: 'ltr' | 'rtl'
  t: Copy
  toggle: () => void
}

export const LanguageContext = createContext<LanguageState | null>(null)
