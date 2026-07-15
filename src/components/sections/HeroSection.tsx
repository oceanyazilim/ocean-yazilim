import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, TrendingUp } from 'lucide-react'
import type { PointerEvent } from 'react'
import { site } from '../../data/site'
import { usePointerFine } from '../../hooks/useMediaQuery'
import { EASE } from '../../lib/motion'
import { BrowserMockup } from '../ui/BrowserMockup'
import { MagneticButton } from '../ui/MagneticButton'
import { PhoneMockup } from '../ui/PhoneMockup'
import { SocialCard } from '../ui/SocialCard'

interface HeroSectionProps {
  /** Açılış yükleyicisi bittiğinde true olur; giriş animasyonları o zaman başlar. */
  ready: boolean
}

export function HeroSection({ ready }: HeroSectionProps) {
  const reduceMotion = useReducedMotion()
  const pointerFine = usePointerFine()
  const parallaxEnabled = pointerFine && !reduceMotion

  // Fare konumuna göre kontrollü paralaks (-1..1 aralığı).
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 60, damping: 18 })
  const smy = useSpring(my, { stiffness: 60, damping: 18 })

  const mainX = useTransform(smx, (v) => v * 10)
  const mainY = useTransform(smy, (v) => v * 8)
  const cardX = useTransform(smx, (v) => v * 24)
  const cardY = useTransform(smy, (v) => v * 18)
  const phoneX = useTransform(smx, (v) => v * -18)
  const phoneY = useTransform(smy, (v) => v * -12)

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!parallaxEnabled) return
    const rect = event.currentTarget.getBoundingClientRect()
    mx.set(((event.clientX - rect.left) / rect.width) * 2 - 1)
    my.set(((event.clientY - rect.top) / rect.height) * 2 - 1)
  }

  const onPointerLeave = () => {
    mx.set(0)
    my.set(0)
  }

  const entrance = (delay: number) => ({
    initial: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 32 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.8, delay, ease: EASE },
  })

  return (
    <section
      id="ana-sayfa"
      aria-label="Giriş"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-20 pt-24 lg:pt-28"
    >
      {/* İnce grid dokusu + hafif mavi ortam ışığı */}
      <div aria-hidden="true" className="section-grid absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute -top-48 left-1/2 h-[480px] w-[min(860px,90vw)] -translate-x-1/2 rounded-full bg-accent/[0.05] blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* Sol: metin */}
        <div className="lg:col-span-6">
          <motion.p {...entrance(0.05)} className="label-upper flex items-center gap-3 text-mute">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            {site.heroLabel}
          </motion.p>

          <motion.h1 {...entrance(0.15)} className="text-hero mt-6 text-ink">
            Markanızı <span className="text-accent">dijital dünyada</span> daha güçlü hale
            getiriyoruz.
          </motion.h1>

          <motion.p {...entrance(0.3)} className="mt-7 max-w-lg text-base leading-relaxed text-mute lg:text-lg">
            Web tasarım, e-ticaret, dijital reklam, marka tasarımı ve yaratıcı içerik çözümlerini
            tek bir profesyonel yapı altında sunuyoruz.
          </motion.p>

          <motion.div {...entrance(0.42)} className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton href="#iletisim" variant="primary">
              Projenizi Başlatın
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton href="#hizmetler" variant="ghost">
              Hizmetleri İnceleyin
            </MagneticButton>
          </motion.div>
        </div>

        {/* Sağ: yaratıcı işlere gönderme yapan katmanlı görseller (geçici) */}
        <motion.div
          {...entrance(0.35)}
          className="relative mx-auto w-full max-w-xl lg:col-span-6 lg:max-w-none"
        >
          <div className="relative px-6 py-8 sm:px-12 lg:px-8 xl:px-12">
            {/* Sosyal medya gönderi kartı */}
            <motion.div
              style={parallaxEnabled ? { x: cardX, y: cardY } : undefined}
              className="absolute -left-2 top-0 z-0 hidden w-44 -rotate-6 sm:block xl:w-48"
            >
              <SocialCard accent="#ec4899" />
            </motion.div>

            {/* Ana görsel: kurumsal web sitesi */}
            <motion.div style={parallaxEnabled ? { x: mainX, y: mainY } : undefined} className="relative z-10">
              <BrowserMockup
                variant="web"
                accent="#176bff"
                url="markaniz.com"
                className="w-full"
                label="Temsilî kurumsal web sitesi arayüzü"
              />

              {/* Reklam performansı rozeti */}
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -left-4 z-20 flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 shadow-[0_16px_40px_-16px_rgba(10,10,10,0.25)] sm:-left-8"
              >
                <TrendingUp className="h-3.5 w-3.5 text-[#16a34a]" />
                <span className="text-[11px] font-bold text-ink">Reklam dönüşümü</span>
                <span className="text-[11px] font-bold text-[#16a34a]">+%42</span>
              </div>
            </motion.div>

            {/* Mobil uygulama önizlemesi */}
            <motion.div
              style={parallaxEnabled ? { x: phoneX, y: phoneY } : undefined}
              className="absolute -bottom-6 -right-1 z-20 w-36 rotate-[5deg] sm:w-44 xl:-right-4"
            >
              <PhoneMockup accent="#176bff" />
            </motion.div>

            {/* Hafif ortam ışığı */}
            <div
              aria-hidden="true"
              className="absolute inset-x-8 bottom-0 -z-10 h-40 rounded-full bg-accent/10 blur-3xl"
            />
          </div>
        </motion.div>
      </div>

      {/* Kaydırma göstergesi */}
      <motion.a
        href="#partnerler"
        aria-label="Aşağı kaydır"
        {...entrance(0.7)}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-mute transition-colors hover:text-ink sm:flex lg:bottom-10 lg:left-10 lg:translate-x-0 lg:items-start"
      >
        <span className="label-upper">Kaydır</span>
        {reduceMotion ? (
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        ) : (
          <span aria-hidden="true" className="relative block h-9 w-px overflow-hidden bg-line">
            <motion.span
              className="absolute left-0 top-0 h-3 w-px bg-ink"
              animate={{ y: [-12, 36] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </span>
        )}
      </motion.a>
    </section>
  )
}
