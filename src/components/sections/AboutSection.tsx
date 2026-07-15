import { AnimatedText } from '../ui/AnimatedText'
import { Reveal } from '../ui/Reveal'
import { SystemDiagram } from '../ui/SystemDiagram'

const principles = [
  'Markaya özel yaklaşım',
  'Modern ve mobil uyumlu tasarım',
  'Açık iletişim',
  'Ölçülebilir dijital çalışmalar',
  'Yayın sonrası destek',
]

export function AboutSection() {
  return (
    <section
      id="hakkimizda"
      aria-label="Ocean Yazılım hakkında"
      className="border-y border-line-soft bg-paper-2 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Sol: büyük başlık */}
          <div className="lg:col-span-6">
            <Reveal>
              <p className="label-upper flex items-center gap-3 text-mute">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                Ocean Yazılım Hakkında
              </p>
            </Reveal>
            <AnimatedText
              as="h2"
              segments={[
                { text: 'Dijital dünyadaki tüm ihtiyaçlarınız için' },
                { text: 'yaratıcı ve teknik', className: 'text-accent' },
                { text: 'bir çözüm ortağı.' },
              ]}
              className="text-title mt-6 text-ink"
              delay={0.05}
            />
          </div>

          {/* Sağ: metin + ilkeler + soyut sistem görseli */}
          <div className="lg:col-span-6 lg:pt-10">
            <Reveal delay={0.1}>
              <p className="max-w-xl text-base leading-relaxed text-mute lg:text-lg">
                Ocean Yazılım; web tasarım, e-ticaret, dijital pazarlama, marka tasarımı ve içerik
                üretimi hizmetlerini aynı profesyonel yapı altında birleştirir. Her projeyi hazır
                kalıplar yerine markanın hedeflerine, sektörüne ve kullanıcı ihtiyaçlarına göre
                planlar.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <ul className="mt-9 grid gap-x-8 gap-y-3.5 sm:grid-cols-2" aria-label="Çalışma ilkelerimiz">
                {principles.map((principle) => (
                  <li key={principle} className="flex items-center gap-3 text-sm font-semibold text-ink">
                    <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-sm bg-accent" />
                    {principle}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.3} className="mt-12">
              <SystemDiagram />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
