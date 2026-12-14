import { useLanguage } from '../../i18n/useLanguage'
import { Reveal } from '../ui/Reveal'

export function SelectionNote() {
  const { t } = useLanguage()
  return (
    <section className="section section--dark selection on-dark">
      <div className="container selection__inner">
        <Reveal>
          <h2>{t.services.selectionTitle}</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="selection__text">{t.services.selection}</p>
        </Reveal>
      </div>
    </section>
  )
}
