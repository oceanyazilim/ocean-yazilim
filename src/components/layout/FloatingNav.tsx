import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { navLinks, navSectionIds } from '../../data/navigation'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { EASE } from '../../lib/motion'

/**
 * Masaüstünde ekranın alt-orta kısmında duran gezinme yuvası (beyaz tema).
 * Altbilgi görünüme girdiğinde kaybolur; mobilde hiç gösterilmez.
 */
export function FloatingNav() {
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const reduceMotion = useReducedMotion()
  const active = useActiveSection(navSectionIds)
  const [nearFooter, setNearFooter] = useState(false)

  useEffect(() => {
    if (!isDesktop) return
    const footer = document.getElementById('site-footer')
    if (!footer) return

    const observer = new IntersectionObserver(
      ([entry]) => setNearFooter(entry.isIntersecting),
      { threshold: 0.05 },
    )
    observer.observe(footer)
    return () => observer.disconnect()
  }, [isDesktop])

  if (!isDesktop) return null

  return (
    <motion.nav
      aria-label="Bölümler arası gezinme"
      className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2"
      initial={false}
      animate={{
        opacity: nearFooter ? 0 : 1,
        y: nearFooter ? 16 : 0,
      }}
      transition={{ duration: reduceMotion ? 0 : 0.35, ease: EASE }}
      style={{ pointerEvents: nearFooter ? 'none' : 'auto' }}
    >
      <ul className="flex items-center gap-1 rounded-full border border-line bg-paper/85 p-1.5 shadow-[0_16px_40px_-16px_rgba(10,10,10,0.28)] backdrop-blur-md">
        {navLinks.map((link) => {
          const isActive = active === link.id
          return (
            <li key={link.id} className="relative">
              {isActive && (
                <motion.span
                  layoutId="dock-active-pill"
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={{ duration: reduceMotion ? 0 : 0.45, ease: EASE }}
                  aria-hidden="true"
                />
              )}
              <motion.a
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                whileHover={reduceMotion ? undefined : { y: -2 }}
                className={`relative z-10 flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  isActive ? 'text-paper' : 'text-mute hover:text-ink'
                }`}
              >
                {isActive && (
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent-cyan" />
                )}
                {link.label}
              </motion.a>
            </li>
          )
        })}
      </ul>
    </motion.nav>
  )
}
