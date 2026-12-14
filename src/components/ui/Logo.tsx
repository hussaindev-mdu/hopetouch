import { Link } from 'react-router-dom'
import { images } from '../../data/images'
import { useLanguage } from '../../i18n/useLanguage'

/** The supplied company logo, shown unaltered (only cropped to its own circle). */
export function Logo({ size = 52, onDark = false }: { size?: number; onDark?: boolean }) {
  const { t } = useLanguage()
  return (
    <Link to="/" className={`logo ${onDark ? 'logo--dark' : ''}`} aria-label={t.brand.name}>
      <img
        src={images.logo}
        alt={t.brand.logoAlt}
        width={size}
        height={size}
        className="logo__mark"
        style={{ width: size, height: size }}
      />
      <span className="logo__text">
        <strong>{t.brand.short}</strong>
        <small>{t.brand.tagline}</small>
      </span>
    </Link>
  )
}
