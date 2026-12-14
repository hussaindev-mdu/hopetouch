import { images } from '../../data/images'
import { useLanguage } from '../../i18n/useLanguage'
import { ParallaxFrame } from '../ui/ParallaxFrame'
import { Reveal } from '../ui/Reveal'

export function VisionMission() {
  const { t } = useLanguage()
  return (
    <>
      <section className="vision on-dark" aria-labelledby="vision-title">
        <img src={images.teamSaudi} alt={t.vision.imgAlt} className="vision__bg" loading="lazy" decoding="async" />
        <div className="vision__shade" aria-hidden="true" />
        <div className="container vision__inner">
          <Reveal className="vision__panel">
            <h2 id="vision-title">{t.vision.title}</h2>
            <p>{t.vision.text}</p>
          </Reveal>
        </div>
      </section>

      <section className="mission" aria-labelledby="mission-title">
        <div className="container mission__grid">
          <ParallaxFrame
            src={images.warehouse}
            alt={t.mission.imgAlt}
            className="frame--arch mission__photo"
            ratio="4 / 4.4"
            position="45% center"
          />
          <Reveal className="mission__copy">
            <h2 id="mission-title">{t.mission.title}</h2>
            <p>{t.mission.text}</p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
