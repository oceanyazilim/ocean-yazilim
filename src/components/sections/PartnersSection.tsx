import { motion, useReducedMotion } from 'framer-motion'
import { partners } from '../../data/partners'
import { EASE, VIEWPORT_ONCE } from '../../lib/motion'
import { AnimatedText } from '../ui/AnimatedText'
import { Reveal } from '../ui/Reveal'

/**
 * Hero sonrası teknoloji partnerleri ve çözüm altyapıları bölümü.
 * Logolar assets/partners/ altındaki yerel dosyalardır; oranları korunur,
 * varsayılan olarak soluk gösterilir ve hover'da renklenir.
 */
export function PartnersSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="partnerler"
      aria-label="Teknoloji partnerlerimiz ve çözüm altyapılarımız"
      className="relative border-y border-line-soft bg-paper-2"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        {/* Başlık satırı: solda büyük başlık, sağda açıklama */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="label-upper flex items-center gap-3 text-mute">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                Teknoloji ve Altyapı
              </p>
            </Reveal>
            <AnimatedText
              as="h2"
              text="Teknoloji Partnerlerimiz ve Çözüm Altyapılarımız"
              className="mt-4 max-w-xl text-2xl font-semibold tracking-tight text-ink sm:text-3xl lg:text-[2.15rem] lg:leading-[1.15]"
              delay={0.05}
            />
          </div>
          <Reveal delay={0.15} className="lg:col-span-5">
            <p className="max-w-md text-sm leading-relaxed text-mute lg:ml-auto lg:text-base">
              Projelerimizde performans, güvenlik ve sürdürülebilirlik için güvenilir teknoloji ve
              altyapı çözümlerinden yararlanıyoruz.
            </p>
          </Reveal>
        </div>

        {/* Üst ayraç çizgisi: soldan sağa çizilir */}
        <motion.div
          aria-hidden="true"
          className="mt-10 h-px origin-left bg-line"
          initial={reduceMotion ? undefined : { scaleX: 0 }}
          whileInView={reduceMotion ? undefined : { scaleX: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.9, ease: EASE }}
        />

        {/* Logo satırı */}
        <ul className="grid grid-cols-2 items-center justify-items-center gap-x-6 gap-y-10 py-10 sm:grid-cols-4 lg:flex lg:flex-wrap lg:items-center lg:justify-center lg:gap-x-14 lg:gap-y-8 lg:py-12 xl:justify-between xl:gap-x-6">
          {partners.map((partner, i) => (
            <motion.li
              key={partner.id}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.07, ease: EASE }}
            >
              <img
                src={partner.image}
                alt={partner.alt}
                loading="lazy"
                className={`partner-logo w-auto max-w-[9.5rem] object-contain sm:max-w-[11rem] ${partner.heightClass}`}
              />
            </motion.li>
          ))}
        </ul>

        <motion.div
          aria-hidden="true"
          className="h-px origin-left bg-line"
          initial={reduceMotion ? undefined : { scaleX: 0 }}
          whileInView={reduceMotion ? undefined : { scaleX: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
        />
      </div>
    </section>
  )
}
