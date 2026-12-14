import { Fragment } from 'react'
import * as m from 'motion/react-m'
import { useReducedMotion } from 'motion/react'

interface SplitWordsProps {
  text: string
  delay?: number
  /** Animate on mount (hero) instead of on scroll. */
  immediate?: boolean
}

/** Headline whose words rise out of a mask one after another. */
export function SplitWords({ text, delay = 0, immediate = false }: SplitWordsProps) {
  const reduce = useReducedMotion()
  const words = text.split(' ')
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="split-word">
          <m.span
            className="split-word__inner"
            initial={reduce ? false : { y: '110%' }}
            {...(immediate
              ? { animate: { y: 0 } }
              : { whileInView: { y: 0 }, viewport: { once: true, margin: '0px 0px -10% 0px' } })}
            transition={{ duration: 0.9, delay: delay + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
          >
            {word}
          </m.span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </>
  )
}
