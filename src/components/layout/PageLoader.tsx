import { animate, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { EASE } from '../../lib/motion'
import { OceanWordmark } from '../ui/OceanWordmark'

interface PageLoaderProps {
  onDone: () => void
}

/**
 * Kısa açılış deneyimi: logo + ilerleme yüzdesi.
 * Tek sayfa uygulaması olduğundan yalnızca ilk yüklemede bir kez oynar.
 * Hareket azaltma tercihi açıksa hızlıca geçilir.
 */
export function PageLoader({ onDone }: PageLoaderProps) {
  const reduceMotion = useReducedMotion()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const duration = reduceMotion ? 0.3 : 1.5
    const controls = animate(0, 100, {
      duration,
      ease: 'easeInOut',
      onUpdate: (latest) => setProgress(Math.round(latest)),
      onComplete: () => {
        // Çıkış animasyonu başlamadan önce kısa bir nefes payı.
        window.setTimeout(onDone, reduceMotion ? 50 : 250)
      },
    })
    return () => controls.stop()
  }, [onDone, reduceMotion])

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-paper"
      aria-label="Sayfa yükleniyor"
      role="status"
      exit={
        reduceMotion
          ? { opacity: 0, transition: { duration: 0.2 } }
          : { y: '-100%', transition: { duration: 0.7, ease: EASE } }
      }
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="text-ink"
      >
        <OceanWordmark className="h-6 w-auto sm:h-8" />
      </motion.div>

      <div className="mt-10 flex w-44 flex-col items-center gap-3">
        <div className="h-px w-full overflow-hidden bg-line">
          <div
            className="h-full bg-ink transition-transform duration-100 ease-linear"
            style={{ transform: `scaleX(${progress / 100})`, transformOrigin: 'left' }}
          />
        </div>
        <span className="text-xs font-semibold tabular-nums tracking-widest text-mute">
          %{progress}
        </span>
      </div>
    </motion.div>
  )
}
