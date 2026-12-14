import { useCallback, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useScrolled } from '../../hooks/useScrolled'
import { useScrollLock } from '../../hooks/useScrollLock'
import { useLanguage } from '../../i18n/useLanguage'
import { Button } from '../ui/Button'
import { Logo } from '../ui/Logo'
import { LanguageSwitch } from './LanguageSwitch'
import { MobileMenu } from './MobileMenu'
import { NavLinks } from './NavLinks'

const MENU_ID = 'mobile-menu'

export function Header() {
  const { t } = useLanguage()
  const scrolled = useScrolled()
  const { pathname } = useLocation()
  // The menu is "open" only for the route it was opened on, so navigating closes it.
  const [openPath, setOpenPath] = useState<string | null>(null)
  const open = openPath === pathname
  const close = useCallback(() => setOpenPath(null), [])

  useScrollLock(open)

  return (
    <>
    <header className={`site-header ${scrolled || open ? 'is-solid' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container site-header__bar">
        <Logo size={50} onDark={open} />
        <nav className="site-header__nav" aria-label={t.a11y.mainNav}>
          <NavLinks className="nav-list" />
        </nav>
        <div className="site-header__actions">
          <LanguageSwitch />
          <Button to="/contact" small className="site-header__cta">
            {t.cta.request}
          </Button>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls={MENU_ID}
            aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            {open ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
    {/* Sibling of the header: backdrop-filter on the header would otherwise trap this fixed panel. */}
    <MobileMenu open={open} onClose={close} id={MENU_ID} />
    </>
  )
}
