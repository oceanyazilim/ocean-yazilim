import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { usePointerFine } from '../../hooks/useMediaQuery'

/**
 * Özel imleç: küçük nokta + yumuşak takip eden halka.
 * Yalnızca hassas işaretçili (fare/trackpad) cihazlarda ve hareket
 * azaltma tercihi kapalıyken etkindir. Form alanlarında yerel imleç korunur.
 * Etkileşimli öğeler üzerinde halka büyür; `data-cursor-label` özniteliği
 * olan öğelerde kısa bir etiket ("Görüntüle" gibi) gösterir.
 */
export function CustomCursor() {
  const pointerFine = usePointerFine()
  const reduceMotion = useReducedMotion()
  const enabled = pointerFine && !reduceMotion

  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [hovering, setHovering] = useState(false)
  const [label, setLabel] = useState<string | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!enabled) return

    document.body.classList.add('has-custom-cursor')

    const mouse = { x: -100, y: -100 }
    const ring = { x: -100, y: -100 }
    let rafId = 0

    const render = () => {
      ring.x += (mouse.x - ring.x) * 0.18
      ring.y += (mouse.y - ring.y) * 0.18
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouse.x}px, ${mouse.y}px) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.x}px, ${ring.y}px) translate(-50%, -50%)`
      }
      rafId = requestAnimationFrame(render)
    }

    const onMove = (event: MouseEvent) => {
      mouse.x = event.clientX
      mouse.y = event.clientY
      setVisible(true)
    }

    const onLeave = () => setVisible(false)

    const onOver = (event: MouseEvent) => {
      const target = event.target as Element | null
      if (!target || !(target instanceof Element)) return
      const labelled = target.closest<HTMLElement>('[data-cursor-label]')
      setLabel(labelled?.dataset.cursorLabel ?? null)
      setHovering(
        Boolean(target.closest('a, button, [role="button"], summary, [data-cursor]')),
      )
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseover', onOver, { passive: true })
    rafId = requestAnimationFrame(render)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseover', onOver)
      cancelAnimationFrame(rafId)
    }
  }, [enabled])

  if (!enabled) return null

  // İnce siyah halka + merkez nokta; etiketli durumda marka mavisi pile döner.
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
      <div
        ref={ringRef}
        className={`absolute left-0 top-0 flex items-center justify-center transition-[width,height,background-color,border-color] duration-300 ${
          label
            ? 'h-auto w-auto rounded-full bg-accent px-3.5 py-1.5'
            : `rounded-full border ${hovering ? 'h-12 w-12 border-ink/70' : 'h-8 w-8 border-ink/45'}`
        } ${visible ? 'opacity-100' : 'opacity-0'}`}
      >
        {label ? (
          <span className="whitespace-nowrap text-xs font-semibold text-white">{label}</span>
        ) : null}
      </div>
      <div
        ref={dotRef}
        className={`absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-ink transition-opacity duration-200 ${
          visible && !label ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}
