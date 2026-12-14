import type { Copy } from './copy/en'

export interface NavItem {
  to: string
  key: keyof Copy['nav']
  end?: boolean
}

export const navItems: NavItem[] = [
  { to: '/', key: 'home', end: true },
  { to: '/about', key: 'about' },
  { to: '/services', key: 'services' },
  { to: '/recruitment', key: 'recruitment' },
  { to: '/why-choose-us', key: 'why' },
  { to: '/contact', key: 'contact' },
]
