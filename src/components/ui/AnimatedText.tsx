import { motion, useReducedMotion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { EASE, VIEWPORT_ONCE } from '../../lib/motion'

type TextTag = 'h1' | 'h2' | 'h3' | 'p' | 'span'

// Not: Gözlem (whileInView) üst öğede yapılır; kelimeler variant ile animasyon alır.
// Kelime span'ları başlangıçta overflow-hidden ile tamamen gizlendiğinden,
// IntersectionObserver'ı doğrudan kelimelere bağlamak hiç tetiklenmezdi.
const MOTION_TAGS = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  span: motion.span,
} as const

interface TextSegment {
  text: string
  className?: string
}

interface AnimatedTextProps {
  /** Düz metin; ya da vurgu için `segments` kullanın. */
  text?: string
  segments?: TextSegment[]
  as?: TextTag
  className?: string
  delay?: number
}

interface Word {
  text: string
  className?: string
}

const wordVariants: Variants = {
  hidden: { y: '112%' },
  visible: { y: 0, transition: { duration: 0.75, ease: EASE } },
}

/** Kelime kelime maske içinden yükselerek beliren başlık metni. */
export function AnimatedText({
  text,
  segments,
  as: tag = 'h2',
  className,
  delay = 0,
}: AnimatedTextProps) {
  const reduceMotion = useReducedMotion()
  const Tag = tag
  const MotionTag = MOTION_TAGS[tag]

  const words: Word[] = (segments ?? [{ text: text ?? '' }]).flatMap((segment) =>
    segment.text
      .split(' ')
      .filter(Boolean)
      .map((word) => ({ text: word, className: segment.className })),
  )

  const plainText = words.map((w) => w.text).join(' ')

  if (reduceMotion) {
    return (
      <Tag className={className}>
        {words.map((word, i) => (
          <span key={i} className={word.className}>
            {word.text}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </Tag>
    )
  }

  return (
    <MotionTag
      className={className}
      aria-label={plainText}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.05, delayChildren: delay } },
      }}
    >
      {words.map((word, i) => (
        <span key={i} aria-hidden="true">
          <span className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
            <motion.span variants={wordVariants} className={`inline-block ${word.className ?? ''}`}>
              {word.text}
            </motion.span>
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </MotionTag>
  )
}
