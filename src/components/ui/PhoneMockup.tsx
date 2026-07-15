/**
 * GEÇİCİ GÖRSEL: Soyut mobil uygulama arayüzü.
 * Gerçek uygulama ekran görüntüsü hazır olduğunda değiştirilebilir.
 */
interface PhoneMockupProps {
  accent?: string
  className?: string
  label?: string
}

export function PhoneMockup({
  accent = '#176bff',
  className,
  label = 'Temsilî mobil uygulama görseli',
}: PhoneMockupProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`overflow-hidden rounded-[1.75rem] border border-line bg-white p-2 shadow-[0_24px_60px_-28px_rgba(10,10,10,0.35)] ${className ?? ''}`}
    >
      <div aria-hidden="true" className="overflow-hidden rounded-[1.35rem] border border-line-soft bg-paper-2">
        <div className="flex items-center justify-between px-3.5 pt-2.5 pb-1.5">
          <div className="h-1.5 w-6 rounded-full bg-ink/20" />
          <div className="h-2.5 w-10 rounded-full bg-ink/10" />
          <div className="h-1.5 w-4 rounded-full bg-ink/20" />
        </div>
        <div className="space-y-2.5 px-3 pb-3">
          <div
            className="space-y-2 rounded-xl p-3"
            style={{ background: `linear-gradient(135deg, ${accent} 0%, ${accent}b3 100%)` }}
          >
            <div className="h-1.5 w-2/5 rounded-full bg-white/50" />
            <div className="h-3 w-3/5 rounded-full bg-white/90" />
            <div className="flex gap-1.5 pt-0.5">
              <div className="h-4 w-12 rounded-full bg-white/25" />
              <div className="h-4 w-8 rounded-full bg-white/25" />
            </div>
          </div>
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-2.5 rounded-lg border border-line-soft bg-white p-2">
              <div className="h-6 w-6 shrink-0 rounded-md" style={{ background: `${accent}${['33', '22', '14'][i]}` }} />
              <div className="flex-1 space-y-1">
                <div className="skel-strong" style={{ width: `${68 - i * 10}%` }} />
                <div className="skel" style={{ width: '38%' }} />
              </div>
              <div className="h-2 w-6 rounded-full bg-ink/10" />
            </div>
          ))}
          <div className="flex items-center justify-around rounded-lg border border-line-soft bg-white px-2 py-2">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-2.5 w-2.5 rounded-sm"
                style={{ background: i === 0 ? accent : 'rgba(10,10,10,0.15)' }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
