import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Animated trigger -> condition -> action workflow diagram.
export default function FlowDiagram() {
  const ref = useRef<SVGSVGElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true } })
      tl.from('.fd-node', { scale: 0.6, opacity: 0, transformOrigin: '50% 50%', stagger: 0.25, duration: 0.6, ease: 'back.out(1.8)' })
        .fromTo('.fd-line', { strokeDashoffset: 200 }, { strokeDashoffset: 0, stagger: 0.25, duration: 0.7 }, 0.2)

      gsap.to('.fd-dot', {
        keyframes: [{ x: 0 }, { x: 170 }, { x: 340 }],
        duration: 2.4,
        repeat: -1,
        ease: 'none',
        delay: 1.4,
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  const Node = ({ x, label, sub }: { x: number; label: string; sub: string }) => (
    <g className="fd-node" transform={`translate(${x},50)`}>
      <rect width="130" height="64" rx="16" className="fd-rect" />
      <text x="65" y="28" textAnchor="middle" className="fd-t1">{label}</text>
      <text x="65" y="46" textAnchor="middle" className="fd-t2">{sub}</text>
    </g>
  )

  return (
    <svg ref={ref} viewBox="0 0 520 160" className="flow" role="img" aria-label="Automation workflow: trigger, condition, action">
      <path className="fd-line" d="M130 82 H170" />
      <path className="fd-line" d="M300 82 H340" />
      <Node x={0} label="Trigger" sub="New lead" />
      <Node x={170} label="Condition" sub="Qualified?" />
      <Node x={340} label="Action" sub="Book + notify" />
      <circle className="fd-dot" cx="130" cy="82" r="5" />
    </svg>
  )
}
