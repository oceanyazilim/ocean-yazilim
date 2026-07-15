import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import type { PointerEvent, ReactNode } from 'react'
import { usePointerFine } from '../../hooks/useMediaQuery'

interface MagneticButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  variant?: 'primary' | 'ghost'
  className?: string
  ariaLabel?: string
}

const VARIANT_CLASSES: Record<NonNullable<MagneticButtonProps['variant']>, string> = {
  primary:
    'bg-ink text-paper hover:bg-ink/85 shadow-[0_10px_30px_-12px_rgba(10,10,10,0.45)]',
  ghost: 'border border-line-strong text-ink hover:border-ink/50 hover:bg-paper-2',
}

/** İmlece hafifçe yönelen (manyetik) buton/bağlantı. */
export function MagneticButton({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  className,
  ariaLabel,
}: MagneticButtonProps) {
  const reduceMotion = useReducedMotion()
  const pointerFine = usePointerFine()
  const magnetic = pointerFine && !reduceMotion

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 260, damping: 22 })
  const springY = useSpring(y, { stiffness: 260, damping: 22 })

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!magnetic) return
    const rect = event.currentTarget.getBoundingClientRect()
    const relX = (event.clientX - rect.left - rect.width / 2) / (rect.width / 2)
    const relY = (event.clientY - rect.top - rect.height / 2) / (rect.height / 2)
    x.set(relX * 6)
    y.set(relY * 4)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-colors duration-300 ${VARIANT_CLASSES[variant]} ${className ?? ''}`
  const style = { x: springX, y: springY }

  if (href) {
    return (
      <motion.a
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        className={classes}
        style={style}
        onPointerMove={handlePointerMove}
        onPointerLeave={reset}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={classes}
      style={style}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.button>
  )
}
