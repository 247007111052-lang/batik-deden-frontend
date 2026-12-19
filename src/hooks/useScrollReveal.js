import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Purpose: memunculkan elemen bertanda `data-reveal` di dalam ref saat masuk viewport.
 * Contract: tidak diatur kontrak (khusus tampilan).
 */
export default function useScrollReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const container = ref.current
    const mm = gsap.matchMedia()
    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        gsap.utils.toArray('[data-reveal]', container).forEach((element) =>
          gsap.from(element, {
            y: 28,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: { trigger: element, start: 'top 90%', once: true },
          }),
        )
      },
      container,
    )

    // Tinggi halaman berubah saat data selesai dimuat; hitung ulang posisi trigger.
    const observer = new ResizeObserver(() => ScrollTrigger.refresh())
    observer.observe(container)

    return () => {
      observer.disconnect()
      mm.revert()
    }
  }, [])

  return ref
}
