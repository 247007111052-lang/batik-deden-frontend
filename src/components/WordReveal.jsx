import { Fragment, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Purpose: judul yang muncul kata demi kata saat masuk viewport (GSAP + ScrollTrigger).
 * Contract: tidak diatur kontrak (khusus tampilan).
 */
export default function WordReveal({ text, as: Tag = 'h1', className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        gsap.from('[data-word]', {
          yPercent: 110,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.07,
          scrollTrigger: { trigger: ref.current, start: 'top 92%', once: true },
        })
      },
      ref,
    )
    return () => mm.revert()
  }, [text])

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((word, index) => (
        <Fragment key={index}>
          <span aria-hidden className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom">
            <span data-word className="inline-block">
              {word}
            </span>
          </span>{' '}
        </Fragment>
      ))}
    </Tag>
  )
}
