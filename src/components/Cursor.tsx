import { useEffect, useRef } from 'react'
import gsap from 'gsap'

// Dot + trailing ring. Ring grows and shows a label over [data-cursor] elements.
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    document.documentElement.classList.add('has-cursor')

    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.08, ease: 'power3' })
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.08, ease: 'power3' })
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3' })
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3' })

    const move = (e: MouseEvent) => {
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY)
      gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.3, overwrite: 'auto' })

      // soft trail dot
      const t = document.createElement('div')
      t.className = 'cursor-trail'
      t.style.left = e.clientX + 'px'
      t.style.top = e.clientY + 'px'
      document.body.appendChild(t)
      gsap.to(t, { scale: 0, opacity: 0, duration: 0.7, ease: 'power2.out', onComplete: () => t.remove() })
    }

    const over = (e: MouseEvent) => {
      const el = (e.target as HTMLElement)?.closest?.('[data-cursor]') as HTMLElement | null
      if (el) {
        label.current!.textContent = el.dataset.cursor || ''
        gsap.to(ring.current, { width: 84, height: 84, backgroundColor: 'rgba(37,99,255,0.22)', duration: 0.35 })
        gsap.to(dot.current, { scale: 0, duration: 0.2 })
      } else {
        label.current!.textContent = ''
        gsap.to(ring.current, { width: 38, height: 38, backgroundColor: 'rgba(37,99,255,0)', duration: 0.35 })
        gsap.to(dot.current, { scale: 1, duration: 0.2 })
      }
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [])

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true">
        <span ref={label} />
      </div>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  )
}
