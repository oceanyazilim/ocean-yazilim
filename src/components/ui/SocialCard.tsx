import { Heart, MessageCircle, Send } from 'lucide-react'

/**
 * GEÇİCİ GÖRSEL: Hero kompozisyonunda kullanılan temsilî sosyal medya
 * gönderi kartı. Gerçek içerik görseli hazır olduğunda değiştirilebilir.
 */
interface SocialCardProps {
  accent?: string
  className?: string
  label?: string
}

export function SocialCard({
  accent = '#176bff',
  className,
  label = 'Temsilî sosyal medya gönderisi görseli',
}: SocialCardProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`overflow-hidden rounded-xl border border-line bg-white shadow-[0_24px_60px_-24px_rgba(10,10,10,0.3)] ${className ?? ''}`}
    >
      <div aria-hidden="true">
        <div className="flex items-center gap-2 px-3 py-2.5">
          <div className="h-6 w-6 rounded-full" style={{ background: `${accent}55` }} />
          <div className="space-y-1">
            <div className="skel-strong" style={{ width: '4rem' }} />
            <div className="skel" style={{ width: '2.5rem' }} />
          </div>
        </div>
        <div
          className="flex aspect-square items-center justify-center"
          style={{ background: `linear-gradient(140deg, ${accent}33 0%, ${accent}14 55%, rgba(10,10,10,0.08) 100%)` }}
        >
          {/* Soyut marka işareti */}
          <svg viewBox="0 0 48 48" className="h-12 w-12 opacity-70">
            <circle cx="24" cy="24" r="14" fill="none" stroke={accent} strokeWidth="2.5" />
            <circle cx="32" cy="32" r="4" fill={accent} />
          </svg>
        </div>
        <div className="flex items-center gap-3 px-3 py-2.5 text-ink/60">
          <Heart className="h-3.5 w-3.5" fill={accent} stroke="none" />
          <MessageCircle className="h-3.5 w-3.5" />
          <Send className="h-3.5 w-3.5" />
          <div className="skel ml-auto" style={{ width: '3rem' }} />
        </div>
      </div>
    </div>
  )
}
