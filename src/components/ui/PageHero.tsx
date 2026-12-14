import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { useLanguage } from '../../i18n/useLanguage'
import { ParallaxFrame } from './ParallaxFrame'
import { SplitWords } from './SplitWords'

interface PageHeroProps {
  title: string
  lead: string
  image: string
  imageAlt: string
  imagePosition?: string
  frame?: 'leaf' | 'arch'
}

/** Opening block shared by every interior page. */
export function PageHero({ title, lead, image, imageAlt, imagePosition, frame = 'leaf' }: PageHeroProps) {
  const { t } = useLanguage()
  return (
    <header className="page-hero">
      <div className="container page-hero__grid">
        <div>
          <nav className="page-hero__crumbs" aria-label="Breadcrumb">
            <Link to="/">{t.nav.home}</Link>
            <ChevronRight size={14} aria-hidden="true" className="flip-rtl" />
            <span aria-current="page">{title}</span>
          </nav>
          <h1>
            <SplitWords text={title} immediate />
          </h1>
          <p className="lead">{lead}</p>
        </div>
        <ParallaxFrame
          src={image}
          alt={imageAlt}
          className={`page-hero__media frame--${frame}`}
          eager
          position={imagePosition}
        />
      </div>
    </header>
  )
}
