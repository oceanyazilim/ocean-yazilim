import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, CheckCircle2 } from 'lucide-react'
import type { ChangeEvent, FocusEvent, FormEvent } from 'react'
import { useState } from 'react'
import { serviceFormOptions } from '../../data/services'
import { site } from '../../data/site'
import { EASE } from '../../lib/motion'
import { AnimatedText } from '../ui/AnimatedText'
import { MagneticButton } from '../ui/MagneticButton'
import { Reveal } from '../ui/Reveal'

const budgetOptions = [
  '50.000 TL altı',
  '50.000 – 150.000 TL',
  '150.000 – 500.000 TL',
  '500.000 TL üzeri',
  'Henüz belirlemedim',
]

interface FormValues {
  adSoyad: string
  eposta: string
  telefon: string
  sirket: string
  hizmet: string
  butce: string
  mesaj: string
  onay: boolean
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const initialValues: FormValues = {
  adSoyad: '',
  eposta: '',
  telefon: '',
  sirket: '',
  hizmet: '',
  butce: '',
  mesaj: '',
  onay: false,
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (values.adSoyad.trim().length < 3) {
    errors.adSoyad = 'Lütfen adınızı ve soyadınızı girin.'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.eposta.trim())) {
    errors.eposta = 'Geçerli bir e-posta adresi girin.'
  }
  if (values.telefon.trim() && !/^[+()\d\s-]{7,20}$/.test(values.telefon.trim())) {
    errors.telefon = 'Geçerli bir telefon numarası girin.'
  }
  if (values.mesaj.trim().length < 10) {
    errors.mesaj = 'Lütfen projenizden kısaca bahsedin (en az 10 karakter).'
  }
  if (!values.onay) {
    errors.onay = 'Devam etmek için aydınlatma metnini onaylamanız gerekir.'
  }

  return errors
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="mt-1.5 text-xs font-medium text-error">
      {message}
    </p>
  )
}

