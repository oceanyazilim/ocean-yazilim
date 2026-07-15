/**
 * GEÇİCİ GÖRSEL: Tarayıcı çerçevesi içinde soyut arayüz kompozisyonları.
 * Varyantlar onaylı hizmet alanlarına karşılık gelir:
 *  - web      → kurumsal web sitesi
 *  - commerce → e-ticaret mağazası
 *  - brand    → logo / marka kimliği sunumu
 *  - social   → sosyal medya içerik ızgarası
 *  - ads      → dijital reklam kampanya paneli
 * Gerçek proje ekran görüntüleri hazır olduğunda <img> ile değiştirilebilir.
 * Tamamı CSS/SVG'dir; dış kaynak yüklemez.
 */
import type { ReactElement } from 'react'

export type BrowserVariant = 'web' | 'commerce' | 'brand' | 'social' | 'ads'

interface BrowserMockupProps {
  variant: BrowserVariant
  accent?: string
  url?: string
  label?: string
  className?: string
}

function Skel({ w, strong = false }: { w: string; strong?: boolean }) {
  return <div className={strong ? 'skel-strong' : 'skel'} style={{ width: w }} />
}

function ImgBlock({ accent, className }: { accent: string; className?: string }) {
  return (
    <div
      className={`rounded-md ${className ?? ''}`}
      style={{
        background: `linear-gradient(135deg, ${accent}26 0%, ${accent}0f 45%, rgba(10,10,10,0.05) 100%)`,
      }}
    />
  )
}

function Chip({ accent, w = '3rem' }: { accent: string; w?: string }) {
  return <div className="h-4 rounded-full" style={{ width: w, background: accent }} />
}

function AreaChart({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 200 60" className="h-full w-full" preserveAspectRatio="none">
      <path
        d="M0 48 C 20 44, 32 30, 50 32 S 80 46, 98 36 S 130 10, 150 16 S 185 30, 200 22 L 200 60 L 0 60 Z"
        fill={`${accent}1f`}
      />
      <path
        d="M0 48 C 20 44, 32 30, 50 32 S 80 46, 98 36 S 130 10, 150 16 S 185 30, 200 22"
        fill="none"
        stroke={accent}
        strokeWidth="1.6"
      />
    </svg>
  )
}

function WebBody({ accent }: { accent: string }) {
  return (
    <div className="space-y-4 p-4">
      <div className="flex items-center justify-between">
        <div className="h-2.5 w-12 rounded-full" style={{ background: accent }} />
        <div className="flex gap-2">
          <Skel w="2rem" />
          <Skel w="2rem" />
          <Skel w="2rem" />
        </div>
      </div>
      <div className="space-y-2 pt-3">
        <Skel w="70%" strong />
        <Skel w="52%" strong />
        <Skel w="38%" />
        <div className="flex gap-2 pt-1">
          <Chip accent={accent} w="3.5rem" />
          <div className="h-4 w-14 rounded-full border border-line" />
        </div>
      </div>
      <ImgBlock accent={accent} className="h-20 w-full" />
      <div className="grid grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="space-y-1.5 rounded-md border border-line-soft p-2.5">
            <div className="h-4 w-4 rounded" style={{ background: `${accent}33` }} />
            <Skel w="80%" strong />
            <Skel w="60%" />
          </div>
        ))}
      </div>
    </div>
  )
}

