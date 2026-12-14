import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

type Variant = 'primary' | 'lime' | 'ghost' | 'ghost-light'

interface ButtonProps {
  children: ReactNode
  variant?: Variant
  small?: boolean
  /** Internal route. */
  to?: string
  /** External link, tel:, mailto: */
  href?: string
  external?: boolean
  arrow?: boolean
  type?: 'button' | 'submit'
  onClick?: () => void
  className?: string
  ariaLabel?: string
}

const variantClass: Record<Variant, string> = {
  primary: '',
  lime: 'btn--lime',
  ghost: 'btn--ghost',
  'ghost-light': 'btn--ghost-light',
}

export function Button({
  children,
  variant = 'primary',
  small,
  to,
  href,
  external,
  arrow = true,
  type = 'button',
  onClick,
  className = '',
  ariaLabel,
}: ButtonProps) {
  const cls = `btn ${variantClass[variant]} ${small ? 'btn--sm' : ''} ${className}`.trim()
  const inner = (
    <>
      <span>{children}</span>
      {arrow ? <ArrowRight className="btn__arrow" size={18} aria-hidden="true" /> : null}
    </>
  )
  if (to) {
    return (
      <Link to={to} className={cls} aria-label={ariaLabel}>
        {inner}
      </Link>
    )
  }
  if (href) {
    return (
      <a
        href={href}
        className={cls}
        aria-label={ariaLabel}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {inner}
      </a>
    )
  }
  return (
    <button type={type} className={cls} onClick={onClick} aria-label={ariaLabel}>
      {inner}
    </button>
  )
}
