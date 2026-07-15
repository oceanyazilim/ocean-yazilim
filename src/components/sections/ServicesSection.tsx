import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Service } from '../../data/services'
import { services } from '../../data/services'
import { EASE, VIEWPORT_ONCE } from '../../lib/motion'
import { AnimatedText } from '../ui/AnimatedText'
import { Reveal } from '../ui/Reveal'

/**
 * "Profesyonel Dijital Çözümler" — onaylı 11 hizmetin editoryal sunumu.
 * Her satır: iki haneli numara + yerel ikon görseli + başlık + açıklama.
 * Detay sayfaları henüz bulunmadığından satırlar iletişim bölümüne
 * yönlendirir ("Teklif Al").
 */
function ServiceRow({ service, index }: { service: Service; index: number }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.li
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.65, delay: (index % 6) * 0.08, ease: EASE }}
      className="group relative border-b border-line-soft"
    >
      <a
        href="#iletisim"
        aria-label={`${service.title} — teklif almak için iletişime geçin`}
        className="relative flex items-start gap-5 py-7 transition-colors duration-300 lg:gap-6 lg:py-8"
      >
        {/* Hover'da beliren yumuşak zemin */}
        <span
          aria-hidden="true"
          className="absolute -inset-x-3 inset-y-1 -z-10 rounded-xl bg-paper-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <span
          className="w-8 shrink-0 pt-1 text-sm font-bold tabular-nums text-faint transition-colors duration-300 group-hover:text-accent"
          aria-hidden="true"
        >
          {service.number}
        </span>

        <span
          aria-hidden="true"
          className="flex h-16 w-16 shrink-0 items-center justify-center transition-transform duration-500 ease-out group-hover:-translate-y-1 sm:h-[4.5rem] sm:w-[4.5rem]"
        >
          <img
            src={service.icon}
            alt=""
            loading="lazy"
            className="max-h-full max-w-full object-contain drop-shadow-[0_8px_16px_rgba(23,107,255,0.12)]"
            style={service.iconScale ? { transform: `scale(${service.iconScale})` } : undefined}
          />
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2">
            <span className="text-lg font-semibold tracking-tight text-ink/85 transition-colors duration-300 group-hover:text-ink lg:text-xl">
              {service.title}
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 shrink-0 -translate-x-1 text-accent opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
            />
          </span>
          <span className="mt-2 block max-w-md text-sm leading-relaxed text-mute">
            {service.description}
          </span>
          <span className="mt-3 inline-block text-xs font-bold uppercase tracking-wider text-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            Teklif Al
          </span>
        </span>
      </a>
      {/* Ayraç çizgisi vurgusu */}
      <span
        aria-hidden="true"
        className="absolute bottom-[-1px] left-0 h-px w-0 bg-accent/50 transition-[width] duration-500 ease-out group-hover:w-full"
      />
    </motion.li>
  )
}

export function ServicesSection() {
  const reduceMotion = useReducedMotion()
  // 11 hizmet: sol sütunda 6, sağ sütunda 5 — dengeli editoryal dağılım.
  const leftColumn = services.slice(0, 6)
  const rightColumn = services.slice(6)

  return (
    <section id="hizmetler" aria-label="Hizmetlerimiz" className="relative overflow-hidden py-20 lg:py-28">
      {/* Arka plan: ince grid + diyagonal açık yüzey + dev bölüm numarası */}
      <div aria-hidden="true" className="section-grid absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="absolute -right-40 top-16 hidden h-[560px] w-[720px] -rotate-12 rounded-[4rem] bg-[linear-gradient(135deg,#f0f3f7_0%,#f7f9fb_60%,transparent_100%)] lg:block"
      />
      <motion.span
        aria-hidden="true"
        className="absolute -left-6 top-10 hidden select-none text-[16rem] font-bold leading-none tracking-tighter text-ink/[0.03] lg:block"
        initial={reduceMotion ? undefined : { opacity: 0, x: -30 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 1.2, ease: EASE }}
      >
        01
      </motion.span>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Başlık alanı */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="label-upper flex items-center gap-3 text-mute">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                01 — Hizmetlerimiz
              </p>
            </Reveal>
            <AnimatedText
              as="h2"
              text="Profesyonel Dijital Çözümler"
              className="text-title mt-5 max-w-2xl text-ink"
              delay={0.05}
            />
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.15}>
              <p className="max-w-md text-sm leading-relaxed text-mute lg:ml-auto lg:text-base">
                Markanızın dijital ihtiyaçlarını tasarımdan yayına, reklamdan içerik üretimine
                kadar tek bir profesyonel süreç içerisinde çözüyoruz.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-xs font-bold text-ink lg:float-right">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent-cyan" />
                11 Hizmet
              </p>
            </Reveal>
          </div>
        </div>

        {/* Ana ayraç: soldan sağa çizilir */}
        <motion.div
          aria-hidden="true"
          className="mt-10 h-px origin-left bg-line lg:mt-12"
          initial={reduceMotion ? undefined : { scaleX: 0 }}
          whileInView={reduceMotion ? undefined : { scaleX: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.9, ease: EASE }}
        />

        {/* İki sütunlu hizmet listesi; orta kılavuz çizgisiyle bağlanır */}
        <div className="relative mt-2 grid gap-x-16 lg:grid-cols-2">
          <div
            aria-hidden="true"
            className="absolute inset-y-4 left-1/2 hidden w-px bg-line-soft lg:block"
          />
          <ul>
            {leftColumn.map((service, i) => (
              <ServiceRow key={service.id} service={service} index={i} />
            ))}
          </ul>
          <ul>
            {rightColumn.map((service, i) => (
              <ServiceRow key={service.id} service={service} index={i} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
