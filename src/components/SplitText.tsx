import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type Props = {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p'
  className?: string
  mode?: 'scroll' | 'now'
  active?: boolean // for mode "now": start when true (after preloader)
  delay?: number
}

// Word-by-word masked reveal.
export default function SplitText({ text, as = 'h2', className = '', mode = 'scroll', active = true, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null)
  const Tag = as as any

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const words = el.querySelectorAll('.wi')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { gsap.set(words, { yPercent: 0 }); return }
    if (mode === 'now' && !active) { gsap.set(words, { yPercent: 115 }); return }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { yPercent: 115, rotate: 4 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 1,
          ease: 'power4.out',
          stagger: 0.06,
          delay,
          scrollTrigger: mode === 'scroll' ? { trigger: el, start: 'top 85%', once: true } : undefined,
        }
      )
    }, el)
    return () => ctx.revert()
  }, [mode, active, delay, text])

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span className="w" key={i} aria-hidden="true">
          <span className="wi">{w}&nbsp;</span>
        </span>
      ))}
    </Tag>
  )
}
