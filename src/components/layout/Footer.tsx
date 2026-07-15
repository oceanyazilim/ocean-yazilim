import { useReducedMotion } from 'framer-motion'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { navLinks } from '../../data/navigation'
import { services } from '../../data/services'
import { site } from '../../data/site'
import { socialLinks } from '../../data/socialLinks'
import { OceanWordmark } from '../ui/OceanWordmark'

/** NOT: Yasal sayfa bağlantıları yer tutucudur — gerçek sayfalar eklendiğinde güncelleyin. */
const legalLinks = [
  { label: 'Gizlilik Politikası', href: '#' },
  { label: 'KVKK Aydınlatma Metni', href: '#' },
  { label: 'Çerez Politikası', href: '#' },
]

export function Footer() {
  const reduceMotion = useReducedMotion()
  const year = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <footer id="site-footer" className="border-t border-line bg-paper">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Üst alan: marka + bağlantı sütunları */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 xl:grid-cols-12 xl:gap-x-8 lg:py-24">
          <div className="sm:col-span-2 xl:col-span-4">
            <a href="#ana-sayfa" aria-label="Ocean Yazılım — ana sayfa" className="inline-block text-ink">
              <OceanWordmark className="h-5 w-auto sm:h-6" />
            </a>
            <p className="mt-6 max-w-sm text-xl font-medium leading-snug tracking-tight text-ink sm:text-2xl">
              {site.tagline}
            </p>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2" aria-label="Sosyal medya bağlantıları">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex items-center gap-1 text-sm font-medium text-mute transition-colors hover:text-ink"
                  >
                    {social.label}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Altbilgi menüsü" className="xl:col-span-2">
            <h2 className="label-upper text-mute">Menü</h2>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-ink-soft transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Hizmet bağlantıları" className="sm:col-span-2 xl:col-span-4">
            <h2 className="label-upper text-mute">Hizmetler</h2>
            <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#hizmetler"
                    className="text-sm font-medium text-ink-soft transition-colors hover:text-ink"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="xl:col-span-2">
            <h2 className="label-upper text-mute">İletişim</h2>
            <ul className="mt-5 space-y-3 text-sm font-medium">
              <li>
                <a href={`mailto:${site.email}`} className="text-ink-soft transition-colors hover:text-ink">
                  {site.email}
                </a>
              </li>
              <li>
                <a href={site.phoneHref} className="text-ink-soft transition-colors hover:text-ink">
                  {site.phone}
                </a>
              </li>
              <li className="text-mute">{site.location}</li>
            </ul>
          </div>
        </div>

        {/* Alt bar */}
        <div className="flex flex-col gap-5 border-t border-line py-7 text-sm text-mute sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. Tüm hakları saklıdır.
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="transition-colors hover:text-ink">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4">
            <span className="label-upper text-mute">Türkiye</span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Sayfanın başına dön"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink/40 hover:bg-ink hover:text-paper"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
