import { Menu } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { site } from '../../data/site'
import { OceanWordmark } from '../ui/OceanWordmark'
import { MobileMenu } from './MobileMenu'

/** Sabit üstbilgi (beyaz tema): kaydırma sonrası ince alt çizgi ve blur alır. */
export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => {
    setMenuOpen(false)
    // Odağı menüyü açan butona geri ver (erişilebilirlik).
    menuButtonRef.current?.focus()
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
          scrolled
            ? 'border-b border-line-soft bg-paper/85 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-10">
          <a
            href="#ana-sayfa"
            aria-label="Ocean Yazılım — ana sayfaya dön"
            className="text-ink transition-opacity hover:opacity-70"
          >
            <OceanWordmark className="h-4 w-auto sm:h-5" />
          </a>

          <div className="flex items-center gap-5">
            <a
              href={`mailto:${site.email}`}
              className="hidden text-sm font-medium text-mute transition-colors hover:text-ink md:block"
            >
              {site.email}
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-haspopup="dialog"
              className="flex items-center gap-2 rounded-full border border-line bg-paper/70 px-4 py-2 text-sm font-semibold text-ink backdrop-blur transition-colors hover:border-ink/40"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
              Menü
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  )
}
