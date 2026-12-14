import { NavLink } from 'react-router-dom'
import { navItems } from '../../data/nav'
import { useLanguage } from '../../i18n/useLanguage'

export function NavLinks({ className = '', onNavigate }: { className?: string; onNavigate?: () => void }) {
  const { t } = useLanguage()
  return (
    <ul className={className}>
      {navItems.map((item) => (
        <li key={item.to}>
          <NavLink to={item.to} end={item.end} onClick={onNavigate}>
            <span>{t.nav[item.key]}</span>
          </NavLink>
        </li>
      ))}
    </ul>
  )
}
