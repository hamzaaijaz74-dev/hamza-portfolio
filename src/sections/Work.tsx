import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { caseStudies, projects } from '../data/content'
import SplitText from '../components/SplitText'

gsap.registerPlugin(ScrollTrigger)

function ProjectCard({ p, i }: { p: (typeof projects)[number]; i: number }) {
  const card = useRef<HTMLDivElement>(null)

  const move = (e: React.MouseEvent) => {
    const el = card.current!
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.setProperty('--mx', `${px * 100}%`)
    el.style.setProperty('--my', `${py * 100}%`)
    gsap.to(el, { rotateY: (px - 0.5) * 12, rotateX: -(py - 0.5) * 12, duration: 0.4, ease: 'power2.out', transformPerspective: 900 })
  }
  const leave = () => gsap.to(card.current, { rotateX: 0, rotateY: 0, duration: 0.7, ease: 'power3.out' })

  const Wrapper: any = p.url ? 'a' : 'div'
  const wrapProps = p.url ? { href: p.url, target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <Wrapper className="pcard-link" {...wrapProps} data-cursor={p.url ? 'View' : ''}>
      <div ref={card} className="pcard" onMouseMove={move} onMouseLeave={leave}>
        <div className="pcard-img">
          <img
            src={p.image}
            alt={`${p.title} website preview`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}
          />
        </div>
        <div className="pcard-glow" />
        <div className="pcard-info">
          <span className="pcard-num">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <h3>{p.title}</h3>
            <p>{p.type}{p.url ? ' · Visit website ↗' : ''}</p>
          </div>
        </div>
      </div>
    </Wrapper>
  )
}

export default function Work() {
  const sec = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)

  // horizontal scroll showcase (desktop). On mobile the track scrolls natively.
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const dist = () => Math.max(0, track.current!.scrollWidth - window.innerWidth + 120)
      gsap.to(track.current, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: sec.current,
          start: 'top top',
          end: () => '+=' + dist(),
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <>
      <section id="work" ref={sec} className="work">
        <div className="work-head">
          <p className="label">04 / Featured work</p>
          <SplitText className="h2" text="Websites & funnels built in GoHighLevel." />
          <p className="muted">Scroll sideways. Click a card to open the live site.</p>
        </div>
        <div className="work-track" ref={track}>
          {projects.map((p, i) => (
            <ProjectCard p={p} i={i} key={p.title} />
          ))}
        </div>
      </section>

      <section className="section cases">
        <p className="label" data-reveal>05 / Automation case studies</p>
        <SplitText className="h2" text="Small details, big difference." />
        <div className="case-grid">
          {caseStudies.map((c, i) => (
            <div className="glass card case" key={c.title} data-reveal>
              <span className="case-num">0{i + 1}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
