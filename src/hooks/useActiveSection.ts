import { useEffect, useState } from 'react'

/**
 * Kaydırma konumuna göre aktif bölümü döndürür:
 * görünüm penceresinin üst üçte birlik kısmını geçen son bölüm aktif kabul edilir.
 * `ids` dizisinin referansı sabit olmalıdır (modül seviyesinde tanımlayın).
 */
export function useActiveSection(ids: readonly string[]): string {
  const [active, setActive] = useState(ids[0] ?? '')

  useEffect(() => {
    let rafId = 0

    const update = () => {
      rafId = 0
      // getBoundingClientRect kullanılır; offsetTop, konumlandırılmış
      // sarmalayıcılar (ör. #cozumler) içindeki bölümlerde yanıltıcıdır.
      const marker = window.innerHeight * 0.35
      let current = ids[0] ?? ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= marker) current = id
      }
      // Sayfa sonuna gelindiyse son bölümü aktif göster.
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      if (atBottom && ids.length > 0) current = ids[ids.length - 1]
      setActive(current)
    }

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [ids])

  return active
}
