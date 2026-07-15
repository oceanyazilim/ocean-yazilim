import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { navLinks } from '../../data/navigation'
import { site } from '../../data/site'
import { socialLinks } from '../../data/socialLinks'
import { useScrollLock } from '../../hooks/useScrollLock'
import { EASE } from '../../lib/motion'
import { OceanWordmark } from '../ui/OceanWordmark'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
}

/** Tam ekran site menüsü (mobil ve masaüstü) — beyaz tema. */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const reduceMotion = useReducedMotion()
  const panelRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useScrollLock(open)

  // Escape ile kapatma + basit odak tuzağı.
  useEffect(() => {
    if (!open) return

    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab' || !panelRef.current) return

      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      )
      if (focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menüsü"
          className="fixed inset-0 z-[70] flex flex-col bg-paper"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.15 : 0.35, ease: EASE }}
        >
          <div className="flex h-16 items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-10">
            <a
              href="#ana-sayfa"
              onClick={onClose}
              aria-label="Ocean Yazılım — ana sayfa"
              className="text-ink"
            >
              <OceanWordmark className="h-4 w-auto sm:h-5" />
            </a>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Menüyü kapat"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink/40"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Ana menü"
            className="flex flex-1 flex-col justify-center overflow-y-auto px-5 sm:px-8 lg:px-10"
          >
            <ul className="mx-auto w-full max-w-4xl space-y-1">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.08 + i * 0.06, ease: EASE }}
                  className="border-b border-line-soft"
                >
                  <a
                    href={link.href}
                    onClick={onClose}
                    className="group flex items-baseline gap-5 py-4 text-ink transition-colors hover:text-accent sm:py-5"
                  >
                    <span
                      className="text-xs font-semibold tabular-nums text-mute"
                      aria-hidden="true"
                    >
                      0{i + 1}
                    </span>
                    <span className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                      {link.label}
                    </span>
                    <ArrowUpRight
                      className="ml-auto h-6 w-6 self-center text-mute opacity-0 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </a>
                </motion.li>
              ))}
            </ul>
          </nav>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mx-auto flex w-full max-w-4xl flex-col gap-4 px-5 pb-8 sm:flex-row sm:items-end sm:justify-between sm:px-8 lg:px-10"
          >
            <div className="space-y-1 text-sm">
              <a href={`mailto:${site.email}`} className="block font-medium text-ink hover:text-accent">
                {site.email}
              </a>
              <a href={site.phoneHref} className="block text-mute hover:text-ink">
                {site.phone}
              </a>
              <p className="text-mute">{site.location}</p>
            </div>
            <ul className="flex flex-wrap gap-4" aria-label="Sosyal medya">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-sm font-medium text-mute transition-colors hover:text-ink"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