/** Dönen dairesel rozet + ok: form alanına yönlendiren etkileşim. */
function RotatingBadge() {
  const reduceMotion = useReducedMotion()
  const ringText = 'OCEAN YAZILIM • DİJİTAL ÇÖZÜMLER • '

  return (
    <a
      href="#iletisim-formu"
      aria-label="İletişim formuna git"
      className="group relative inline-flex h-32 w-32 items-center justify-center lg:h-40 lg:w-40"
    >
      <motion.svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={
          reduceMotion ? undefined : { duration: 22, repeat: Infinity, ease: 'linear' }
        }
      >
        <defs>
          <path id="badge-circle" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-mute text-[8.2px] font-semibold uppercase tracking-[0.18em]">
          <textPath href="#badge-circle">{ringText}</textPath>
        </text>
      </motion.svg>
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-300 group-hover:scale-110 lg:h-14 lg:w-14">
        <ArrowDown className="h-5 w-5" aria-hidden="true" />
      </span>
    </a>
  )
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle')

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value, type } = event.target
    const nextValue =
      type === 'checkbox' ? (event.target as HTMLInputElement).checked : value
    setValues((prev) => ({ ...prev, [name]: nextValue }))
    // Alan düzeltildiğinde hatayı temizle.
    setErrors((prev) => {
      if (!prev[name as keyof FormValues]) return prev
      const next = { ...prev }
      delete next[name as keyof FormValues]
      return next
    })
  }

  const handleBlur = (
    event: FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name } = event.target
    const fieldErrors = validate(values)
    const key = name as keyof FormValues
    if (fieldErrors[key]) {
      setErrors((prev) => ({ ...prev, [key]: fieldErrors[key] }))
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      // İlk hatalı alana odaklan (erişilebilirlik).
      const firstKey = Object.keys(nextErrors)[0]
      document.getElementsByName(firstKey)[0]?.focus()
      return
    }

    setStatus('sending')

    // ─────────────────────────────────────────────────────────────
    // ENTEGRASYON NOKTASI:
    // Şu anda gönderim yalnızca ön yüzde simüle edilmektedir.
    // Gerçek gönderim için burayı kendi API'nize veya e-posta
    // servisinize bağlayın. Örnek:
    //
    //   await fetch('/api/contact', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(values),
    //   })
    // ─────────────────────────────────────────────────────────────
    await new Promise((resolve) => setTimeout(resolve, 900))

    setStatus('success')
  }

  const resetForm = () => {
    setValues(initialValues)
    setErrors({})
    setStatus('idle')
  }

  return (
    <section
      id="iletisim"
      aria-label="İletişim"
      className="bg-[linear-gradient(180deg,#ffffff_0%,#f0f5fd_100%)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Kapanış CTA */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <Reveal>
              <p className="label-upper flex items-center gap-3 text-mute">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                İletişim
              </p>
            </Reveal>
            <AnimatedText
              as="h2"
              text="Markanız için doğru dijital çözümü birlikte oluşturalım."
              className="text-display mt-6 max-w-4xl text-ink"
              delay={0.05}
            />
            <Reveal delay={0.15}>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-mute lg:text-lg">
                İhtiyacınız olan hizmeti, proje hedeflerinizi ve aklınızdaki fikri bizimle paylaşın.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <MagneticButton href="#iletisim-formu" variant="primary">
                  Projenizi Anlatın
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
                <MagneticButton href={`mailto:${site.email}`} variant="ghost">
                  E-posta Gönderin
                </MagneticButton>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.3} className="hidden justify-end lg:col-span-3 lg:flex">
            <RotatingBadge />
          </Reveal>
        </div>

        {/* Form */}
        <Reveal delay={0.1} className="mt-20 lg:mt-28">
          <div
            id="iletisim-formu"
            className="mx-auto max-w-4xl scroll-mt-28 rounded-2xl border border-line bg-paper p-6 shadow-[0_32px_80px_-40px_rgba(23,107,255,0.25)] sm:p-10 lg:p-12"
          >
            <AnimatePresence mode="wait" initial={false}>
              {status === 'success' ? (
                <motion.div
                  key="success"
                  role="status"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="flex flex-col items-center py-10 text-center"
                >
                  <CheckCircle2 className="h-12 w-12 text-accent" aria-hidden="true" />
                  <h3 className="mt-6 text-2xl font-semibold tracking-tight text-ink">
                    Mesajınız bize ulaştı.
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-mute">
                    Teşekkürler! Projenizi inceleyip en kısa sürede size dönüş yapacağız.
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-8 rounded-full border border-line px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink/40"
                  >
                    Yeni mesaj gönder
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  noValidate
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="grid gap-5 sm:grid-cols-2"
                >
                  <h3 className="text-xl font-semibold tracking-tight text-ink sm:col-span-2">
                    Projenizden bahsedin
                  </h3>

                  <div>
                    <label htmlFor="adSoyad" className="mb-1.5 block text-sm font-medium text-ink">
                      Ad Soyad <span className="text-error" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="adSoyad"
                      name="adSoyad"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.adSoyad}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.adSoyad)}
                      aria-describedby={errors.adSoyad ? 'hata-adSoyad' : undefined}
                      className="field"
                      placeholder="Adınız Soyadınız"
                    />
                    <FieldError id="hata-adSoyad" message={errors.adSoyad} />
                  </div>

                  <div>
                    <label htmlFor="eposta" className="mb-1.5 block text-sm font-medium text-ink">
                      E-posta <span className="text-error" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="eposta"
                      name="eposta"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.eposta}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.eposta)}
                      aria-describedby={errors.eposta ? 'hata-eposta' : undefined}
                      className="field"
                      placeholder="ornek@sirket.com"
                    />
                    <FieldError id="hata-eposta" message={errors.eposta} />
                  </div>

                  <div>
                    <label htmlFor="telefon" className="mb-1.5 block text-sm font-medium text-ink">
                      Telefon
                    </label>
                    <input
                      id="telefon"
                      name="telefon"
                      type="tel"
                      autoComplete="tel"
                      value={values.telefon}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.telefon)}
                      aria-describedby={errors.telefon ? 'hata-telefon' : undefined}
                      className="field"
                      placeholder="+90 5xx xxx xx xx"
                    />
                    <FieldError id="hata-telefon" message={errors.telefon} />
                  </div>

                  <div>
                    <label htmlFor="sirket" className="mb-1.5 block text-sm font-medium text-ink">
                      Şirket
                    </label>
                    <input
                      id="sirket"
                      name="sirket"
                      type="text"
                      autoComplete="organization"
                      value={values.sirket}
                      onChange={handleChange}
                      className="field"
                      placeholder="Şirket adı"
                    />
                  </div>

                  <div>
                    <label htmlFor="hizmet" className="mb-1.5 block text-sm font-medium text-ink">
                      Hizmet Seçimi
                    </label>
                    <select
                      id="hizmet"
                      name="hizmet"
                      value={values.hizmet}
                      onChange={handleChange}
                      className="field appearance-none"
                    >
                      <option value="">Seçiniz</option>
                      {serviceFormOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="butce" className="mb-1.5 block text-sm font-medium text-ink">
                      Proje Bütçesi
                    </label>
                    <select
                      id="butce"
                      name="butce"
                      value={values.butce}
                      onChange={handleChange}
                      className="field appearance-none"
                    >
                      <option value="">Seçiniz</option>
                      {budgetOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="mesaj" className="mb-1.5 block text-sm font-medium text-ink">
                      Mesaj <span className="text-error" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="mesaj"
                      name="mesaj"
                      rows={5}
                      required
                      value={values.mesaj}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.mesaj)}
                      aria-describedby={errors.mesaj ? 'hata-mesaj' : undefined}
                      className="field resize-y"
                      placeholder="Projenizi, hedeflerinizi ve zaman planınızı kısaca anlatın…"
                    />
                    <FieldError id="hata-mesaj" message={errors.mesaj} />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="flex items-start gap-3 text-sm text-mute">
                      <input
                        type="checkbox"
                        name="onay"
                        checked={values.onay}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.onay)}
                        aria-describedby={errors.onay ? 'hata-onay' : undefined}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#176bff]"
                      />
                      <span>
                        Kişisel verilerimin, talebimin yanıtlanması amacıyla{' '}
                        <a
                          href="#"
                          className="font-medium text-ink underline underline-offset-2 hover:text-accent"
                        >
                          KVKK Aydınlatma Metni
                        </a>{' '}
                        kapsamında işlenmesini kabul ediyorum.{' '}
                        <span className="text-error" aria-hidden="true">*</span>
                      </span>
                    </label>
                    <FieldError id="hata-onay" message={errors.onay} />
                  </div>

                  <div className="sm:col-span-2">
                    <MagneticButton type="submit" variant="primary" className="w-full sm:w-auto">
                      {status === 'sending' ? 'Gönderiliyor…' : 'Mesajı Gönder'}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </MagneticButton>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
