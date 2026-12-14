import { useEffect, useRef } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { Mail, MessageCircle, Phone } from 'lucide-react'
import { company } from '../../data/company'
import { useLanguage } from '../../i18n/useLanguage'
import { mailHref, telHref, whatsappHref } from '../../utils/links'
import { Button } from '../ui/Button'
import { LanguageSwitch } from './LanguageSwitch'
import { NavLinks } from './NavLinks'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
  id: string
}

export function MobileMenu({ open, onClose, id }: MobileMenuProps) {
  const { t } = useLanguage()
  const panelRef = useRef<HTMLDivElement>(null)

  // Escape closes; focus moves into the panel when it opens.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    panelRef.current?.querySelector<HTMLElement>('a, button')?.focus()
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open ? (
        <m.div
          id={id}
          ref={panelRef}
          className="mobile-menu on-dark"
          role="dialog"
          aria-modal="true"
          aria-label={t.a11y.mainNav}
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <m.nav
            className="mobile-menu__body container"
            aria-label={t.a11y.mainNav}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            <NavLinks className="mobile-menu__links" onNavigate={onClose} />
            <div className="mobile-menu__actions">
              <Button to="/contact" variant="lime" onClick={onClose}>
                {t.cta.request}
              </Button>
              <LanguageSwitch className="lang-switch--light" />
            </div>
            <ul className="mobile-menu__contact">
              <li>
                <a href={telHref}>
                  <Phone size={18} aria-hidden="true" />
                  <span dir="ltr">{company.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={mailHref}>
                  <Mail size={18} aria-hidden="true" />
                  <span>{company.email}</span>
                </a>
              </li>
              <li>
                <a href={whatsappHref(t.contact.whatsappMsg)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>{t.contact.whatsapp}</span>
                </a>
              </li>
            </ul>
          </m.nav>
        </m.div>
      ) : null}
    </AnimatePresence>
  )
}