function CommerceBody({ accent }: { accent: string }) {
  return (
    <div className="space-y-3 p-3.5">
      <div className="flex items-center gap-2">
        <div className="h-6 flex-1 rounded-full border border-line" />
        <div className="h-6 w-6 rounded-full" style={{ background: `${accent}2b` }} />
        <div className="h-6 w-14 rounded-full" style={{ background: accent }} />
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="space-y-1.5 rounded-md border border-line-soft p-2">
            <ImgBlock accent={accent} className="h-10 w-full" />
            <Skel w="75%" strong />
            <div className="flex items-center justify-between">
              <Skel w="34%" />
              <div className="h-2.5 w-7 rounded-full" style={{ background: `${accent}55` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function BrandBody({ accent }: { accent: string }) {
  return (
    <div className="flex h-full gap-3 p-3.5">
      <div
        className="flex flex-1 items-center justify-center rounded-md"
        style={{ background: `linear-gradient(135deg, ${accent}20, ${accent}08)` }}
      >
        {/* Soyut logo işareti */}
        <svg viewBox="0 0 48 48" className="h-14 w-14" aria-hidden="true">
          <circle cx="24" cy="24" r="15" fill="none" stroke={accent} strokeWidth="3" />
          <circle cx="33" cy="33" r="5" fill={accent} />
        </svg>
      </div>
      <div className="w-2/5 space-y-2.5">
        <div className="flex gap-1.5">
          {[accent, `${accent}99`, `${accent}55`, 'rgba(10,10,10,0.25)'].map((c, i) => (
            <div key={i} className="h-5 w-5 rounded-full" style={{ background: c }} />
          ))}
        </div>
        <div className="rounded-md border border-line-soft p-2 space-y-1.5">
          <div className="h-3 rounded" style={{ width: '80%', background: 'rgba(10,10,10,0.24)' }} />
          <div className="h-2.5 rounded" style={{ width: '65%', background: 'rgba(10,10,10,0.16)' }} />
          <div className="h-2 rounded" style={{ width: '50%', background: 'rgba(10,10,10,0.1)' }} />
        </div>
        {/* Kartvizit önizlemesi */}
        <div className="rounded-md border border-line-soft p-2.5 space-y-1.5">
          <div className="h-2 w-2 rounded-sm" style={{ background: accent }} />
          <Skel w="70%" strong />
          <Skel w="50%" />
        </div>
      </div>
    </div>
  )
}

function SocialBody({ accent }: { accent: string }) {
  const tones = ['30', '1f', '3d', '14', '29', '0f']
  return (
    <div className="space-y-2.5 p-3.5">
      <div className="flex items-center gap-2.5">
        <div className="h-7 w-7 rounded-full" style={{ background: `${accent}44` }} />
        <div className="flex-1 space-y-1">
          <Skel w="30%" strong />
          <Skel w="20%" />
        </div>
        <Chip accent={accent} w="3rem" />
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {tones.map((tone, i) => (
          <div
            key={i}
            className="aspect-square rounded"
            style={{
              background: `linear-gradient(135deg, ${accent}${tone}, rgba(10,10,10,0.06))`,
            }}
          />
        ))}
      </div>
      <div className="flex items-center gap-3 pt-0.5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-1">
            <div className="h-2.5 w-2.5 rounded-full" style={{ background: i === 0 ? accent : 'rgba(10,10,10,0.18)' }} />
            <Skel w="1.5rem" />
          </div>
        ))}
      </div>
    </div>
  )
}

function AdsBody({ accent }: { accent: string }) {
  return (
    <div className="space-y-3 p-3.5">
      <div className="flex items-center justify-between">
        <Skel w="28%" strong />
        <div className="flex gap-1.5">
          <div className="h-4 w-12 rounded-full border border-line" />
          <Chip accent={accent} w="3rem" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {['Tıklama', 'Gösterim', 'Dönüşüm'].map((_, i) => (
          <div key={i} className="space-y-1.5 rounded-md border border-line-soft p-2.5">
            <Skel w="50%" />
            <div
              className="h-2.5 rounded-full"
              style={{ width: `${64 - i * 12}%`, background: i === 0 ? accent : 'rgba(10,10,10,0.18)' }}
            />
          </div>
        ))}
      </div>
      <div className="h-16 rounded-md border border-line-soft p-2">
        <AreaChart accent={accent} />
      </div>
      <div className="flex items-center gap-2">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/8">
          <div className="h-full rounded-full" style={{ width: '68%', background: accent }} />
        </div>
        <Skel w="2rem" />
      </div>
    </div>
  )
}

const BODIES: Record<BrowserVariant, (props: { accent: string }) => ReactElement> = {
  web: WebBody,
  commerce: CommerceBody,
  brand: BrandBody,
  social: SocialBody,
  ads: AdsBody,
}

export function BrowserMockup({
  variant,
  accent = '#176bff',
  url = 'oceanyazilim.com',
  label = 'Temsilî arayüz görseli',
  className,
}: BrowserMockupProps) {
  const Body = BODIES[variant]

  return (
    <div
      role="img"
      aria-label={label}
      className={`overflow-hidden rounded-xl border border-line bg-white shadow-[0_24px_60px_-28px_rgba(10,10,10,0.28)] ${className ?? ''}`}
    >
      <div className="flex items-center gap-2 border-b border-line-soft bg-paper-2 px-3.5 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-ink/15" />
          <span className="h-2 w-2 rounded-full bg-ink/15" />
          <span className="h-2 w-2 rounded-full bg-ink/15" />
        </div>
        <div className="mx-auto flex h-5 w-2/5 items-center justify-center rounded-full bg-white text-[8px] font-medium tracking-wide text-mute border border-line-soft">
          {url}
        </div>
        <div className="w-8" aria-hidden="true" />
      </div>
      <div aria-hidden="true">
        <Body accent={accent} />
      </div>
    </div>
  )
}
