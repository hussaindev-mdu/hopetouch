import { useRef } from 'react'
import * as m from 'motion/react-m'
import { useReducedMotion, useScroll, useTransform } from 'motion/react'

interface ParallaxFrameProps {
  src: string
  alt: string
  className?: string
  /** Fixed aspect ratio, e.g. "4 / 3". Prevents layout shift. */
  ratio?: string
  eager?: boolean
  /** Parallax travel, as a percentage of the frame height. */
  travel?: number
  position?: string
}

/** Rounded image container: clip reveal on entry, gentle parallax on scroll. */
export function ParallaxFrame({
  src,
  alt,
  className = '',
  ratio,
  eager = false,
  travel = 7,
  position = 'center',
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  // Overscan just enough that the travelling image never exposes the frame edge.
  const t = travel / 100
  const overscan = `${((t / (1 - 2 * t)) * 100).toFixed(2)}%`
  const y = useTransform(scrollYProgress, [0, 1], [`-${travel}%`, `${travel}%`])

  return (
    <m.div
      ref={ref}
      className={`frame ${className}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
      initial={reduce || eager ? false : { clipPath: 'inset(0 0 100% 0)' }}
      whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <m.div className="parallax-inner" style={reduce ? { inset: 0 } : { y, insetBlock: `-${overscan}` }}>
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={eager ? 'high' : 'auto'}
          style={{ objectPosition: position }}
        />
      </m.div>
    </m.div>
  )
}
