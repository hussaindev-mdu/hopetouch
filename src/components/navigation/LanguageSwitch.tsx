import { Languages } from 'lucide-react'
import { useLanguage } from '../../i18n/useLanguage'

export function LanguageSwitch({ className = '' }: { className?: string }) {
  const { t, toggle, lang } = useLanguage()
  return (
    <button
      type="button"
      className={`lang-switch ${className}`}
      onClick={toggle}
      aria-label={t.a11y.switchLabel}
      lang={lang === 'en' ? 'ar' : 'en'}
    >
      <Languages size={18} aria-hidden="true" />
      <span>{t.a11y.switchTo}</span>
    </button>
  )
}
