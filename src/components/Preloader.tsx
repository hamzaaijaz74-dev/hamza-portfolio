import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const [n, setN] = useState(0)

  useEffect(() => {
    const obj = { v: 0 }
    const tl = gsap.timeline({
      onComplete: () => {
        onDone()
      },
    })
    tl.to(obj, { v: 100, duration: 1.8, ease: 'power2.inOut', onUpdate: () => setN(Math.round(obj.v)) })
      .to('.pre-inner', { opacity: 0, y: -20, duration: 0.4 })
      .to(root.current, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' })
      .set(root.current, { display: 'none' })
    return () => { tl.kill() }
  }, [onDone])

  return (
    <div ref={root} className="preloader" role="status" aria-label="Loading">
      <div className="pre-inner">
        <div className="pre-name">Hamza<span>.</span></div>
        <div className="pre-count">{n}</div>
        <div className="pre-bar"><i style={{ transform: `scaleX(${n / 100})` }} /></div>
      </div>
    </div>
  )
}
