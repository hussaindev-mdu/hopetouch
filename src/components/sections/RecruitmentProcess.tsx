import * as m from 'motion/react-m'
import { useReducedMotion } from 'motion/react'
import { useLanguage } from '../../i18n/useLanguage'
import { Reveal } from '../ui/Reveal'
import { SplitWords } from '../ui/SplitWords'

export function RecruitmentProcess() {
  const { t, dir } = useLanguage()
  const reduce = useReducedMotion()
  const p = t.process
  return (
    <section className="section process" aria-labelledby="process-title">
      <div className="container">
        <div className="section-head">
          <h2 id="process-title">
            <SplitWords text={p.title} />
          </h2>
          <Reveal>
            <p className="lead">{p.lead}</p>
          </Reveal>
        </div>

        <div className="process__wrap">
          <m.span
            className="process__rail"
            aria-hidden="true"
            style={{ transformOrigin: dir === 'rtl' ? 'right' : 'left' }}
            initial={reduce ? false : { scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: '0px 0px -20% 0px' }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          />
          <ol className="process__steps">
            {p.steps.map((step, i) => (
              <Reveal as="li" className="process__step" key={step.title} delay={i * 0.12} y={30}>
                <span className="process__node tnum">{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
        <p className="process__disclaimer">{p.disclaimer}</p>
      </div>
    </section>
  )
}
